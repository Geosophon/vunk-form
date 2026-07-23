<script lang="ts" setup>
import { ref } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { VkfFormItem } from '@vunk-form/components/form-item'
import { VkfCollapse } from '@vunk-form/components/collapse'
import { VkfCollapseItem } from '@vunk-form/components/collapse-item'
import { ElForm, ElInput, ElButton, ElMessage } from 'element-plus'
import { NormalObject } from '@vunk/core'
import { validateCatch } from '@vunk-form/shared/form'
import { useDeferred } from '@vunk/core/composables'

const data = ref({} as NormalObject)

// 非 accordion：默认全部折叠，校验失败时所有报错的面板同时展开
const activeNames = ref<string[]>([])

// const elFormRef = ref<InstanceType<typeof ElForm>>()
const elFormDef = useDeferred<InstanceType<typeof ElForm>>()


function submit () {
  elFormDef.value?.validate().then(() => {
    ElMessage.success('校验通过')
  }).catch(validateCatch)
}
</script>
<template>
  <VkfForm
    :el-ref="elFormDef.resolve"
    :model="data"
    label-width="80px"
  >
    <VkfCollapse
      v-model="activeNames"
    >
      <VkfCollapseItem
        title="基础信息"
        name="base"
      >
        <VkfFormItem
          prop="username"
          label="名称"
          :required="true"
        >
          <ElInput v-model="data.username" />
        </VkfFormItem>
      </VkfCollapseItem>

      <VkfCollapseItem
        title="联系方式"
        name="contact"
      >
        <VkfFormItem
          prop="phone"
          label="手机号"
          :required="true"
        >
          <ElInput v-model="data.phone" />
        </VkfFormItem>
      </VkfCollapseItem>

      <VkfCollapseItem
        title="地址"
        name="address"
      >
        <VkfFormItem
          prop="address"
          label="地址"
          :required="true"
        >
          <ElInput v-model="data.address" />
        </VkfFormItem>
      </VkfCollapseItem>
    </VkfCollapse>

    <p>
      <ElButton type="primary" @click="submit">
        提交
      </ElButton>
    </p>
  </VkfForm>
</template>
