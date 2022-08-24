<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElCheckbox, ElCheckboxGroup, ElCheckboxButton } from 'element-plus'
import { createCheckboxGroupBindProps, createCheckboxGroupOnEmits } from '@vunk-form/shared/element-plus'
import { pickObject } from '@vunk/core/shared/utils-object'

export default defineComponent({
  name: 'VkfCheckbox',
  components: {
    VkfFormItem,
    ElCheckbox,
    ElCheckboxGroup,
    ElCheckboxButton,
  },
  emits,
  props,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    
    const coreBindProps = createCheckboxGroupBindProps(props)
    const coreOnEmits = createCheckboxGroupOnEmits(emit)


    const options = computed(() => {
      return props.options.filter(item => item.value !== undefined
        && item.value !== null)
    })

    !props.modelValue && props.defaultModelValue && emit('update:modelValue', props.defaultModelValue)
    
    return {
      formItemBindProps,
      coreBindProps,
      coreOnEmits,
      options,
      pickObject,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <ElCheckboxGroup
      v-bind="coreBindProps"
      v-on="coreOnEmits"
    >
      <component
        :is="type === 'button' ? 'ElCheckboxButton' : 'ElCheckbox'" 
        v-for="item of options" 
        :key="item.value"
        :label="item.value"
        v-bind="pickObject(item, {
          excludes: ['label', 'value']
        })"
      >
        {{ item.label ?? item.value }}
      </component>
    </ElCheckboxGroup>

    
  </VkfFormItem>
</template>
