<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElRadio, ElRadioGroup, ElRadioButton } from 'element-plus'
import type { RadioProps } from '@vunk-form/shared/types/form'
import { createRadioGroupBindProps, createRadioGroupOnEmits, isGte2_6_0 } from '@vunk-form/shared/element-plus'
import { pickObject } from '@vunk/core/shared/utils-object'
import { useComputedReadonly } from '@vunk-form/composables'
import { NormalObject } from '@vunk/core'
import OptionView from './option.vue'

export default defineComponent({

  components: {
    VkfFormItem, ElRadioGroup,
    OptionView,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
 
    const coreBindProps = createRadioGroupBindProps(props, ['disabled', 'type'])
    const coreOnEmits = createRadioGroupOnEmits(emit)

    const options = computed(() => {
      return props.options.filter(item => item.value !== undefined
        && item.value !== null)
    })

    const readonly = useComputedReadonly(props)

    /* 
      新 API value 在2.6.0 中已经可用，您可以使用 value API 来设置复选框的值。
    */
    const pickRadioProps = (item: RadioProps) => {
      const obj = pickObject(item, {
        excludes: ['label', 'value'],
      }) as NormalObject

      if (isGte2_6_0) {
        obj.value = item.value
      } else {
        obj.label = item.value
      }

      return obj as RadioProps
    }
    



    
    return {
      formItemBindProps,
      coreBindProps,
      coreOnEmits,
      options,
      readonly,
      pickRadioProps,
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
      :disabled="readonly || disabled"
      :type="type === 'card' ? 'button' : type"
      v-on="coreOnEmits"
    >
      <OptionView
        v-for="(item, index) of options"
        :key="`${item.value || item.label || index}`"
        :type="type"
        :item="item"
        :model-value="modelValue"
        @update:model-value="$emit('update:modelValue', $event)"
      >
        <template #option="optionProps">
          <slot name="option" v-bind="optionProps" />
        </template>
      </OptionView>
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
