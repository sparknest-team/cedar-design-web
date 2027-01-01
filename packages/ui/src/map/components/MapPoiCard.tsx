import { defineComponent, ref, type PropType } from 'vue'
import { IconEdit } from '@cedar-design/icons-vue'
import { createNamespace } from '../../_utils/global-config'
import { popupContainerProp } from '../../_utils/popup-container'
import Loading from '../../loading/Loading.vue'
import Popconfirm from '../../popconfirm'
import Textarea from '../../textarea'

const { name } = createNamespace('map-poi-card')

export default defineComponent({
  name,
  props: {
    n: { type: Function as PropType<(suffix?: string) => string>, required: true },
    classes: { type: Function as PropType<(...args: any[]) => any>, required: true },
    hasSelection: { type: Boolean, default: false },
    isGeocoding: { type: Boolean, default: false },
    showName: { type: Boolean, default: true },
    poiName: { type: String, default: '' },
    poiAddress: { type: String, default: '' },
    displayAddress: { type: String, default: '' },
    canEditAddress: { type: Boolean, default: false },
    editLabel: { type: String, required: true },
    popupContainer: popupContainerProp,
    onCommitAddress: { type: Function as PropType<(address: string) => void>, required: true },
  },
  setup(props) {
    const editSessionKey = ref(0)
    let editingAddress = ''

    return () => {
      const { n, classes } = props
      return (
        <div class={classes(n('poi'), [!props.hasSelection && !props.isGeocoding, n('poi--empty')])}>
          {props.isGeocoding ? (
            <Loading size={16} />
          ) : (
            <>
              {props.showName && props.poiName ? <div class={n('poi-name')}>{props.poiName}</div> : null}
              {props.displayAddress || props.canEditAddress ? (
                <div class={n('poi-address')}>
                  {props.displayAddress ? <span>{props.displayAddress}</span> : null}
                  {props.canEditAddress ? (
                    <Popconfirm
                      popupContainer={props.popupContainer}
                      onConfirm={() => props.onCommitAddress(editingAddress.trim())}
                      onUpdate:open={(open: boolean) => {
                        if (open) {
                          editingAddress = props.poiAddress
                          editSessionKey.value++
                        }
                      }}
                      v-slots={{
                        icon: () => null,
                        content: () => (
                          <Textarea
                            key={editSessionKey.value}
                            class={n('address-editor')}
                            defaultValue={props.poiAddress}
                            onInput={(val: string) => {
                              editingAddress = val ?? ''
                            }}
                            autoSize
                          />
                        ),
                      }}
                    >
                      <button type="button" class={n('poi-edit-button')} aria-label={props.editLabel}>
                        <IconEdit aria-hidden="true" />
                      </button>
                    </Popconfirm>
                  ) : null}
                </div>
              ) : null}
            </>
          )}
        </div>
      )
    }
  },
})
