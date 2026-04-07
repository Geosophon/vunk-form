<script lang="ts" setup>
import { __VkfFormsProvider, VkfFormsProvider, VkfFormsView } from '@vunk-form/components/forms-provider'
import { __VkfForm, VkfForm } from '@vunk-form/components/form'
import { reactive, ref } from 'vue'
import { setData } from '@vunk/core'
import { ElButton } from 'element-plus'

const formItems1: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    prop: 'name', 
    label: '姓名',
    required: true,
  },
  {
    templateType: 'VkfInput',
    prop: 'age', 
    label: '年龄',
  },
]

const formItems2: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfInput',
    prop: 'name2', 
    label: '姓名2',
    required: true,
  },
  {
    templateType: 'VkfInput',
    prop: 'age2', 
    label: '年龄2',
  },
]

const data1 = reactive({})
const data2 = reactive({})

const formsRef = ref<__VkfFormsProvider.ViewRef>()

function hanleValidate () {

  console.log('formsRef', formsRef.value)
  formsRef.value?.validate().then((res) => {
    console.log('验证结果', res)
  }).catch((err) => {
    console.error('验证失败', err)
  })
}

</script>
<template>
  <VkfFormsProvider>
    <VkfForm
      :data="data1"
      :form-items="formItems1"
      :segment-attrs="{
        id: 'form1'
      }"
      @set-data="setData(data1, $event)"
    ></VkfForm>
    <VkfForm
      :form-items="formItems2"
      :data="data2"
      @set-data="setData(data2, $event)"
    ></VkfForm>

    <el-button
      @click="hanleValidate"
    >
      验证
    </el-button>
    
    <VkfFormsView ref="formsRef">
      <template #default="formCtx">
        <el-button
          @click="formCtx.validate"
        >
          验证
        </el-button>

        <ElButton @click="() => console.log(formCtx)">
          formCtx
        </ElButton>
      </template>
    </VkfFormsView>
  </VkfFormsProvider>
</template>