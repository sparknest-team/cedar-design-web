import { withInstall } from '../_utils/global-config'
import { stepProps, stepsProps } from './props'
import _StepsStep from './Step.vue'
import _Steps from './Steps'

const Steps: import('../_utils/global-config').CedarComponentWithInstall<typeof _Steps & { Step: typeof _StepsStep }> =
  withInstall(
    _Steps,
    Object.assign(_Steps, {
      Step: _StepsStep,
    }),
    { components: [_Steps, _StepsStep] },
  )

export type StepsInstance = InstanceType<typeof _Steps>
export type StepInstance = InstanceType<typeof _StepsStep>
export type { StepsProps, StepProps, StepStatus, StepsType, StepsSize, StepsContentPlacement } from './props'

export { stepsProps, stepProps }
export { _StepsStep as Step }

export const _StepsComponent: typeof Steps = Steps
export const _StepComponent = _StepsStep

export { Steps }

export default Steps
