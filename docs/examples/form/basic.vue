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
    const formData = reactive({
      'username': 'cx',
      'time': '2022/1/1',
    })
    const elFormNode = ref(null as unknown as InstanceType<typeof ElForm>)
    const formItems = ref<RendererSource[]>([
      // {
      //   templateType: 'ElRow',
      //   justify: 'end',

      //   templateSlots: {
      //     default: [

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

      //     ],
      //   },
      // },
      
      {
        templateType: 'VkfSelect',
        prop: 'size',
        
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
