<script lang="ts">
import { ComponentInternalInstance, defineComponent, provide, shallowReactive } from 'vue'
import { parentTemplateInstancesSymbol, S_TEMPLATE_INSTANCES } from '@vunk-form/components/form-item-renderer'
export default defineComponent({
  name: 'VkfTemplateInstancesProvider',
  setup (_, { slots }) {
    const templateInstances = shallowReactive<Record<string, ComponentInternalInstance>>({})

    provide(parentTemplateInstancesSymbol, templateInstances)
    provide(S_TEMPLATE_INSTANCES, templateInstances)
    
    return () => slots.default?.()
  },
})
</script>
