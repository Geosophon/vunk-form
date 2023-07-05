<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfGeoinput } from '@vunk-form/components/geoinput'
import { VkfFormItemRendererTemplate } from '@vunk-form/components/form-item-renderer-template'
import { getValue } from '@vunk/core'
export default defineComponent({
  name: 'VkfTemplatesMapbox',
  components: {
    VkfGeoinput,
    VkfFormItemRendererTemplate,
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
  <VkfFormItemRendererTemplate type="VkfGeoinput">
    <template #default="{data: props, templateIf }">
      <VkfGeoinput
        v-if="templateIf(data)"
        v-bind="props"
        :model-value="getValue(data, props.prop)"
        @update:model-value="$emit('setData', {
          k: props.prop,
          v: $event,
        })"
      ></VkfGeoinput>
    </template>
  </VkfFormItemRendererTemplate>
</template>
