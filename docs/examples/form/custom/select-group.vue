<script lang="ts" setup>
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfFormItemRendererTemplateDefault } from '@vunk-form/components/form-item-renderer-template-default'
import { Media, SetDataEvent } from '@vunk/core'
import { pickObject } from '@vunk/core/shared/utils-object'
import type { FormItemRendererSource } from '@vunk/form'
import { computed, PropType } from 'vue'
import { OptionNode } from './types'
const props = defineProps({
  prop1: { // 一级绑定的prop
    type: String,
    default: '',
  },
  prop2: { // 二级绑定的prop
    type: String,
    default: '',
  },
  options: {
    type: Array as PropType<OptionNode[]>,
    default: () => [],
  },
  data: { // 表单数据
    type: Object,
    default: () => ({}),
  },
})
defineEmits({
  setData: (e: SetDataEvent) => e,
})

const source = computed(() => {
  const options1:Media[] = []
  const options2:Media[] = []
  props.options.forEach(item => {

    const v = pickObject(item, {
      excludes: ['children'],
    }) as Media
    options1.push(v)
    
    const currentTag1 = props.data[props.prop1]
    if (Array.isArray(currentTag1)) {
      currentTag1.includes(item.value) && options2.push(
        ...(item?.children || []),
      )
    }

  })

  return  [
    {
      templateType: 'VkfSelect',
      prop: props.prop1,
      filterable: true,
      options: options1,
      multiple: true,
      label: '标签',
    },
    {
      templateType: 'VkfSelect',
      prop: props.prop2,
      options: options2,
      label: '标签项',
    },
  ] as FormItemRendererSource[]
})

</script>
<template>
  <VkfFormItemRenderer :source="source">
    <VkfFormItemRendererTemplateDefault 
      :data="data"
      @setData="$emit('setData', $event)"
    />
  </VkfFormItemRenderer>
</template>
