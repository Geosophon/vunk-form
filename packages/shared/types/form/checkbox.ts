
export interface CheckboxProps {
  
  value?: string | number | boolean
  label?: string
  
  'trueLabel'?: string | number
  'falseLabel'?: string | number
  disabled?: boolean
  border?: boolean
  size?: '' | 'default' | 'small' | 'large'
  name?: string
  checked?: boolean
  indeterminate?: boolean
  validateEvent?: boolean

}