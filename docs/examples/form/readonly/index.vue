<script lang="ts">
import { defineComponent, reactive } from 'vue'
import { VkfForm } from '@vunk-form/components/form'
import { formItems } from './data'
import { setData } from '@vunk/core/shared/helper'

export default defineComponent({
  components: {
    VkfForm,
  },
  setup () {
    const data = reactive({})
    return {
      data,
      formItems,
      setData,
    }
  },
})
</script>
<template>
  <VkfForm
    :data="data"
    @setData="setData(data, $event)"
    :readonly="true"
    :formItems="formItems"
  ></VkfForm>
</template>
