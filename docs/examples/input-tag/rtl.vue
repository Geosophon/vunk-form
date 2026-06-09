<script lang="ts" setup>
import { VkfInputTag } from '@vunk-form/components/input-tag'
import { VkfForm } from '@vunk-form/components/form'
import { ref, h } from 'vue'

const value = ref(['标签1', '标签2', '标签3'])
const valueCollapse = ref(['标签1', '标签2', '标签3', '标签4', '标签5'])
const valueWithPrefix = ref(['标签1', '标签2'])
const valueWithSuffix = ref(['标签1', '标签2'])

const prefixSlot = {
  prefix: () => h('span', '前缀')
}

const suffixSlot = {
  suffix: () => h('span', '后缀')
}
</script>
<template>
  <h4>LTR（对照组）</h4>

  <p>基础用法</p>
  <VkfInputTag
    v-model="value"
    placeholder="请输入标签"
  />

  <p>折叠标签</p>
  <VkfInputTag
    v-model="valueCollapse"
    :collapse-tags="true"
    :max-collapse-tags="2"
    placeholder="请输入标签"
  />

  <p>带前缀</p>
  <VkfInputTag
    v-model="valueWithPrefix"
    placeholder="请输入标签"
    :input-tag-slots="prefixSlot"
  />

  <p>带后缀</p>
  <VkfInputTag
    v-model="valueWithSuffix"
    placeholder="请输入标签"
    :input-tag-slots="suffixSlot"
  />

  <h4>RTL</h4>
  <VkfForm dir="rtl">
    <p>基础用法</p>
    <VkfInputTag
      v-model="value"
      placeholder="请输入标签"
    />

    <p>折叠标签</p>
    <VkfInputTag
      v-model="valueCollapse"
      :collapse-tags="true"
      :max-collapse-tags="2"
      placeholder="请输入标签"
    />

    <p>带前缀</p>
    <VkfInputTag
      v-model="valueWithPrefix"
      placeholder="请输入标签"
      :input-tag-slots="prefixSlot"
    />

    <p>带后缀</p>
    <VkfInputTag
      v-model="valueWithSuffix"
      placeholder="请输入标签"
      :input-tag-slots="suffixSlot"
    />
  </VkfForm>
</template>
