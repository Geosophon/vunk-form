import type { Plugin } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { VkfFormItemRendererTemplateLayout } from '@vunk-form/components/form-item-renderer-template-layout'
import { VkfFormItemRendererTemplateDefault } from '@vunk-form/components/form-item-renderer-template-default'
export default [
  VkfForm,
  VkfFormItemRenderer,
  VkfFormItemRendererTemplate,
  VkfFormItemRendererTemplateLayout,
  VkfFormItemRendererTemplateDefault,
] as Plugin[]
