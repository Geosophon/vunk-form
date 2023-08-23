<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfEsriInputGeojson } from '@vunk-form/components/esri-input-geojson'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { getValue } from '@vunk/core'

export default defineComponent({
  name: 'VkfTemplatesEsri',
  components: {
    VkfFormItemRendererTemplate,
    VkfEsriInputGeojson,
  },
  emits,
  props,
  setup () {
    return {
      getValue,
    }
  },
})
</script>
<template>
  <VkfFormItemRendererTemplate type="VkfEsriInputGeojson">
    <template #default="{data: props, templateIf }">
      <VkfEsriInputGeojson
        v-if="templateIf(data)"
        v-bind="props"
        :model-value="getValue(data, props.prop)"
        @update:model-value="$emit('setData', {
          k: props.prop,
          v: $event,
        })"
      >
      </VkfEsriInputGeojson>
    </template>
  </VkfFormItemRendererTemplate>
</template>
