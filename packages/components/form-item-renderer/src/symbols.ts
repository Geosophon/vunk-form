import { ComponentInternalInstance, InjectionKey } from 'vue'

export const S_TEMPLATE_INSTANCES = Symbol('templateInstances') as InjectionKey<Record<string, ComponentInternalInstance>>