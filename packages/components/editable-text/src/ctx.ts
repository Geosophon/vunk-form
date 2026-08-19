import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { PropType } from 'vue'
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

  /**
   * @description 是否显示编辑图标
   */
  showEditIcon: {
    type: Boolean,
    default: false,
  },

  /**
   * @description 点击外部是否退出编辑状态
   */
  clickOutsideToClose: {
    type: Boolean,
    default: true,
  },

  /**
   * @description 自定义验证函数
   */
  validate: {
    type: Function as PropType<(text: string) => Promise<any>>,
    default: undefined,
  },



}

export const emits = {
  'update:editable': null,
  'update:modelValue': null,
  'checked': (v: string) => v || true,
}