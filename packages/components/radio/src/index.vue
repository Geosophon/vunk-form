<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElRadio, ElRadioGroup, ElRadioButton } from 'element-plus'
import { createRadioGroupBindProps, createRadioGroupOnEmits } from '@vunk-form/shared/element-plus'
import { pickObject } from '@vunk/core/shared/utils-object'
import { useComputedReadonly } from '@vunk-form/composables'
export default defineComponent({
  name: 'VkfRadio',
  components: {
    VkfFormItem, ElRadio, ElRadioGroup, ElRadioButton,
  },
  emits,
  props,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
 
    const coreBindProps = createRadioGroupBindProps(props, ['disabled'])
    const coreOnEmits = createRadioGroupOnEmits(emit)

    const options = computed(() => {
      return props.options.filter(item => item.value !== undefined
        && item.value !== null)
    })
    const readonly = useComputedReadonly(props)

    return {
      formItemBindProps,
      coreBindProps,
      coreOnEmits,
      options,
      pickObject,
      readonly,
    }

  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >

    <ElRadioGroup
      v-bind="coreBindProps"
      v-on="coreOnEmits"
      :disabled="readonly || disabled"
    >
      <component
        :is="type === 'button' ? 'ElRadioButton' : 'ElRadio'"
        v-for="item of options"
        :key="item.value"
        :label="item.value"
        v-bind="pickObject(item, {
          excludes: ['label', 'value']
        })"
      >
        {{ item.label ?? item.value }}
      </component>
    </ElRadioGroup>

  </VkfFormItem>
</template>
