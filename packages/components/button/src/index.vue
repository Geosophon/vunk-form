<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createButtonBindProps, createButtonOnEmits } from '@vunk-form/shared/element-plus'
import { ElButton } from 'element-plus'
export default defineComponent({
  name: 'VkfButton',
  components: {
    VkfFormItem,
    ElButton,
  },
  emits,
  props,
  setup (props, { emit }) {
    const coreBindProps = createButtonBindProps(props)
    const coreOnEmits = createButtonOnEmits(emit)
    const formBindProps = _VkfFormItemCtx.createBindProps(props)
    /* 验证可能的表单规则 */
    

    return {
      formBindProps,
      coreBindProps,
      coreOnEmits,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formBindProps"
  >
    <ElButton 
      v-bind="coreBindProps"
      v-on="coreOnEmits"
    >
      <template v-for="(item, key) of buttonSlots" #[key]="e" :key="key">
        <component :is="item?.(e)"></component>
      </template>
      
      <slot>{{ buttonLabel }}</slot>
    </ElButton>
  </VkfFormItem>
</template>
