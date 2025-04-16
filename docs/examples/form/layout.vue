<script lang="tsx">
import { defineComponent, reactive, ref, onMounted } from 'vue'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { setData, getValue } from '@vunk/core/shared/helper'
import { ElCol, ElForm } from 'element-plus'


interface FormData {
  username: string
  password: string
  size: number,
  time: string
  // [s: string]: any
}

export default defineComponent({
  components: {
    VkfForm,
  },
  setup () {
    const formData = reactive({} as FormData)
    const elFormNode = ref(null as unknown as InstanceType<typeof ElForm>)
    const formItems = ref<__VkfForm.FormItem<keyof FormData>[]>([
      {
        prop: 'username',
        templateType: 'VkfInput',
        label: '名称',
        rules: {
          required: true,
        },
        span: 12,
      },

      {
        prop: 'password',
        templateType: 'VkfInput',
        label: '密码',
        templateIf (data) {
          return data.username
        },
        span: 10,
        templateLayout: {
          allowEmpty: true,
          push: 2,
        },
      },

      {
        prop: 'username',
        templateType: 'VkfInput',
        label: '名称2',
        rules: {
          required: true,
        },
        span: 24,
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
    :form-items="formItems"  
    :el-ref="(elForm) => elFormNode = elForm"
    :layout="true"
    @set-data="setData(formData, $event)"
  >
  </VkfForm>
</template>
