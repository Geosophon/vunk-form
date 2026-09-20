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
    
    // 无祖先时先挂载 placeholder（内置兜底模板），再挂载 default（业务模板）。
    // 模板注册采用"后写覆盖"，兜底先注册、显式注册后注册，
    // 从而保证 #rendererTemplate 等显式注册的同名模板优先于内置兜底。
    return () => [
      slots.placeholder?.(),
      slots.default?.({ templateInstances }),
    ]
  },
})
</script>
