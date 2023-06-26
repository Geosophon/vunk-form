<script lang="ts">
import { props } from './ctx'
import { computed, defineComponent } from 'vue'
import { createFormItemBindProps } from '@vunk-form/shared/element-plus'
import { ElFormItem } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
import { isNotEmptyObject } from '@vunk/core/shared/utils-object'
export default defineComponent({
  name: 'VkfFormItem',
  components: {
    ElFormItem,
  },
  props,
  setup (props) {

    const formItemBindProps = createFormItemBindProps(props, ['rules'])
    const readonly = useComputedReadonly(props)

    const rules = computed(() => {
      let data = props.rules
      if (Array.isArray(data)) {
        data = data.filter((rule) => {
          return isNotEmptyObject(rule)
        })
      }
      return data
    })
  
    return {
      formItemBindProps,
      readonly,
      rules,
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
  :rules="rules"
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
