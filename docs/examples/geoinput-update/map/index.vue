<script lang="tsx" setup>
import { VkfGeoinputUpdate } from '@vunk-form/components/geoinput-update'
import type { FeatureCollection } from 'geojson'
import { reactive, Ref, shallowRef } from 'vue'
import { VkDuplex } from '@vunk/core'
import TestLayer from './test-layer.vue'

const mapXNode = shallowRef() as Ref<HTMLDivElement>
const data = reactive({} as {
  geo: FeatureCollection
})
const mapSlot = () => <TestLayer />

</script>
<template>
<VkDuplex :direction="'row'" withFlex="both">
  <template #one>
    <div ref="mapXNode" class="map-x"></div>
  </template>
  <VkfGeoinputUpdate 
    :slots="{
      map: mapSlot
    }"
    :map-to="mapXNode"
    :showMap="false"
    :dialogEdit="true"
    :dialogEditFullscreen="false"
    v-model="data.geo"
  >
  </VkfGeoinputUpdate>
  <div>111</div>
</VkDuplex>

</template>
<style scoped>
.map-x{
  height: 40vh;
}
</style>
