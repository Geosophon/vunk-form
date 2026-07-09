import { VkfFieldset } from '@vunk-form/components/fieldset'
import type { VueComponentPropsType } from '@vunk/shared'
import type { PropType } from 'vue'
import { _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { NormalObject } from '@vunk/shared'
import { Slots } from './types'
import { CardProps } from 'element-plus'

export const props = {
  ..._VkfFormItemCtx.props,

  columns: {
    type: Array as PropType<any[]>,
    default: () => [],
  },

  modelValue: {
    type: Array as PropType<NormalObject[]>,
    default: () => [],
  },

  readonly: {
    type: Boolean,
    default: undefined,
  },

  /**
   * @description 是否可以添加或删除
   */
  splicable: {
    type: Boolean,
    default: true,
  },

  slots: {
    type: Object as PropType<Slots>,
    default: () => ({}),
  },



  /**
   * @description 开启 form-item 的 label 上的操作区域, 在labelPosition为top时生效
   */
  labelActions: {
    type: Boolean,
    default: false,
  },

  /**
   * @description 添加记录时的默认值
   */
  defaultItemValue: {
    type: [Object, Function] as PropType<NormalObject | (() => NormalObject)>,
    default: () => ({}),
  },


  /**
   * @description 保留最后一个不被删除
   */
  keepLast: {
    type: Boolean,
    default: false,
  },


  /**
   * @description 是否开启顶部的添加按钮
   */
  topSplicable: {
    type: Boolean,
    default: true,
  },

  /**
   * @description 卡片的属性
   * @link https://element-plus.org/en-US/component/card.html#card-attributes
   */
  cardProps: {
    type: Object as PropType<Partial<CardProps>>,
    default: () => ({}),
  },

  fieldsetProps: {
    type: Object as PropType<VueComponentPropsType<typeof VkfFieldset>>,
    default: () => ({}),
  },


}



export const emits = {
  'update:modelValue': null,
}
