<script lang="ts">
import { defineComponent } from 'vue'
import { VkWrapper } from '@vunk/core/components/wrapper'
import CoreVue from './core.vue'
import { emits, props, createBindProps, createOnEmits } from './ctx'
import { VmMap, VmTdtLayers } from '@vumap/core'
export default defineComponent({
  name: 'VkfGeoinputRead',
  components: {
    CoreVue,
    VkWrapper,
    VmTdtLayers,
  },
  props,
  emits,

  setup (props, { emit }) {
    const coreBindProps = createBindProps(props)
    const coreOnEmits = createOnEmits(emit)

    return {
      VmMap,
      coreBindProps,
      coreOnEmits,

    }
  },
})
</script>
<template>
<div class="vk-geoinput-read-x">
  <VkWrapper :is="VmMap" :show="showMap" :className="'vk-geoinput-read-map'">
    <slot name="map">
      <VmTdtLayers :type="'vec_w'" v-if="showMap"></VmTdtLayers>
    </slot>

    <CoreVue 
      v-bind="coreBindProps" 
      v-on="coreOnEmits"
    >
      <template #default="e">
        <slot v-bind="e"></slot>
      </template>
    </CoreVue>

  </VkWrapper>
</div>
</template>
<style>
.vk-geoinput-read-x{
  display: flex;
  flex-direction: column-reverse;
  margin-bottom: 18px;
}
.vk-geoinput-read-map{
  height: 300px;
}
</style>