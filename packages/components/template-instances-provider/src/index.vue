<script lang="ts">
import { defineComponent } from 'vue'
import { initTemplateInstances, useTemplateInstances } from '@vunk-form/composables'
export default defineComponent({
  name: 'VkfTemplateInstancesProvider',
  setup (props, { slots }) {

    const perent = useTemplateInstances()
    const templateInstances = initTemplateInstances()

    if (perent) {
      return () => slots.default?.({ templateInstances })
    }
    
    return () => [
      slots.default?.({ templateInstances }),
      slots.placeholder?.(),
    ]
  },
})
</script>
