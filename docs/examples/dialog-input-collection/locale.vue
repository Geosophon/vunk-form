<script lang="ts" setup>
import type { __VkfDialogInputCollection } from '@vunk-form/components/dialog-input-collection'
import { VkfDialogInputCollection } from '@vunk-form/components/dialog-input-collection'
import { en, zhCn } from '@vunk-form/locale'
import { ElConfigProvider } from 'element-plus'
import { computed, ref } from 'vue'
import elEn from 'element-plus/es/locale/lang/en'
import elZhCn from 'element-plus/es/locale/lang/zh-cn'

const localeName = ref<'zh-CN' | 'en'>('zh-CN')

const locale = computed(() => {
  return localeName.value === 'zh-CN'
    ? {
      ...elZhCn,
      ...zhCn,
    }
    : {
      ...elEn,
      ...en,
    }
    
})

const data = ref([
  {
    field: 'name',
    label: '姓名',
    input_type: 'VkfInput',
    default_value: '张三',
    required: true,
  },
  {
    field: 'age',
    label: '年龄',
    input_type: 'VkfInputNumber',
    default_value: 18,
    required: false,
  },
])

const columns: __VkfDialogInputCollection.Column[] = [
  {
    label: '字段',
    templateType: 'VkfInput',
    prop: 'field',
  },
  {
    label: '显示名称',
    templateType: 'VkfInput',
    prop: 'label',
  },
  {
    label: '组件类型',
    templateType: 'VkfInput',
    prop: 'input_type',
  },
  {
    label: '默认值',
    templateType: 'VkfInput',
    prop: 'default_value',
  },
  {
    label: '必填',
    templateType: 'VkfSwitch',
    prop: 'required',
  },
]

const formdata = ref({})
const defaultItemValue = () => ({
  field: '',
  label: '',
  input_type: 'VkfInput',
  default_value: '',
  required: false,
})
</script>

<template>
  <ElConfigProvider :locale="locale">
    <ElRadioGroup v-model="localeName" class="mb-3">
      <ElRadioButton label="zh-CN">
        中文
      </ElRadioButton>
      <ElRadioButton label="en">
        English
      </ElRadioButton>
    </ElRadioGroup>

    <VkfDialogInputCollection
      v-model="data"
      v-model:formdata="formdata"
      label="Locale"
      label-position="top"
      :columns="columns"
      :default-item-value="defaultItemValue"
      :dialog-form-props="{
        labelWidth: 'auto',
      }"
      :modules="['operations:add']"
    >
    </VkfDialogInputCollection>
  </ElConfigProvider>
</template>
