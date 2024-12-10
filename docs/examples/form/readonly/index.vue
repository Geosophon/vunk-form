<script lang="ts">
import { defineComponent, reactive, ref } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { formItems } from './data'
import { setData } from '@vunk/core/shared/helper'

export default defineComponent({
  components: {
    VkfForm,
  },
  setup () {
    const data = reactive({ 
      'checkbox': [1],
      'input': '111',
      'select': 1, 
      'datePick': '2022-09-19T16:00:00.000Z', 
      'inputNumber': 3, 
      'radia': 1, 
      'upload': [ { 'name': 'yzq.sbx', url: '/images/element-demo.jpeg'  } ], 
      'slider': 1,
    })
    const readonly = ref(false)
    return {
      data,
      formItems,
      setData,
      readonly,
    }
  },
})
</script>
<template>
  <!-- {{ data }} -->
  <p>
    <ElButton @click="readonly = !readonly">
      !readonly
    </ElButton>
  </p>
 

  <VkfForm
    :data="data"
    :label-width="'auto'"
    :readonly="readonly"
    :form-items="formItems"
    @set-data="setData(data, $event)"
  ></VkfForm>
</template>
