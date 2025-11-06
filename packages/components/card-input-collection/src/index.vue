<script lang="ts">
import { defineComponent, h, Slots } from 'vue'
import Core from './core.vue'
import { props, emits } from './ctx'
export default defineComponent({
  name: 'VkfCardInputCollection',
  props,
  emits,
  setup (props, { slots, emit }) {
    return () => h(Core, {
      ...props,
      'onUpdate:modelValue': (e) => emit('update:modelValue', e),
    }, {
      ...props.slots as Slots,
      ...slots,
    })
  },
})
</script>
