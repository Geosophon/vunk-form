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

// 默认只展开「基础信息」，「联系方式」为折叠状态
const activeNames = ref('base')

// 通过 elRef 拿到 ElForm 实例（已被 VkfForm 面向切片地 patch 过 validate），
// 调用 validate() 即可触发"校验完成信号"，驱动 VkfCollapse 展开报错面板。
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
      accordion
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
        title="联系方式（默认折叠）"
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
        title="test"
        name="test"
      >
        <VkfFormItem
          prop="test"
          label="测试项"
          :required="true"
        >
          <ElInput v-model="data.test" />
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
