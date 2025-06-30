import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
export const props = {
  ..._VkfFormItemCtx.props,
  /**
   * @description model;
   */
  modelValue: null,

  iconSize: {
    type: Number,
    default: 22,
  },

  readonly: {
    type: Boolean,
    default: undefined,
  },

  /**
   *  @description model; Whether the text is editable.
   *  @default false
   */
  editable: {
    type: Boolean,
    default: undefined,
  },


  /**
   * @description 编辑主体
   * @default __VkfInput.Source
   */
  edit: {
    type: Object,
    default: undefined,
  },


  /**
   * @description 文本属性
   * @link https://element-plus.org/zh-CN/component/text.html
   */
  textProps: {
    type: Object,
    default: () => ({}),
  },
}

export const emits = {
  'update:editable': null,
  'update:modelValue': null,
}