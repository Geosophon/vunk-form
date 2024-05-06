<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElCheckbox, ElCheckboxGroup, ElCheckboxButton } from 'element-plus'
import { createCheckboxGroupBindProps, createCheckboxGroupOnEmits, isGte2_6_0 } from '@vunk-form/shared/element-plus'
import { pickObject } from '@vunk/core/shared/utils-object'
import { useComputedReadonly } from '@vunk-form/composables'
import type { CheckboxProps } from '@vunk-form/shared/types/form'
import { NormalObject } from '@vunk/core'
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
    
    const coreBindProps = createCheckboxGroupBindProps(props, ['disabled', 'label'])
    const coreOnEmits = createCheckboxGroupOnEmits(emit)


    const options = computed(() => {
      return props.options.filter(item => item.value !== undefined
        && item.value !== null)
    })

    !props.modelValue && props.defaultModelValue && emit('update:modelValue', props.defaultModelValue)
    
    const readonly = useComputedReadonly(props)


    
    /* 
      新 API value 在2.6.0 中已经可用，您可以使用 value API 来设置复选框的值。
    */
    const pickRadioProps = (item: CheckboxProps) => {
      const obj = pickObject(item, {
        excludes: ['label', 'value']
      }) as NormalObject

      if (isGte2_6_0) {
        obj.value = item.value
      } else {
        obj.label = item.value
      }

      return obj as CheckboxProps
    }
    
    return {
      formItemBindProps,
      coreBindProps,
      coreOnEmits,
      options,
      readonly,
      pickRadioProps
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <ElCheckboxGroup
      :class="{
        'is-readonly': readonly
      }"
      v-bind="coreBindProps"
      v-on="coreOnEmits"
      :disabled="readonly || disabled"
    >
      <component
        :is="type === 'button' ? 'ElCheckboxButton' : 'ElCheckbox'" 
        v-for="item of options" 
        :key="item.value"
        :label="item.value"
        v-bind="pickRadioProps(item)"
      >
        {{ item.label ?? item.value }}
      </component>
    </ElCheckboxGroup>

    
  </VkfFormItem>
</template>
<style>
.el-checkbox-group.is-readonly .el-checkbox,
.el-checkbox-group.is-readonly{
  --el-readonly-cursor: auto;
  --el-disabled-text-color: var(--el-checkbox-text-color);
  --el-checkbox-disabled-checked-input-fill: var(--el-checkbox-bg-color);
  --el-checkbox-disabled-checked-icon-color: var(--el-checkbox-checked-icon-color);
}


.el-checkbox-group.is-readonly .el-checkbox__input.is-checked+.el-checkbox__label {
  color: var(--el-checkbox-checked-text-color);
}
.el-checkbox-group.is-readonly .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: var(--el-checkbox-checked-bg-color);
    border-color: var(--el-checkbox-checked-input-border-color);
}
.el-checkbox-group.is-readonly .el-checkbox__input.is-disabled+span.el-checkbox__label,
.el-checkbox-group.is-readonly .el-checkbox__input.is-disabled .el-checkbox__inner {
  cursor: var(--el-readonly-cursor);
}



.el-checkbox-group.is-readonly .el-checkbox-button.is-checked:first-child .el-checkbox-button__inner{
  border-left-color: var(--el-checkbox-button-checked-border-color);
}

.el-checkbox-group.is-readonly .el-checkbox-button.is-checked .el-checkbox-button__inner {
    color: var(--el-checkbox-button-checked-text-color);
    background-color: var(--el-checkbox-button-checked-bg-color);
    border-color: var(--el-checkbox-button-checked-border-color);
    box-shadow: -1px 0 0 0 var(--el-color-primary-light-7);
}

.el-checkbox-group.is-readonly .el-checkbox-button.is-disabled .el-checkbox-button__inner{
  cursor: var(--el-readonly-cursor);
}
</style>
