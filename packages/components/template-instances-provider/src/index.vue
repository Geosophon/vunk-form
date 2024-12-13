<script lang="ts">
import { defineComponent } from 'vue'
import { initTemplateInstances } from '@vunk-form/composables'
export default defineComponent({
  name: 'VkfTemplateInstancesProvider',
  setup (_, { slots }) {
    const templateInstances = initTemplateInstances()
    
    return () => slots.default?.({
      templateInstances,
    })
  },
})
</script>
