import { FormContext, FormValidateCallback, FormValidationResult } from 'element-plus'


export interface SegmentAttrs {
  form: FormContext
  validate: (callback?: FormValidateCallback) => FormValidationResult
  [key: string]: any
}

export interface ViewRef {
  forms: SegmentAttrs[]
  validate: () => Promise<FormValidationResult[]>
}
