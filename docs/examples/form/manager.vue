<script lang="ts" setup>
import { VkfForm } from '@vunk-form/components/form'
import { FormItemRendererSource, VkfInputSource } from '@vunk-form/shared/types'
import { computed, reactive, ref } from 'vue'
import { useSourceManager } from '@vunk-form/composables'
import { setData } from '@vunk/core/shared/helper'

const formData = reactive({
  'r': 0,
  'pi': 3.14,
})
const formSource = ref<FormItemRendererSource[]>([
  {
    templateType: 'VkfInput',
    prop: 'r',
    type: 'number',
    label: '圆的半径',
  },

  {
    templateType: 'VkfInput',
    prop: 'pi',
    type: 'number',
    label: '派的取值',
  },

  {
    prop: 'name',
    templateType: 'VkfSelect',
    label: '名称',
    id: 'cxName',
  },
])
const cFormSource = computed(() => formSource.value)

// url
const [source, { getManagerInfoByProp, getManagerInfoByKey, getManagerInfoById } ] = useSourceManager(cFormSource)
console.log(source)
const piItem = getManagerInfoByProp<VkfInputSource>('pi')
console.log(piItem)
piItem.source.disabled = true

const mj = computed(() => formData.r ? formData.pi * formData.r * formData.r : 0)
console.log(source.value, piItem.nextKey)
setData(source.value, {
  k: piItem.nextKey,
  v: {
    prop: 'mj',
    templateType: 'VkfInput',
    disabled: true,
    // modelValue: 11,
    label: '面积',
    modelValue: mj as unknown as number,
  } as VkfInputSource,
  insert: true,
})

const mjItem = getManagerInfoByProp<VkfInputSource>('mj')
const zc = computed(() => formData.r ? 2 * formData.pi * formData.r  : 0)
// setData(source.value, {
//   k: mjItem.nextKey,
//   v: {
//     prop: 'zc',
//     templateType: 'VkfInput',
//     disabled: true,
//     label: '周长',
//     modelValue: zc as unknown as number,
//   } as VkfInputSource,
//   insert: true,
// })

const fItem = getManagerInfoByKey([0])
console.log(fItem)
const nameItem = getManagerInfoById('cxName')
console.log(nameItem)

/* 添加布局操作 */
// const rItem = getManagerInfoByProp<VkfInputSource>('r')
// unsetData(source.value, {
//   k: rItem.key,
//   n: 2,
// })


// const wrapperSource = {
//   templateType: 'VkfFlex',
//   justify: 'space-between',
//   align: 'center',
//   class: 'sub-ml-xxs',
//   templateSlots: [
//     rItem.source,
//     piItem.source,
//   ],
// } as FormSource

// setData(source.value, {
//   k: rItem.key,
//   v: wrapperSource,
//   insert: true,
// })

// rItem.source.onChange = (e) => {
//   console.log(e)
// }


</script>
<template>
  {{ formData }}
  <VkfForm 
    :formItems="source" 
    :data="formData"
    @setData="setData(formData, $event)"
  >
  </VkfForm>
</template>
