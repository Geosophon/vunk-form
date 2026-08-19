<script lang="ts" setup>
import { ref, h } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { NormalObject } from '@vunk/core'
import { VkfSwitch } from '@vunk-form/components/switch'
import { VkfInput } from '@vunk-form/components/input'
import { VkfSelect } from '@vunk-form/components/select'
import { VkfCheckbox } from '@vunk-form/components/checkbox'
import { VkfRadio } from '@vunk-form/components/radio'
import { ElButton } from 'element-plus'

const data = ref({
  username: '',
  switch: true,
  select: '',
  checkbox: [],
  radio: '',
} as NormalObject)

const selectOptions = [
  { label: '选项一', value: '1' },
  { label: '选项二', value: '2' },
  { label: '选项三', value: '3' },
]

const checkboxOptions = [
  { label: '选项A', value: 'a' },
  { label: '选项B', value: 'b' },
  { label: '选项C', value: 'c' },
]

const radioOptions = [
  { label: '单选1', value: '1' },
  { label: '单选2', value: '2' },
  { label: '单选3', value: '3' },
]
</script>

<template>
  <h4>LTR（对照组 · label-position="end"）</h4>
  <VkfForm
    :model="data"
    :label-width="'auto'"
    :label-suffix="':'"
    :label-position="'start'"
    require-asterisk-position="right"
  >
    <VkfInput
      v-model="data.username"
      prop="username"
      label="用户名"
      :required="true"
      placeholder="请输入用户名"
    />

    <VkfSwitch
      v-model="data.switch"
      prop="switch"
      label="开关"
    />

    <VkfSelect
      v-model="data.select"
      prop="select"
      label="选择器"
      :options="selectOptions"
      placeholder="请选择"
    />

    <VkfCheckbox
      v-model="data.checkbox"
      prop="checkbox"
      label="复选框"
      :options="checkboxOptions"
    />

    <VkfRadio
      v-model="data.radio"
      prop="radio"
      label="单选框"
      :options="radioOptions"
    />

    <VkfInput
      v-model="data.username"
      label="带提示"
      label-tip="这是一个标签提示"
      placeholder="请输入"
    />

    <VkfInput
      v-model="data.username"
      label="带操作"
      label-position="top"
      placeholder="请输入"
      :form-item-slots="{
        labelActions: () => h(ElButton, { type: 'primary', size: 'small' }, () => '操作按钮')
      }"
    />
  </VkfForm>

  <h4>RTL</h4>
  <VkfForm
    dir="rtl"
    :label-width="'auto'"
    :label-suffix="':'"
    :label-position="'start'"
    require-asterisk-position="right"
  >
    <VkfInput
      v-model="data.username"
      placeholder="请输入用户名" 
      prop="username"
      label="用户名"
      :rules="[
        { required: true, message: '请输入用户名', trigger: 'blur' },
        { min: 3, max: 10, message: '长度请控制在 3-10', trigger: 'blur' },
      ]"
    />

    <VkfSwitch
      v-model="data.switch"
      prop="switch"
      label="开关"
    />

    <VkfSelect
      v-model="data.select"
      prop="select"
      label="选择器"
      :options="selectOptions"
      placeholder="请选择"
    />

    <VkfCheckbox
      v-model="data.checkbox"
      prop="checkbox"
      label="复选框"
      :options="checkboxOptions"
    />

    <VkfRadio
      v-model="data.radio"
      prop="radio"
      label="单选框"
      :options="radioOptions"
    />

    <VkfInput
      v-model="data.username"
      label="带提示"
      label-tip="这是一个标签提示"
      placeholder="请输入"
    />

    <VkfInput
      v-model="data.username"
      label="带操作"
      label-position="top"
      placeholder="请输入"
      :form-item-slots="{
        labelActions: () => h(ElButton, { type: 'primary', size: 'small' }, () => '操作按钮')
      }"
    />
  </VkfForm>
</template>
