import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { selectProps, selectEmits } from 'element-plus'
import type { PropType } from 'vue'
import { SelectSlots } from './types'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import type { VueComponentPropsType } from '@vunk/shared'
import type { ElOption } from 'element-plus'



export const props = {
  ..._VkfFormItemCtx.props,
  ...selectProps,

  modelValue: null,
  props: { // For Type
    type: Object as PropType<{
      label?: string;
      value?: string;
      disabled?: string;
      options?: string;
    }>,
    default: () => ({}),
  },

  options: {
    type: Array as PropType<(VueComponentPropsType<typeof ElOption> & Record<string, any>)[]> ,
    default: () => [],
  },

  selectSlots: {
    type: Object as PropType<SelectSlots>,
    default: undefined,
  },


  /**
   * @description el组件实例ref
   */
  selectRef: null,


  /**
   * @description a url which's response is options
   */
  optionsUrl: {
    type: String,
    default: '',
  },

  /**
   * multiple模式下，是否将选中的值转为字符串 
   */
  stringify: {
    type: Boolean,
    default: false,
  },


  /**
   * @description 同插槽
   */
  slots: null,


  /**
   * @description 若 option中含有该字段内容，则渲染为 Group
   * @deprecated use props.options instead
   */
  optionChildrenProp: {
    type: String,
    default: '',
  },

  /**
   * @description 是否在点击外部时关闭下拉菜单
   */
  closeOnClickOutside: {
    type: Boolean,
    default: true,
  },
  
}

export const createBindProps = bindPropsFactory(props)


export const emits = {
  ...selectEmits,
  'update:modelValue': null,
}

export const createOnEmits = onEmitsFactory(emits)
