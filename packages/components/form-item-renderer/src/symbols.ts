import { ComponentInternalInstance, InjectionKey } from 'vue'

export const S_TEMPLATE_INSTANCES = Symbol('templateInstances') as InjectionKey<Record<string, ComponentInternalInstance>>

export const parentTemplateInstancesSymbol = Symbol('parentTemplateInstancesSymbol') as InjectionKey<Record<string, ComponentInternalInstance>>
