<script lang="tsx">
import { defineComponent, reactive, ref, h, onMounted } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { setData, getValue } from '@vunk/core/shared/helper'
import { FormItemRendererSource } from '@vunk-form/shared/types'
import { ElForm } from 'element-plus'

interface FormData { 
  username: string
  password: string
  [s: string]: any
}
type RendererSource = FormItemRendererSource

export default defineComponent({
  components: {
    VkfForm,
  },
  setup () {
    const formData = reactive({} as FormData)
    const elFormNode = ref(null as unknown as InstanceType<typeof ElForm>)
    const formItems = ref<RendererSource[]>([
      {
        prop: 'username',
        templateType: 'VkfInput',
        label: '名称',
        rules: {
          required: true,
        },
      },

      {
        prop: 'password',
        templateType: 'VkfInput',
        label: '密码',
      },
      
      {
        templateType: 'VkfSelect',
        prop: 'size',
        options: [
          {
            value: 1,
          },
          {
            value: 2,
          },
        ],
        selectSlots: {
          prefix: () => <div>213</div>,
        },
      },

      {
        templateType: 'VkfDatePicker',
        prop: 'time',
      },

    ])
    onMounted(() => {
      console.log(elFormNode.value)
    })

    return {
      formData,
      formItems,
      setData,
      getValue,
      elFormNode,
    }
    
  },
})
</script>
<template>
  <VkfForm 
    :data="formData" 
    :formItems="formItems" 
    @setData="setData(formData, $event)"
    :elRef="(elForm) => elFormNode = elForm"
  >
  </VkfForm>
</template>
