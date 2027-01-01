import { defineComponent, type PropType } from 'vue'
import { createNamespace } from '../../_utils/global-config'
import Button from '../../button'

const { name } = createNamespace('map-dialog-footer')

export default defineComponent({
  name,
  props: {
    n: { type: Function as PropType<(suffix?: string) => string>, required: true },
    clearText: { type: String, required: true },
    cancelText: { type: String, required: true },
    confirmText: { type: String, required: true },
    clearDisabled: { type: Boolean, default: false },
    cancelDisabled: { type: Boolean, default: false },
    cancelLoading: { type: Boolean, default: false },
    confirmDisabled: { type: Boolean, default: false },
    confirmLoading: { type: Boolean, default: false },
    showCancel: { type: Boolean, default: true },
    showConfirm: { type: Boolean, default: true },
    cancelButtonProps: { type: Object as PropType<Record<string, any>>, default: undefined },
    confirmButtonProps: { type: Object as PropType<Record<string, any>>, default: undefined },
    onClear: { type: Function as PropType<(e: MouseEvent) => void>, required: true },
    onCancel: { type: Function as PropType<(e: MouseEvent) => void>, required: true },
    onConfirm: { type: Function as PropType<(e: MouseEvent) => void>, required: true },
  },
  setup(props) {
    return () => {
      const { n } = props
      return (
        <div class={n('dialog-footer')}>
          <Button class={n('dialog-clear')} variant="text" disabled={props.clearDisabled} onClick={props.onClear}>
            {props.clearText}
          </Button>
          <div class={n('dialog-actions')}>
            {props.showCancel ? (
              <Button
                {...props.cancelButtonProps}
                loading={props.cancelLoading}
                disabled={props.cancelDisabled}
                onClick={props.onCancel}
              >
                {props.cancelText}
              </Button>
            ) : null}
            {props.showConfirm ? (
              <Button
                status="primary"
                variant="default"
                {...props.confirmButtonProps}
                loading={props.confirmLoading}
                disabled={props.confirmDisabled}
                onClick={props.onConfirm}
              >
                {props.confirmText}
              </Button>
            ) : null}
          </div>
        </div>
      )
    }
  },
})
