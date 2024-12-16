import { ComponentInternalInstance, inject } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { VueComponentPropsType } from '@vunk/core'

export const useForm = () => {
  return inject<ComponentInternalInstance & {
    props: VueComponentPropsType<typeof VkfForm>
  } | null>('vkfFormVm', null)
}
