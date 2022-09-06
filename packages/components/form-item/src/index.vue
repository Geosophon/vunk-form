<script lang="ts">
import { props } from './ctx'
import { defineComponent } from 'vue'
import { createFormItemBindProps } from '@vunk-form/shared/element-plus'
import { ElFormItem } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
export default defineComponent({
  name: 'VkfFormItem',
  components: {
    ElFormItem,
  },
  props,
  setup (props) {

    const formItemBindProps = createFormItemBindProps(props)
    const readonly = useComputedReadonly(props)
   
    return {
      formItemBindProps,
      readonly,
    }
  },
})
</script>
<template>
<ElFormItem 
  :class="{
    'is-readonly': readonly,
    'vkf-form-item--inline': inline
  }"
  v-bind="formItemBindProps"
  :size="formItemSize"
  :ref="elRef"
>   
  <template v-for="(item, key) of formItemSlots" #[key]="e" :key="key">
    <component :is="item?.(e)"></component>
  </template>
  <slot></slot>
</ElFormItem>
</template>
<style>
.vkf-form-item--inline{
  display: inline-flex;
}
</style>
