<script lang="ts">
import { props } from './ctx'
import { defineComponent, getCurrentInstance, inject, onUnmounted } from 'vue'
import { S_TEMPLATE_INSTANCES } from '@vunk-form/components/form-item-renderer'
export default defineComponent({
  name: 'VkfFormItemRendererTemplate',
  props,
  setup (props) {
    const templateInstances = inject(S_TEMPLATE_INSTANCES)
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
