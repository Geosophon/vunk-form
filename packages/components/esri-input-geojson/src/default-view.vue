<script lang="ts" setup>
import { VaTdtBasemap, VaMapView } from '@vuesri/core'
</script>
<template>
  <VaMapView>
    <VaTdtBasemap></VaTdtBasemap>
    <slot></slot>
  </VaMapView>
</template>
