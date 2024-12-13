import { computed, ComputedRef } from 'vue'
import { useForm } from './useForm'

export const useComputedReadonly = (props: {
  readonly?: boolean
}): ComputedRef<boolean> => {
  const form = useForm()

  const readonly = computed(() => { 
    return props.readonly ?? form?.props.readonly ?? false
  })

  return readonly
}


