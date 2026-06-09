<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { ElInputTag } from 'element-plus'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createInputTagBindProps, createInputTagOnEmits } from '@vunk-form/shared/element-plus'
import { useComputedReadonly } from '@vunk-form/composables'

import type {} from 'element-plus/es/utils'

export default defineComponent({
  name: 'VkfInputTag',
  components: {
    ElInputTag,
    VkfFormItem,
  },
  props,
  emits,
  setup (props, { emit }) {
    const coreProps = createInputTagBindProps(props, ['readonly'])
    const coreEmits = createInputTagOnEmits(emit)
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    return {
      coreProps,
      formItemBindProps,
      readonly,
      coreEmits,
    }
  },
})
</script>

<template>
  <VkfFormItem v-bind="formItemBindProps">
    <ElInputTag
      v-bind="coreProps"
      :readonly="readonly"
      v-on="coreEmits"
    >
      <template 
        v-for="(item, key) of inputTagSlots" 
        :key="key"
        #[key]="e"
      >
        <component :is="item?.(e)"></component>
      </template>
    </ElInputTag>
    <slot name="formItem"></slot>
  </VkfFormItem>
</template>

<style>
/* RTL support for InputTag
   InputTag 主要使用 flexbox 布局，会自动适配 RTL。
   只需要处理一些物理属性的 margin。*/

/* 1. inner 容器的 margin：LTR 下使用 margin-left/margin-right，RTL 下使用逻辑属性 */
.el-input-tag:dir(rtl) .el-input-tag__inner.is-left-space {
  margin-left: 0;
  margin-inline-start: var(--el-input-tag-inner-padding);
}

.el-input-tag:dir(rtl) .el-input-tag__inner.is-right-space {
  margin-right: 0;
  margin-inline-end: var(--el-input-tag-inner-padding);
}

/* 2. input-tag-list 的 near 状态 margin */
.el-input-tag:dir(rtl) .el-input-tag__input-tag-list.is-near {
  margin-left: 0;
  margin-inline-start: var(--el-select-near-margin-left, 8px);
}

/* 3. prefix 和 suffix 的 padding：使用逻辑属性 */
.el-input-tag:dir(rtl) .el-input-tag__prefix {
  padding: 0;
  padding-inline: var(--el-input-tag-inner-padding);
}

.el-input-tag:dir(rtl) .el-input-tag__suffix {
  padding: 0;
  padding-inline: var(--el-input-tag-inner-padding);
}
</style>
