import type { Plugin } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { VkfTemplatesLayout } from '@vunk-form/components/templates-layout'

export default [
  VkfForm,
  VkfFormItemRenderer,
  VkfFormItemRendererTemplate,
  VkfTemplatesLayout,
] as unknown as Plugin[]
