<script lang="tsx">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { ElTag, ElPopover } from 'element-plus'
import { VkfInformation } from '@vunk/form'
import { isCallable } from '@vunk/shared/function'
import { createTagBindProps, createTagOnEmits } from '@vunk-form/shared/element-plus'
import { vOn } from '@vunk/core/shared/utils-vue'

export default defineComponent({
  name: 'VkfInformationTag',
  props,
  emits,
  setup (props, { emit, slots }) {
    const theTitle = computed(() => {
      return isCallable(props.title) 
        ? props.title(props.data) 
        : props.title
    })

    const tagProps = createTagBindProps(props)
    const tagEmits = createTagOnEmits(emit)
    return () => <ElPopover
      placement={props.placement}
      title={theTitle.value}
      width={250}
      trigger={props.trigger}
      show-after={props.showAfter}
    >

      {{
        reference: () => <ElTag
          class="vkf-information-tag__tag"
          {...tagProps.value}
          {...vOn(tagEmits)}
        >
          { props.labelRender(props.data) }
        </ElTag>,

        default: () => <VkfInformation
          data={props.data}
          form-items={props.formItems}
        >
          { slots.default?.() }
        </VkfInformation>,
      }}
    </ElPopover>
  },
})
</script>

<style>
.vkf-information-tag__tag{
  cursor: pointer;
}
.vkf-information-tag__tag + .vkf-information-tag__tag {
  margin-left: 0.5em;
}
</style>