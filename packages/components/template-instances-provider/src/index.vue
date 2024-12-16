<script lang="ts">
import { defineComponent } from 'vue'
import { initTemplateInstances, useTemplateInstances } from '@vunk-form/composables'
export default defineComponent({
  name: 'VkfTemplateInstancesProvider',
  props: {
    inheritTemplates: {
      type: Boolean,
      default: false,
    },
  },
  setup (props, { slots }) {

    if (props.inheritTemplates) {
      const inheritTemplates = useTemplateInstances()
      return () => slots.default?.({ 
        templateInstances: inheritTemplates, 
      })
    } 




    const templateInstances = initTemplateInstances()
    return () => slots.default?.({ templateInstances })
  },
})
</script>
