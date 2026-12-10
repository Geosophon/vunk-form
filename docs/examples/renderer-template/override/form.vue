<script lang="ts" setup>
import { VkfForm, VkfFormItemRendererTemplate } from '@vunk/form'
import type { __VkfForm } from '@vunk/form'

// 复用默认表单源类型即可（其中 templateType: 'VkfUpload' 为内置类型）
export type FormItem<P = string> = __VkfForm.FormItem<P>

defineProps<{
  data: Record<string, any>
  formItems: FormItem[]
}>()
</script>

<template>
  <VkfForm
    :data="data"
    :form-items="formItems"
  >
    <!-- 注册与内置模板同名的 VkfUpload，覆盖内置上传控件 -->
    <template #rendererTemplate>
      <VkfFormItemRendererTemplate type="VkfUpload">
        <template #default="{ props, value, input }">
          <div class="demo-upload-override">
            <div class="demo-upload-override__head">
              <span class="demo-upload-override__title">自定义上传控件</span>
              <span class="demo-upload-override__badge">已覆盖内置 VkfUpload</span>
            </div>
            <div class="demo-upload-override__row">
              <span>label：{{ props.label }}</span>
              <span>accept：{{ props.accept }}</span>
            </div>
            <ul v-if="(value || []).length" class="demo-upload-override__list">
              <li v-for="(f, i) in (value || [])" :key="i">
                {{ f.name }}
              </li>
            </ul>
            <div v-else class="demo-upload-override__empty">暂无文件</div>
            <button
              class="demo-upload-override__btn"
              type="button"
              @click="input([...(value || []), { name: `demo-${Date.now()}.png` }])"
            >
              模拟选择文件
            </button>
          </div>
        </template>
      </VkfFormItemRendererTemplate>
    </template>
  </VkfForm>
</template>

<style scoped>
.demo-upload-override {
  max-width: 320px;
  padding: 12px;
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  background: var(--el-fill-color-light);
  font-size: 13px;
}

.demo-upload-override__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.demo-upload-override__title {
  font-weight: 600;
}

.demo-upload-override__badge {
  padding: 2px 6px;
  border-radius: 4px;
  color: var(--el-color-primary);
  background: var(--el-color-primary-light-9);
  font-size: 12px;
}

.demo-upload-override__row {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
  color: var(--el-text-color-secondary);
}

.demo-upload-override__list {
  margin: 0 0 8px;
  padding-left: 16px;
  color: var(--el-text-color-primary);
}

.demo-upload-override__empty {
  margin-bottom: 8px;
  color: var(--el-text-color-placeholder);
}

.demo-upload-override__btn {
  padding: 4px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: #fff;
  background: var(--el-color-primary);
}
</style>