import { TemplateInstances } from '@vunk-form/shared'
import { inject, provide, shallowReactive } from 'vue'


export const initTemplateInstances = () => {
  const templateInstances = shallowReactive<TemplateInstances>({})
  provide('vkTemplateInstances', templateInstances)
  return templateInstances
}

export const useTemplateInstances = () => {
  const templateInstances = inject<TemplateInstances | null>(
    'vkTemplateInstances', 
    null,
  )
  return templateInstances
}