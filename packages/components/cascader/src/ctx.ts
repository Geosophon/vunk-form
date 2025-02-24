import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import type {} from 'element-plus/es/utils'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import { cascaderEmits, cascaderProps } from 'element-plus'
import { PropType } from 'vue'
import { NormalObject } from '@vunk/shared'

export const props = {
  ...cascaderProps,
  ..._VkfFormItemCtx.props,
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
    type: Function as PropType<any>,
    required: false,
  },
  
}
export const createBindProps = bindPropsFactory(props)


export const emits = {
  ...cascaderEmits,
}
export const createOnEmits = onEmitsFactory(emits)

