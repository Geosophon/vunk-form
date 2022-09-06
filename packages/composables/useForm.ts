import { ComponentInternalInstance, ComputedRef, inject } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { VueComponentPropsType } from '@vunk/core'
import { computed } from '@vue/reactivity'

export const useForm = () => {
  return inject<ComponentInternalInstance & {
    props: VueComponentPropsType<typeof VkfForm>
  } | null>('vkfFormVm', null)
}

export const useComputedReadonly = (props: {
  readonly?: boolean
}): ComputedRef<boolean> => {
  const form = useForm()

  const readonly = computed(() => { 
    return props.readonly ?? form?.props.readonly ?? false
  })

  return readonly
}