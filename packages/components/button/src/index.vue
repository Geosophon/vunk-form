<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, inject, Ref, ref } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createButtonBindProps, createButtonOnEmits } from '@vunk-form/shared/element-plus'
import { ElButton, ElForm, ElMessage } from 'element-plus'
type ElFormRef = Ref<InstanceType<typeof ElForm>>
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
    const coreOnEmits = createButtonOnEmits(emit, ['click'])
    const formBindProps = _VkfFormItemCtx.createBindProps(props)
    const elFormRef = inject<ElFormRef|null>('elFormRef', null)

    /* 验证可能的表单规则 */
    const handleClick = (e: MouseEvent) => {
  
      if (!elFormRef || !props.validate) return emit('click', e)

      elFormRef.value.validate()
        .then((flag) => {
          if (flag) {
            emit('click', e)
          }
        }).catch(err => {

          let msg = ''
          for (const key in err) {
            err[key].forEach((v) => {
              msg += v.message + ';'
            })
          }
          ElMessage({
            type: 'warning',
            message: msg,
          })
        })
    
    }
    

    return {
      formBindProps,
      coreBindProps,
      coreOnEmits,
      handleClick,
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
      @click="handleClick"
    >
      <template v-for="(item, key) of buttonSlots" #[key]="e" :key="key">
        <component :is="item?.(e)"></component>
      </template>
      
      <slot>{{ buttonLabel }}</slot>
    </ElButton>
  </VkfFormItem>
</template>
