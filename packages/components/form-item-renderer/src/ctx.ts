import { ComponentInternalInstance, PropType } from 'vue'
import { RendererTreeData } from './types'

export const props = {
  source: {
    type: Array as PropType<RendererTreeData[]>,
    default: () => [],
  },
  templateInstances: {
    type: Object as PropType<Record<string, ComponentInternalInstance>>,
    default: undefined,
  },
  k: { // 在递归调用的情况下 标记当前 source 相对于 原source，所处的位置
    type: Array as PropType<(string|number)[]>,
    default: () => [],
  },
}

