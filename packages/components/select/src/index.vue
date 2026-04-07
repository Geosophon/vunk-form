<script lang="ts">
import { defineComponent, h } from 'vue'
import Core from './core.vue'
import { props, emits, createOnEmits } from './ctx'
import { vOn } from '@vunk/core/shared/utils-vue'
export default defineComponent({
  name: 'VkfSelect',
  props,
  emits,
  setup (props, { emit, slots }) {
    const coreEmits = createOnEmits(emit)
    return () => h(Core, {
      ...props,
      ...vOn(coreEmits),
    }, {
      ...props.slots,
      ...slots,
    })
  },
})
</script>
