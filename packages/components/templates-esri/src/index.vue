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
  props,
  emits,
  setup () {
    return {
      getValue,
    }
  },
})
</script>
<template>
  <VkfFormItemRendererTemplate type="VkfEsriInputGeojson">
    <template #default="{ props, modelValue, emitSetData }">
      <VkfEsriInputGeojson
        v-bind="props"
        :model-value="modelValue"
        @update:model-value="emitSetData({
          k: props.prop,
          v: $event,
        })"
      >
      </VkfEsriInputGeojson>
    </template>
  </VkfFormItemRendererTemplate>
</template>
