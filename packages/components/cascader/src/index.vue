<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElCascader } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
import { createCascaderBindProps, createCascaderOnEmits } from '@vunk-form/shared/element-plus'
export default defineComponent({
  name: 'VkfCascader',
  components: {
    ElCascader, VkfFormItem,
  },
  emits,
  props,
  setup (props, { emit }) {
    const coreBindProps = createCascaderBindProps(props)
    const coreOnEmits = createCascaderOnEmits(emit)

    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    return {
      coreBindProps,
      coreOnEmits,

      formItemBindProps,
      readonly,
    }
  },
})
</script>
<template>
<VkfFormItem 
  v-bind="formItemBindProps"
>   
  <ElCascader
    v-bind="coreBindProps"
    v-on="coreOnEmits"
    :readonly="readonly"
  >
  </ElCascader>
  
</VkfFormItem>
</template>
