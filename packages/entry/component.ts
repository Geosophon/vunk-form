import type { Plugin } from 'vue'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { VkfForm } from '@vunk-form/components/form'

export default [
  VkfFormItemRenderer,
  VkfFormItemRendererTemplate,
  VkfForm,
] as Plugin[]
