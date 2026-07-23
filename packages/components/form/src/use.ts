import { AnyFunc } from '@vunk/shared'
import { ElForm, FormValidateCallback, FormValidationResult } from 'element-plus'
import { provide, shallowRef } from 'vue'

export { initFormMitt, type FormEmitter, useFormMitt } from '@vunk-form/composables/form-mitt'

export function initFormRef (props: {
 elRef: AnyFunc,
 onAfterValidate?: FormValidateCallback,
}) {
  const formRef = shallowRef<InstanceType<typeof ElForm>>()
  const setFormRef = (e) => {
    if (e) {
      const originalValidate: (callback?: FormValidateCallback) => FormValidationResult = e.validate 
      e.validate = (callback?: FormValidateCallback): FormValidationResult => {
        // 没参数， 始终走 promise 模式(失败会 reject), 在结果上挂 after-advice
        const result = originalValidate.call(e)
        if (result && typeof (result as Promise<unknown>).then === 'function') {
          return (result as Promise<unknown>).then(
            (val) => {
              props.onAfterValidate?.(true)
              callback?.(true)
              return val
            },
            (invalidFields) => {
              props.onAfterValidate?.(false, invalidFields)
              callback?.(false, invalidFields)
              throw invalidFields            // 保留 reject 语义, dialog-form 的 .catch 才会命中
            },
          ) as unknown as FormValidationResult
        }
        return result
      }

    }
    formRef.value = e
    props.elRef(e)
  } 
  provide('elFormRef', formRef)
  return {
    setFormRef,
    formRef,
  }
}

