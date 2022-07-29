<script lang="tsx">
import { defineComponent, reactive, ref, h, onMounted } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { setData, getValue } from '@vunk/core/shared/helper'
import { FormItemRendererSource, ElColSource, ElRowSource, VkfFlexSource } from '@vunk-form/shared/types'
import { ElForm } from 'element-plus'
import { VkfFormItemRendererTemplateLayout } from '@vunk-form/components/form-item-renderer-template-layout'

interface FormData {
  username: string
  password: string
  size: number,
  time: string
  // [s: string]: any
}
type RendererSource = FormItemRendererSource<keyof FormData> // 构建 RendererSource
  | ElColSource<RendererSource>
  | ElRowSource<RendererSource>
  | VkfFlexSource<RendererSource>

export default defineComponent({
  components: {
    VkfForm, VkfFormItemRendererTemplateLayout,
  },
  setup () {
    const formData = reactive({} as FormData)
    const elFormNode = ref(null as unknown as InstanceType<typeof ElForm>)
    const formItems = ref<RendererSource[]>([
      {
        templateType: 'ElRow',
        templateSlots: [
          {
            templateType: 'ElCol',
            span: 11,
            // push: 1,
            templateSlots: [
              {
                prop: 'username',
                templateType: 'VkfInput',
                label: '名称',
                rules: {
                  required: true,
                },
              },

            ],
          },

          {
            templateType: 'ElCol',
            span: 11,
            offset: 1,
            templateSlots: [
              {
                prop: 'password',
                templateType: 'VkfInput',
                label: '密码',
              },
            ],
          },
        ],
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
  <VkfForm :data="formData" :formItems="formItems" @setData="setData(formData, $event)"
    :elRef="(elForm) => elFormNode = elForm">
    <template #rendererTemplate>
      <VkfFormItemRendererTemplateLayout></VkfFormItemRendererTemplateLayout>
    </template>
  </VkfForm>
</template>
<style>
.custom-flex-box > * + *{
    margin-left: 2em;
}
</style>