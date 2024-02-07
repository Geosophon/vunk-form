<script lang="ts" setup>
import { VaSceneView, VaTdtBasemap } from '@vuesri/core'
</script>
<template>
  <VaSceneView
    style="height: 50vh;"
    :default-options="{
      center: [120, 30],
      zoom: 3
    }"
  >
    <VaTdtBasemap
      :type="'img_w'"
      :spatial-reference="{
        wkid: 3857
      }"
    />
  </VaSceneView>
</template>
