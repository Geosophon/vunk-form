<script lang="ts">
import { defineComponent, h } from 'vue'
import { ElCollapse } from 'element-plus'
import SetAttrs from './set-attrs.vue'

export default defineComponent({
  name: 'VkfCollapse',
  props: {
    accordion: {
      type: Boolean,
    },
  },
  setup (props, { slots, attrs }) {
    return () => h(ElCollapse, {
      accordion: props.accordion,
      ...attrs,
    }, {
      ...slots,

      default: () => h(SetAttrs, {
        accordion: props.accordion,
      }, {
        default: () => slots.default?.(),
      }),

    })
  },
})
</script>
