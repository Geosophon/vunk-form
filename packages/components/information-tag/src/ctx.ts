import type { PropType } from 'vue'
import { Placement } from '@sxzz/popperjs-es'
import { NormalObject } from '@vunk/shared'
import { tagProps, tagEmits } from 'element-plus'
export const props = {
  ...tagProps,
  data: {
    type: Object,
    default: () => ({}),
  },
  labelRender: {
    type: Function as PropType<(data: NormalObject) => string>,
    default: (data) => data.label,
  },
  title: {
    type: [String, Function] as PropType<string | ((data: any) => string)>,
    default: '',
  },
  placement: {
    type: String as PropType<Placement>,
    default: 'top',
  },

  formItems: {
    type: Array as PropType<any[]>,
    default: () => [],
  },

  trigger: {
    type: String as PropType<'click' | 'focus' | 'hover' | 'contextmenu'>,
    default: 'hover',
  },

  showAfter: {
    type: Number,
    default: 500,
  },

}

export const emits = {
  ...tagEmits,
}