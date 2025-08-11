<script lang="ts">
import { defineComponent, h } from 'vue'
import Core from './core.vue'
import { props, emits } from './ctx'
export default defineComponent({
  name: 'VkfInputCollection',
  props,
  emits,
  setup (props, { emit, slots }) {
    return () => h(Core, {
      ...props, 
      'onUpdate:modelValue': (v) => emit('update:modelValue', v),
    }, {
      ...props.slots,
      ...slots,
    })
  },
})
</script>
