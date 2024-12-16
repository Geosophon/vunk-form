<script lang="ts" setup>
import { ref } from 'vue'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { setData } from '@vunk/core'
import { useDeferred } from '@vunk/core/composables'
import { ElForm, ElMessage } from 'element-plus'
interface FormData {
  username: string
  password: string
}

const formData = ref({} as FormData)

const elFormDef = useDeferred<InstanceType<typeof ElForm>>()
const formItems = ref<__VkfForm.FormItem<keyof FormData>[]>([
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

])

function submit () {
  elFormDef.value?.validate().then(() => {
    ElMessage.success('提交成功data:' + JSON.stringify(formData.value))
  }).catch(() => {
    ElMessage.error('请检查表单')
  })
}

</script>
<template>
  <VkfForm 
    :el-ref="elFormDef.resolve"
    :data="formData" 
    :form-items="formItems" 
    @set-data="setData(formData, $event)"
  >
  </VkfForm>
  <p>
    <el-button
      @click="submit"
    >
      提交
    </el-button>
  </p>
</template>