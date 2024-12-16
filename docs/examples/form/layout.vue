<script lang="tsx">
import { defineComponent, reactive, ref, onMounted } from 'vue'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { setData, getValue } from '@vunk/core/shared/helper'
import { ElForm } from 'element-plus'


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
        span: 12,
      },

      {
        templateType: 'VkfFlex',
        // justify: 'space-between',
        class: 'custom-flex-box',
        templateSlots: [
          {
            templateType: 'VkfFlex',
            templateSlots: [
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
            ],
          },

          {
            templateType: 'VkfFlex',
            templateSlots: [
              {
                templateType: 'VkfDatePicker',
                prop: 'time',
              },
            ],
          },
        ],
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
    :row-source="{
      gutter: 20,
    }"
    :col-source="{
      span: 12,
    }"
    @set-data="setData(formData, $event)"
  >
  </VkfForm>
</template>
<style>
.custom-flex-box > * + *{
    margin-left: 2em;
}
</style>