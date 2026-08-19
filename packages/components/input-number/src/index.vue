<script lang="tsx">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElInputNumber } from 'element-plus'
import { createInputNumberBindProps, createInputNumberOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly } from '@vunk-form/composables'

export default defineComponent({
  name: 'VkfInputNumber',
  components: {
    VkfFormItem,
    ElInputNumber,
  },
  props,
  emits,
  setup (props, { emit }) {
    const iBindProps = createInputNumberBindProps(props,  ['disabled', 'readonly'])
    const iOnEmits = createInputNumberOnEmits(emit)
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    const theInputNumberSlots = computed(() => {
      if (
        // if there is no suffix slot and there is a unit
        !props.inputNumberSlots?.suffix
        && props.unit
      ) {
        return {
          ...props.inputNumberSlots,
          suffix: () => <span>{ props.unit }</span>,
        }
      }
    

      return props.inputNumberSlots
    })

    return {
      formItemBindProps,
      iBindProps,
      iOnEmits,
      readonly,
      theInputNumberSlots,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
    :style="{
      '--vkf-input-number-w': width
    }"
  >
    <ElInputNumber
      :class="{
        'is-readonly': readonly
      }"
      v-bind="iBindProps"
      :readonly="readonly"
      :disabled="readonly || disabled"
      v-on="iOnEmits"
    >
      <template 
        v-for="(item, key) of theInputNumberSlots" 
        :key="key"
        #[key]="e"
      >
        <component :is="item?.(e)"></component>
      </template>
    </ElInputNumber>
  </VkfFormItem>
</template>

<style>

.vkf-form-item .el-input-number:not(.el-slider__input) {
  width: var(--vkf-input-number-w);
}

.el-input-number.is-readonly{
  --el-readonly-cursor: text;
  --el-disabled-bg-color: initial;
  --el-disabled-text-color: var(--el-input-text-color);
}
.el-input-number.is-readonly .el-input-number__decrease, 
.el-input-number.is-readonly .el-input-number__increase{
  display: none;
}
.el-input-number.is-readonly .el-input.is-disabled,
.el-input-number.is-readonly .el-input.is-disabled .el-input__inner{
  cursor: var(--el-readonly-cursor);
}

.el-input__suffix-inner>:first-child:dir(rtl) {
  margin-left: 0;
  margin-inline-start: 8px;
}
</style>
