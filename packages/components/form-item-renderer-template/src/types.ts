
import { __VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { NormalObject } from '@vunk/shared'
import type { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { MaybeArray, SetDataEvent } from '@vunk/core'
import { InputEffectContext } from '@vunk-form/shared'

type RendererTreeData = __VkfFormItemRenderer.RendererTreeData

// 内置字段
type InternalField = 'templateType' | 'templateIf' | 'informationProps' | 'templateProps' | 'inputEffect'

export interface DefaultSlotArguments {

  raw: RendererTreeData

  /**
   * 根据 templateIf 生成的控制显隐事件
   */
  templateIf: (e: NormalObject) => boolean 

  /**
   * @deprecated  use props
   */
  data: any

  /**
   * 当前表单项的数据，排除渲染占用字段
   */
  props: Omit<RendererTreeData, InternalField>


  /**
   * 提供给 Information 组件的 props
   */
  informationProps: NormalObject

  /**
   * 当前表单项，在整个 formItems 中的位置
   */
   k: (string|number)[]


  /**
   * FormItemRenderer 便于子组件使用
   */
  Renderer: typeof VkfFormItemRenderer

  /**
   * 对应的表单数据（如果formItem提供prop)
   */
  value?: never

  /**
   * 更新表单数据（如果formItem提供prop)
   */
  input?: (v: any) => void


  /**
   * input 执行后的副操作
   */
  inputEffect?: (v: any, e: InputEffectContext) => void



  /**
   * 从表单数据中获取对应的值
   */
  getDataValue: (key: MaybeArray<number | string>) => any

  /**
   * 更新表单数据
   */
  emitSetData: (e: SetDataEvent) => void

}


