import {
  computed,
  defineComponent,
  getCurrentInstance,
  h,
  inject,
  nextTick,
  onActivated,
  onBeforeUnmount,
  onDeactivated,
  onMounted,
  provide,
  ref,
  watch,
  type SlotsType,
} from 'vue'
import { IconLocation } from '@cedar-design/icons-vue'
import type { AdcodeResolver } from '@sparknest/map-core'
import {
  defaultSelectionPresentation,
  invokeBeforeCommit,
  useFieldPresentation,
} from '../_components/field-presentation/context'
import FieldReference from '../_components/field-presentation/FieldReference.vue'
import { useFormItem } from '../_hooks/use-form-item'
import { useSize } from '../_hooks/use-size'
import { resolveEmptyValue, useEmptyValues } from '../_utils/empty-value'
import { createNamespace } from '../_utils/global-config'
import Dialog from '../dialog'
import FieldDecorator from '../field-decorator/FieldDecorator.vue'
import { provideFormErrorDescriptionBoundary, useFormErrorDescription } from '../form/error-description'
import { useFormItemLabel } from '../form/label-context'
import { inputGroupKey } from '../input/context'
import { commonDefaultLocale } from '../locale/defaults/common'
import { dialogDefaultLocale } from '../locale/defaults/dialog'
import { mapDefaultLocale } from '../locale/defaults/map'
import { useI18n } from '../locale/runtime'
import MapDialogFooter from './components/MapDialogFooter'
import {
  createPropResolver,
  mapGeocodingBusyKey,
  mapRuntimeDefaults,
  mapSelectRuntimeDefaults,
  readVuePropDefault,
} from './composables/defaults'
import { useMapGeocode } from './composables/use-map-geocode'
import { useMapValue } from './composables/use-map-value'
import { pickPopupProps } from './core/config'
import {
  buildClearedMapValue,
  formatMapDisplayText,
  isMapValueEmpty,
  isSameCoordinate,
  mergeDefinedFields,
  mergeScopedPoiFields,
  readCoordinates,
  resolvePoiAlias,
  resolvePoiScope,
} from './core/value-model'
import { mapSelectEmits } from './emits'
import Map from './map'
import { mapProps, mapSelectProps } from './props'
import type {
  LocateResult,
  MapError,
  MapFieldNames,
  MapFullscreenChangeEvent,
  MapGeocoderHandler,
  MapLoadErrorSource,
  MapPoiKey,
  MapSelectReadSlotProps,
  MapSelectSlots,
  MapStatus,
  MapValue,
  MapVendor,
} from './types'

const { name, n, classes } = createNamespace('map-select')

const DIALOG_OWNED_KEYS = new Set([
  'open',
  'beforeClose',
  'confirmButtonDisabled',
  'confirmButtonLoading',
  'onUpdate:open',
  'onOpenChange',
  'onCancel',
  'class',
  'popupContainer',
])

export default defineComponent({
  name,
  inheritAttrs: false,
  props: mapSelectProps,
  slots: Object as SlotsType<MapSelectSlots>,
  emits: mapSelectEmits,
  setup(props, { attrs, slots, emit, expose }) {
    const instance = getCurrentInstance()
    const { t } = useI18n({ ...commonDefaultLocale, ...dialogDefaultLocale, ...mapDefaultLocale })
    const inputGroup = inject(inputGroupKey, undefined)
    const { describe: describeError } = useFormErrorDescription()
    provideFormErrorDescriptionBoundary()
    const formLabel = useFormItemLabel()

    const presentation = useFieldPresentation(
      () => props.editMode,
      () => props.readPretty,
      defaultSelectionPresentation,
    )
    const emptyPolicy = useEmptyValues(props, undefined, Boolean(presentation.item))

    const {
      mergedSize: rawSize,
      mergedStatus,
      mergedDisabled: formDisabled,
      mergedReadonly: formReadonly,
      eventHandlers,
    } = useFormItem({
      size: computed(() => props.size ?? inputGroup?.size.value),
      status: computed(() => props.status ?? inputGroup?.status.value),
      disabled: computed(() => props.disabled ?? inputGroup?.disabled.value),
      readonly: computed(() => props.readonly ?? inputGroup?.readonly.value),
    })
    const { mergedSize } = useSize(rawSize)
    const mergedVariant = computed(() => props.variant ?? inputGroup?.variant.value ?? 'outline')
    const mergedDisabled = computed(() => Boolean(formDisabled.value || inputGroup?.disabled.value))
    const mergedReadonly = computed(() => Boolean(formReadonly.value || inputGroup?.readonly.value))

    const resolver = createPropResolver(props, () => instance?.vnode.props, mapSelectRuntimeDefaults)
    const sp = <K extends keyof typeof mapSelectProps>(key: K) => resolver.withFallback(key, mapRuntimeDefaults)

    const effectiveVendor = computed<MapVendor>(
      () => sp('vendor') ?? readVuePropDefault<MapVendor>(mapProps.vendor) ?? 'amap',
    )
    const effectiveAdcodeResolver = computed(
      () => sp('adcodeResolver') ?? readVuePropDefault<AdcodeResolver>(mapProps.adcodeResolver),
    )
    const effectiveGeocoder = computed(
      () => sp('geocoder') ?? readVuePropDefault<MapGeocoderHandler>(mapProps.geocoder),
    )
    const effectiveShowName = computed(() => Boolean(resolver.own('showName')))
    const alias = computed(() =>
      resolvePoiAlias(sp('fieldNames') ?? readVuePropDefault<MapFieldNames>(mapProps.fieldNames)),
    )
    const scope = computed(() =>
      resolvePoiScope(sp('fields') ?? readVuePropDefault<readonly MapPoiKey[]>(mapProps.fields)),
    )

    const valueState = useMapValue({
      getModelValue: () => props.modelValue,
      getDefaultValue: () => props.defaultValue,
      scope,
      alias,
    })

    const localOpen = ref(Boolean(props.defaultOpen))
    const isBlocked = computed(() => mergedDisabled.value || mergedReadonly.value || presentation.readPretty.value)
    const dialogOpen = computed(() => !isBlocked.value && Boolean(props.open ?? localOpen.value))

    const triggerRef = ref<HTMLElement>()
    const referenceRef = ref<InstanceType<typeof FieldReference>>()
    const focused = ref(false)
    const resolvedDisplay = ref<MapValue | null>(null)
    const effectiveDisplayValue = computed<MapValue | null>(() => {
      const val = valueState.currentValue.value
      const cached = resolvedDisplay.value
      if (!val || !cached) return val
      const curCoords = readCoordinates(val, alias.value)
      const cachedCoords = readCoordinates(cached, alias.value)
      if (curCoords && cachedCoords && isSameCoordinate(curCoords, cachedCoords)) {
        return mergeScopedPoiFields({
          target: val,
          origin: cached,
          scope: scope.value,
          alias: alias.value,
          onlyMissing: true,
        })
      }
      return val
    })

    const focusTrigger = () => {
      if (presentation.editMode.value !== 'direct') referenceRef.value?.focus()
      else triggerRef.value?.focus()
    }

    let sessionInitialDraft: MapValue = effectiveDisplayValue.value
      ? mergeDefinedFields(effectiveDisplayValue.value)
      : {}
    let draftValue: MapValue = sessionInitialDraft
    const hasDraftSelection = ref(!isMapValueEmpty(sessionInitialDraft, alias.value))
    const mapSessionKey = ref(0)
    const dialogGeocoding = ref(false)
    const commitPending = ref(false)
    provide(mapGeocodingBusyKey, (busy: boolean) => {
      dialogGeocoding.value = busy
    })

    let active = false
    let attemptedResolveKey = ''
    let commitAbort: AbortController | undefined

    const geocode = useMapGeocode({
      alias,
      scope,
      getVendor: () => effectiveVendor.value,
      getGeocoder: () => effectiveGeocoder.value,
      getAdcodeResolver: () => effectiveAdcodeResolver.value,
      getShowName: () => effectiveShowName.value,
      isAlive: () => active,
      onError: (error) => emit('load-error', error, 'geocoder'),
    })

    const resetSessionDraft = () => {
      sessionInitialDraft = effectiveDisplayValue.value ? mergeDefinedFields(effectiveDisplayValue.value) : {}
      draftValue = sessionInitialDraft
      hasDraftSelection.value = !isMapValueEmpty(draftValue, alias.value)
      dialogGeocoding.value = false
    }

    const setOpen = (next: boolean) => {
      if (next && (isBlocked.value || props.loading || commitPending.value)) return
      if (next === dialogOpen.value) return
      localOpen.value = next
      emit('update:open', next)
      emit('open-change', next)
    }

    const runDisplayGeocode = async () => {
      const coords = readCoordinates(valueState.currentValue.value, alias.value)
      if (!coords || !effectiveGeocoder.value) {
        attemptedResolveKey = ''
        return
      }
      if (!active || dialogOpen.value || !valueState.currentValue.value) return
      const key = `${effectiveVendor.value}:${coords[0]},${coords[1]}:${effectiveShowName.value}`
      if (attemptedResolveKey === key) return
      attemptedResolveKey = key
      await geocode.resolveDisplayBackfill(
        effectiveDisplayValue.value,
        (resolved) => {
          if (active && !dialogOpen.value) resolvedDisplay.value = resolved
        },
        () => valueState.currentValue.value,
      )
    }

    // Single-source open session reset with flush:'sync' so <Map defaultValue={sessionInitialDraft} />
    // always receives fresh state on the exact render tick the dialog opens.
    watch(
      dialogOpen,
      (open, prev) => {
        if (open && !prev) {
          geocode.cancel(true)
          resetSessionDraft()
        } else if (!open && prev) {
          dialogGeocoding.value = false
          void runDisplayGeocode()
          if (!isBlocked.value) {
            void nextTick(() => {
              if (!dialogOpen.value && !isBlocked.value) focusTrigger()
            })
          }
        }
      },
      { flush: 'sync' },
    )

    watch(
      [
        () => readCoordinates(valueState.currentValue.value, alias.value)?.join(',') ?? '',
        () => Boolean(effectiveGeocoder.value),
        effectiveVendor,
        effectiveShowName,
      ],
      () => {
        if (!dialogOpen.value) void runDisplayGeocode()
      },
    )

    watch(isBlocked, (blocked) => {
      if (blocked && Boolean(props.open ?? localOpen.value)) {
        localOpen.value = false
        emit('update:open', false)
        emit('open-change', false)
      }
    })

    const isEmpty = computed(() =>
      isMapValueEmpty(valueState.currentValue.value, alias.value, emptyPolicy.emptyValues.value),
    )
    const displayText = computed(() =>
      isEmpty.value ? '' : formatMapDisplayText(effectiveDisplayValue.value, alias.value, effectiveShowName.value),
    )
    const readText = computed(() => (isEmpty.value ? emptyPolicy.emptyText.value || '-' : displayText.value || '-'))
    const readScope = computed<MapSelectReadSlotProps>(() => ({
      value: valueState.currentValue.value,
      text: readText.value,
      address: String(effectiveDisplayValue.value?.[alias.value.address] ?? ''),
      name: String(effectiveDisplayValue.value?.[alias.value.name] ?? ''),
      coordinates: readCoordinates(effectiveDisplayValue.value, alias.value),
    }))

    const commitUserValue = (nextValue: MapValue | null, scopedValue: MapValue, fullValue: MapValue) => {
      valueState.setLocalValue(nextValue)
      emit('update:modelValue', nextValue)
      emit('change', nextValue === null ? null : scopedValue, fullValue)
      eventHandlers.value?.onChange?.()
    }

    const handleConfirm = async () => {
      if (isBlocked.value || dialogGeocoding.value || commitPending.value || isMapValueEmpty(draftValue, alias.value)) {
        return false
      }
      const committed = valueState.buildCommit(draftValue)
      commitAbort?.abort()
      const controller = new AbortController()
      commitAbort = controller
      commitPending.value = true
      try {
        if (presentation.item?.validate && !(await presentation.item.validate(committed.value))) return false
        if (controller.signal.aborted) return false
        const allowed = await invokeBeforeCommit(props.beforeCommit, committed.value, {
          previousValue: valueState.currentValue.value,
          signal: controller.signal,
        })
        if (controller.signal.aborted || allowed === false) return false
        setOpen(false)
        commitUserValue(committed.value, committed.scoped, committed.full)
        return true
      } finally {
        if (commitAbort === controller) {
          commitPending.value = false
          commitAbort = undefined
        }
      }
    }

    const handleClear = (event?: Event) => {
      event?.stopPropagation()
      if (isBlocked.value || props.loading || commitPending.value) return
      geocode.cancel(true)
      attemptedResolveKey = ''
      resolvedDisplay.value = null
      const fallbackCleared = buildClearedMapValue(valueState.currentValue.value, scope.value, alias.value)
      const resolved = resolveEmptyValue(props, fallbackCleared) as MapValue | null
      const clearedDraft = resolved && typeof resolved === 'object' ? mergeDefinedFields(resolved) : {}
      sessionInitialDraft = clearedDraft
      draftValue = clearedDraft
      hasDraftSelection.value = !isMapValueEmpty(draftValue, alias.value)
      commitUserValue(resolved, resolved ?? {}, clearedDraft)
      emit('clear')
    }

    const handleDialogClear = (event?: Event) => {
      if (
        isBlocked.value ||
        dialogGeocoding.value ||
        commitPending.value ||
        (!hasDraftSelection.value && isEmpty.value)
      ) {
        return
      }
      if (isEmpty.value) {
        sessionInitialDraft = {}
        draftValue = {}
        hasDraftSelection.value = false
        mapSessionKey.value++
        return
      }
      handleClear(event)
      setOpen(false)
    }

    onMounted(() => {
      active = true
      void runDisplayGeocode()
    })
    onDeactivated(() => {
      active = false
      geocode.cancel(false)
      commitAbort?.abort()
      dialogGeocoding.value = false
      commitPending.value = false
    })
    onActivated(() => {
      if (!active) {
        active = true
        void runDisplayGeocode()
      }
    })
    onBeforeUnmount(() => {
      active = false
      geocode.cancel(false)
      commitAbort?.abort()
    })

    presentation.register({
      active: () => dialogOpen.value,
      cancel: () => setOpen(false),
      focus: focusTrigger,
    })
    expose({
      focus: focusTrigger,
      blur: () => {
        if (presentation.editMode.value === 'direct') triggerRef.value?.blur()
      },
      open: () => setOpen(true),
      close: () => setOpen(false),
    })

    const onTriggerFocus = (event: FocusEvent) => {
      focused.value = !isBlocked.value
      emit('focus', event)
      eventHandlers.value?.onFocus?.()
    }
    const onTriggerBlur = (event: FocusEvent) => {
      focused.value = false
      emit('blur', event)
      eventHandlers.value?.onBlur?.()
    }

    return () => {
      const { class: rootClass, style: rootStyle, id, ...restAttrs } = attrs
      const busy = Boolean(props.loading || geocode.isGeocoding.value || commitPending.value)

      if (presentation.readPretty.value) {
        return (
          <div
            class={[classes(n(), n('--read-pretty')), 'c-field-presentation-host', rootClass]}
            style={rootStyle as any}
          >
            <div
              {...restAttrs}
              id={id as string | undefined}
              class={['c-field-presentation__read', `c-field-presentation__read--size-${mergedSize.value}`]}
              aria-busy={busy || undefined}
            >
              {slots.read ? slots.read(readScope.value) : readText.value}
            </div>
          </div>
        )
      }

      const placeholderText = props.placeholder ?? t('common.placeholderSelect')
      const labelledBy =
        (restAttrs['aria-labelledby'] as string | undefined) ??
        (restAttrs['aria-label'] == null ? formLabel?.value?.id : undefined)
      const describedBy = describeError(restAttrs['aria-describedby'] as string | undefined)
      const isReferenceMode = presentation.editMode.value !== 'direct'
      const referenceDisabled = mergedDisabled.value || mergedReadonly.value || commitPending.value

      return (
        <>
          {isReferenceMode ? (
            <div
              class={[classes(n(), n(`--${presentation.editMode.value}`)), 'c-field-presentation-host', rootClass]}
              style={rootStyle as any}
            >
              <FieldReference
                {...restAttrs}
                ref={referenceRef}
                id={dialogOpen.value ? undefined : (id as string | undefined)}
                class={[
                  classes(n('trigger'), [!displayText.value, n('trigger--placeholder')]),
                  `c-field-presentation__reference--size-${mergedSize.value}`,
                ]}
                editMode={presentation.editMode.value}
                label={labelledBy ? undefined : ((restAttrs['aria-label'] as string | undefined) ?? placeholderText)}
                text={displayText.value}
                placeholder={placeholderText}
                open={dialogOpen.value}
                loading={busy}
                disabled={referenceDisabled}
                unavailable={Boolean(mergedDisabled.value || commitPending.value)}
                aria-labelledby={labelledBy}
                aria-describedby={describedBy}
                onOpen={() => setOpen(true)}
                onFocus={onTriggerFocus}
                onBlur={onTriggerBlur}
              />
              {props.name ? <input type="hidden" name={props.name} value={displayText.value} /> : null}
            </div>
          ) : (
            <FieldDecorator
              class={[classes(n()), rootClass]}
              style={rootStyle as any}
              value={displayText.value}
              size={mergedSize.value}
              variant={mergedVariant.value}
              status={mergedStatus.value}
              disabled={mergedDisabled.value}
              readonly={mergedReadonly.value}
              focused={!isBlocked.value && (focused.value || dialogOpen.value)}
              loading={busy}
              loadingMode={props.loadingMode}
              clearable={props.clearable && !isEmpty.value}
              cursor={mergedDisabled.value || mergedReadonly.value ? undefined : 'pointer'}
              onClear={handleClear}
              {...({ onClick: () => setOpen(true) } as Record<string, unknown>)}
              v-slots={{
                prefix: slots.prefix,
                'clear-icon': slots['clear-icon'],
                'loading-icon': slots['loading-icon'],
                suffix: () =>
                  slots.suffix ? slots.suffix() : h(IconLocation, { class: n('icon'), 'aria-hidden': 'true' }),
                default: () => (
                  <div
                    {...restAttrs}
                    ref={triggerRef}
                    id={id as string | undefined}
                    role="button"
                    tabindex={mergedDisabled.value ? -1 : 0}
                    class={classes(n('trigger'), [!displayText.value, n('trigger--placeholder')])}
                    aria-haspopup="dialog"
                    aria-expanded={dialogOpen.value}
                    aria-disabled={mergedDisabled.value || mergedReadonly.value || busy || undefined}
                    aria-label={
                      labelledBy ? undefined : ((restAttrs['aria-label'] as string | undefined) ?? placeholderText)
                    }
                    aria-labelledby={labelledBy}
                    aria-describedby={describedBy}
                    onFocus={onTriggerFocus}
                    onBlur={onTriggerBlur}
                    onKeydown={(event: KeyboardEvent) => {
                      if (
                        !event.defaultPrevented &&
                        !event.isComposing &&
                        (event.key === 'Enter' || event.key === ' ')
                      ) {
                        event.preventDefault()
                        setOpen(true)
                      }
                    }}
                  >
                    <span class={n('value')}>{displayText.value || placeholderText}</span>
                    {props.name ? <input type="hidden" name={props.name} value={displayText.value} /> : null}
                  </div>
                ),
              }}
            />
          )}

          <Dialog
            width="880px"
            title={t('map.title')}
            unmountOnClose
            {...pickPopupProps(props.popupProps, DIALOG_OWNED_KEYS)}
            class={[n('dialog'), props.popupProps?.class]}
            open={dialogOpen.value}
            popupContainer={
              props.popupContainer !== undefined ? props.popupContainer : props.popupProps?.popupContainer
            }
            confirmButtonDisabled={
              dialogGeocoding.value || !hasDraftSelection.value || mergedDisabled.value || mergedReadonly.value
            }
            confirmButtonLoading={commitPending.value}
            beforeClose={({ action }: { action: string }) => (action === 'confirm' ? handleConfirm() : true)}
            onUpdate:open={setOpen}
            onCancel={() => setOpen(false)}
            v-slots={
              props.clearable && (!isEmpty.value || hasDraftSelection.value) && props.popupProps?.footer !== false
                ? {
                    footer: ({ cancel, confirm }: { cancel: (e?: Event) => void; confirm: (e?: Event) => void }) => (
                      <MapDialogFooter
                        n={n}
                        clearText={t('common.clear')}
                        cancelText={props.popupProps?.cancelButtonText || t('dialog.cancelButtonText')}
                        confirmText={props.popupProps?.confirmButtonText || t('dialog.confirmButtonText')}
                        clearDisabled={
                          dialogGeocoding.value || commitPending.value || mergedDisabled.value || mergedReadonly.value
                        }
                        cancelLoading={Boolean(
                          props.popupProps?.cancelButtonLoading || props.popupProps?.cancelButtonProps?.loading,
                        )}
                        cancelDisabled={Boolean(
                          commitPending.value ||
                          props.popupProps?.cancelButtonDisabled ||
                          props.popupProps?.cancelButtonProps?.disabled,
                        )}
                        confirmLoading={commitPending.value || Boolean(props.popupProps?.confirmButtonProps?.loading)}
                        confirmDisabled={
                          dialogGeocoding.value ||
                          !hasDraftSelection.value ||
                          mergedDisabled.value ||
                          mergedReadonly.value ||
                          Boolean(props.popupProps?.confirmButtonProps?.disabled)
                        }
                        showCancel={props.popupProps?.cancelButton !== false}
                        showConfirm={props.popupProps?.confirmButton !== false}
                        cancelButtonProps={props.popupProps?.cancelButtonProps}
                        confirmButtonProps={props.popupProps?.confirmButtonProps}
                        onClear={(e) => handleDialogClear(e)}
                        onCancel={(e) => cancel(e)}
                        onConfirm={(e) => confirm(e)}
                      />
                    ),
                  }
                : undefined
            }
          >
            {dialogOpen.value
              ? (() => {
                  const forwarded = resolver.pickForwarded()
                  return (
                    <Map
                      key={mapSessionKey.value}
                      {...forwarded}
                      center={forwarded.center ?? readCoordinates(props.defaultValue, alias.value)}
                      defaultValue={sessionInitialDraft}
                      style={props.mapStyle}
                      onChange={(_scoped: MapValue | null, full: MapValue) => {
                        draftValue = full ? mergeDefinedFields(full) : {}
                        hasDraftSelection.value = !isMapValueEmpty(draftValue, alias.value)
                      }}
                      onInit={(initial: MapValue, completed: MapValue) => {
                        const draftCoords = readCoordinates(draftValue, alias.value)
                        const completedCoords = readCoordinates(completed, alias.value)
                        if (!draftCoords || !completedCoords || isSameCoordinate(draftCoords, completedCoords)) {
                          draftValue = mergeDefinedFields(draftValue, completed)
                        }
                        hasDraftSelection.value = !isMapValueEmpty(draftValue, alias.value)
                        const curCoords = readCoordinates(valueState.currentValue.value, alias.value)
                        if (curCoords && completedCoords && isSameCoordinate(curCoords, completedCoords)) {
                          resolvedDisplay.value = mergeDefinedFields(completed)
                        }
                        emit('init', initial, completed)
                      }}
                      onStatus-change={(status: MapStatus) => emit('status-change', status)}
                      onSearch={(query: string) => emit('search', query)}
                      onLoad-error={(err: unknown, source: MapLoadErrorSource) => emit('load-error', err, source)}
                      onClick={(payload: { lng: number; lat: number }) => emit('click', payload)}
                      onMove-end={(payload: { lng: number; lat: number }) => emit('move-end', payload)}
                      onZoom-end={(payload: { zoom: number }) => emit('zoom-end', payload)}
                      onTiles-loaded={() => emit('tiles-loaded')}
                      onLocate={(payload: LocateResult) => emit('locate', payload)}
                      onLocate-error={(err: MapError) => emit('locate-error', err)}
                      onFullscreen-change={(payload: MapFullscreenChangeEvent) => emit('fullscreen-change', payload)}
                    />
                  )
                })()
              : null}
          </Dialog>
        </>
      )
    }
  },
})
