<script lang="ts">
import { initRendererData } from '@vunk-form/composables'
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'VkfRendererData',
  props,
  emits,
  setup (props, { emit, slots }) {

    const rendererData = initRendererData(props, { emit })

    return () => slots.default?.(rendererData)
  },
})
</script>
