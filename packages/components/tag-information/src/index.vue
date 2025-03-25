<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { ElTag, ElPopover } from 'element-plus'
import { VkfInformation } from '@vunk/form'
import { isCallable } from '@vunk/shared/function'
import { createTagBindProps, createTagOnEmits } from '@vunk-form/shared/element-plus'

export default defineComponent({
  name: 'VkfTagInformation',
  components: {
    ElTag,
    ElPopover,
    VkfInformation,
  },
  props,
  emits,
  setup (props, { emit }) {
    const theTitle = computed(() => {
      return isCallable(props.title) 
        ? props.title(props.data) 
        : props.title
    })

    const tagProps = createTagBindProps(props)
    const tagEmits = createTagOnEmits(emit)
    return {
      theTitle,
      tagProps,
      tagEmits,
    }
  },
})
</script>
<template>
  <ElPopover
    :placement="placement"
    :title="theTitle"
    :width="250"
    :trigger="trigger"
    :show-after="showAfter"
  >
    <template #reference>
      <ElTag
        class="vkf-tag-information__tag"
        v-bind="tagProps"
        v-on="tagEmits"
      >
        {{ labelRender(data) }}
      </ElTag>
    </template>

    <VkfInformation
      :data="data"
      :form-items="formItems"
    >
      <slot></slot>
    </VkfInformation>
  </ElPopover>
</template>

<style>
.vkf-tag-information__tag{
  cursor: pointer;
}
.vkf-tag-information__tag + .vkf-tag-information__tag {
  margin-left: 0.5em;
}
</style>