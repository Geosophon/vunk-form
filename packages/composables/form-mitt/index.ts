import mitt, { Emitter } from 'mitt'
import { inject, InjectionKey, onBeforeUnmount, provide } from 'vue'
export type FormEmitter = Emitter<{
  afterValidate: {
    isValid: boolean,
    invalidFields?: Record<string, {
      message?: string;
      fieldValue?: any;
      field?: string;
    }[]>
  }
}>
const vkfFormMittKey = Symbol('vkfFormMitt') as InjectionKey<FormEmitter>

export function initFormMitt () {
  const formMitt: FormEmitter = mitt()
  provide(vkfFormMittKey, formMitt)
  return formMitt
}
export function useFormMitt () {
  const mitt = inject(vkfFormMittKey, null)
  const mittOn: FormEmitter['on'] = (type, handler) => {
    if (!mitt) {
      // eslint-disable-next-line no-console
      console.warn('useFormMitt must be used within a VkfForm component')
      return
    }
    mitt.on(type, handler)
    onBeforeUnmount(() => {
      mitt.off(type, handler)
    })

  }
  return {
    mittOn,
    mitt,
  }
}

