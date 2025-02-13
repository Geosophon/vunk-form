import { TemplateInstances } from '@vunk-form/shared'
import { inject, provide, shallowReactive } from 'vue'


const PARENT_KEY = Symbol('PARENT_KEY')

export const useTemplateInstances = () => {
  const templateInstances = inject<TemplateInstances | null>(
    'vkTemplateInstances', 
    null,
  )
  return templateInstances
}

export const useTemplateInstancesContext = () => {
  const templateInstances = useTemplateInstances()

  const getParent = (ins: TemplateInstances | null) => {
    return ins?.[PARENT_KEY]
  }

  const getTemplateInstance = (key: string) => {
    // 先看自己有没有, 一级级往上找
    let instance = templateInstances?.[key]
    if (instance) return instance
    let parent = getParent(templateInstances)
    while (parent) {
      instance = parent?.[key]
      if (instance) return instance
      parent = getParent(parent)
    }
    return null
  }

  return {
    templateInstances,
    getTemplateInstance,
    getParent,
  }

}

export const initTemplateInstances = () => {
  const perent = useTemplateInstances()
  const templateInstances = shallowReactive<TemplateInstances>({})
  templateInstances[PARENT_KEY] = perent
  provide('vkTemplateInstances', templateInstances)
  return templateInstances
}

