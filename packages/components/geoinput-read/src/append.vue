<script lang="ts">
import { defineComponent } from 'vue'
import { ElButton, ElButtonGroup, ElIcon } from 'element-plus'
import { MapLocation } from '@element-plus/icons-vue'
export default defineComponent({
  components: {
    ElButton, ElIcon, ElButtonGroup,
    MapLocation,
  },
  emits: {
    mapLocationClick: null,
  },
})
</script>
<template>
  <ElButtonGroup>
    <ElButton class="vk-geoinput-read-map-location-x"  @click="$emit('mapLocationClick')">
      <ElIcon :color="'var(--el-color-primary)'">
        <MapLocation></MapLocation>
      </ElIcon>
    </ElButton>
  </ElButtonGroup>
</template>
