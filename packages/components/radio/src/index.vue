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

    !props.modelValue
      && props.defaultModelValue 
      && emit('update:modelValue', props.defaultModelValue)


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
      :class="{
        'is-readonly': readonly
      }"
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
<style>
.el-radio-group.is-readonly,
.el-radio-group.is-readonly .el-radio-button{
  --el-readonly-cursor: auto;
  --el-disabled-bg-color: initial;
  --el-disabled-text-color: initial;
  --el-radio-button-disabled-checked-fill: var(--el-radio-button-checked-bg-color);
}

.el-radio-group.is-readonly .is-active .el-radio-button__original-radio:disabled+.el-radio-button__inner{
  color: var(--el-radio-button-checked-text-color);
}
.el-radio-group.is-readonly .el-radio-button__original-radio:disabled+.el-radio-button__inner {
  cursor: var(--el-readonly-cursor);
}

.el-radio-group.is-readonly  .el-radio__input.is-checked+.el-radio__label{
 color: var(--el-color-primary);
}
.el-radio-group.is-readonly .el-radio__input.is-checked .el-radio__inner {
  border-color: var(--el-color-primary);
  background: var(--el-color-primary);

}
.el-radio-group.is-readonly .el-radio__input .el-radio__inner,
.el-radio-group.is-readonly .el-radio__input.is-disabled+span.el-radio__label {
 cursor: var(--el-readonly-cursor);
}
 
</style>
