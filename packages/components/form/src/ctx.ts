import type { PropType } from 'vue'
import { formProps, formEmits } from 'element-plus'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import type {} from 'element-plus/es/utils'
import type { SetDataEvent } from '@vunk/core'
import { NOOP } from '@vunk/core/shared/utils-function'
import { ColItem, RowItem } from './types'
import { AnyFunc } from '@vunk/shared'

export const props = {
  ...formProps,
  labelPosition: {
    type: String as PropType<'left' | 'right' | 'top' | 'start' | 'end'>,
    default: undefined,
  },
  data: {
    type: Object as PropType<Record<string, any>>,
    default: () => ({}),
  },
  formItems: {
    type: Array as PropType<any[]>,
    default: () => [],
  },
  readonly: {
    type: Boolean,
  },
  elRef: {
    type: Function as PropType<AnyFunc>,
    default: () => NOOP,
  },

  /**
   * 是否开启布局模式
   */
  layout: {
    type: Boolean,
    default: false,
  },

  /**
   * layout 为 true 时，
   * 该值生效
   * el-row 添加额外属性
   */
  rowSource: {
    type: Object as PropType<Partial<RowItem>>,
    default: () => ({}),
  },


  /**
   * layout 为 true 时，
   * 该值生效
   * el-col 添加额外属性
   */
  colSource: {
    type: Object as PropType<Partial<ColItem>>,
    default: () => ({} as ColItem),
  },


  /**
   * 需要传递给 FormsProvider 的属性
   */
  segmentAttrs: {
    type: Object,
    default: () => ({}),
  },
}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  ...formEmits,
  setData: (e: SetDataEvent) => e,
  validate: null,
  submit: null,
}

export const createOnEmits = onEmitsFactory(emits)