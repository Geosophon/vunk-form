<script lang="ts">
import { useTemplateInstances } from '@vunk-form/composables'
import { props } from './ctx'
import { defineComponent, getCurrentInstance, onUnmounted } from 'vue'

export default defineComponent({
  name: 'VkfFormItemRendererTemplate',
  props,
  setup (props) {
    const templateInstances = useTemplateInstances()
    if (!templateInstances) throw new Error()

    const vm = getCurrentInstance()
    const oVm = templateInstances[props.type]
    
    if (vm && templateInstances) {
      templateInstances[props.type] = vm
    }

    onUnmounted(() => {
      templateInstances[props.type] = oVm
    })

    return () => null
  },
})
</script>
