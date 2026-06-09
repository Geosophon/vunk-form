import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import type {} from 'element-plus/es/utils'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { cascaderEmits, cascaderProps, type Placement } from 'element-plus'
import type { PropType } from 'vue'
import type { AnyFunc, NormalObject } from '@vunk/shared'

export const props = {
  ...cascaderProps,
  ..._VkfFormItemCtx.props,
  placement: {
    type: String as PropType<Placement>,
  },
  showCheckedStrategy: {
    type: String as PropType<'parent' | 'child'>,
    default: 'child',
  },
  optionsUrl: {
    type: String,
    default: '',
  },
  readonly: {
    type: Boolean,
    default: undefined,
  },
  cascaderSlots: {
    type: Object as PropType<NormalObject>,
    default: () => ({}),
  },

  cascaderRef: {
    type: Function as PropType<AnyFunc>,
    required: false,
  },
  
}
export const createBindProps = bindPropsFactory(props)


export const emits = {
  ...cascaderEmits,
}
export const createOnEmits = onEmitsFactory(emits)

