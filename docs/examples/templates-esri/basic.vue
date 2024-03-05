<script lang="ts" setup>
import { EMPTY_FEATURE_COLLECTION } from '@vunk-form/components/esri-input-geojson'
import { VkfForm } from '@vunk-form/components/form'
import { VkfTemplatesEsri } from '@vunk-form/components/templates-esri'
import { AllTemplatesSource } from '@vunk-form/shared'
import { setData } from '@vunk/core'
import { computed, reactive } from 'vue'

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
    templateType: 'VkfEsriInputGeojson',
    label: '地理位置',
    prop: 'geo',
    showMap: true,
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
      <VkfTemplatesEsri
        :data="data"
        @setData="setData(data, $event)"
      ></VkfTemplatesEsri>
    </template>
  </VkfForm>
</template>