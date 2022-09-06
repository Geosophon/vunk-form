import { PropType } from 'vue'
import { formProps, formEmits, ElForm } from 'element-plus'
import { bindPropsFactory, onEmitsFactory } from '@vunk/core/shared/utils-vue'
import type {} from 'element-plus/es/utils'
import type { Func, SetDataEvent } from '@vunk/core'
import { NOOP } from '@vunk/core/shared/utils-function'

export const props = {
  ...formProps,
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
    type: Function as PropType<Func<InstanceType<typeof ElForm>>>,
    default: () => NOOP,
  },
}

export const createBindProps = bindPropsFactory(props)

export const emits = {
  ...formEmits,
  setData: (e: SetDataEvent) => e,
  validate: null,
}

export const createOnEmits = onEmitsFactory(emits)
