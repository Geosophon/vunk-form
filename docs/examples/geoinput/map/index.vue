<script lang="tsx" setup>
import { VkfGeoinput } from '@vunk-form/components/geoinput'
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
  <VkfGeoinput 
    :slots="{
      map: mapSlot
    }"
    :map-to="mapXNode"
    :showMap="false"
    :dialogEdit="true"
    :dialogEditFullscreen="false"
    v-model="data.geo"
  >
  </VkfGeoinput>
  <div>111</div>
</VkDuplex>

</template>
<style scoped>
.map-x{
  height: 40vh;
}
</style>
