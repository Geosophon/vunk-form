<script lang="ts" setup>
import { VkfForm } from '@vunk-form/components/form'
import { VkfTemplatesMapbox } from '@vunk-form/components/templates-mapbox'
import { AllTemplatesSource } from '@vunk-form/shared'
import { setData } from '@vunk/core'
import { computed, reactive } from 'vue'
import { EMPTY_FEATURE_COLLECTION } from '@vumap/core/shared/static'
const data = reactive({
  geo: EMPTY_FEATURE_COLLECTION,
  readonly: false,
})
const formItems = computed<AllTemplatesSource[]>(() => [
  {
    templateType: 'VkfSwitch',
    prop: 'readonly',
    label: '只读',
  },
  {
    templateType: 'VkfGeoinput',
    label: '地理位置',
    prop: 'geo',
    readonly: data.readonly,
  },
]) 
</script>
<template>
  <VkfForm 
    :data="data" 
    @setData="setData(data, $event)"
    :formItems="formItems"
  >
    <template #rendererTemplate>
      <VkfTemplatesMapbox
        :data="data"
        @setData="setData(data, $event)"
      ></VkfTemplatesMapbox>
    </template>
  </VkfForm>
</template>