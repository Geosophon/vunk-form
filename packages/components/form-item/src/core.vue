<script lang="ts" setup>
import { ElFormItem, ElTooltip , ElIcon, ElButton } from 'element-plus'
import { Warning } from '@element-plus/icons-vue'
import { useFormMitt } from '@vunk-form/composables'
import { useCollapseItemContext } from '@vunk-form/components/collapse-item'
import { provideFormItemLabelContext } from './label-context'
import VkfFormItemAiButton from './ai-button.vue'
import { useAiGenerate } from './use'
import VkfFormItemValidateGuard from './validate-guard.vue'

const props = defineProps({
  labelTip: {
    type: String,
    default: '',
  },
  formItemTip: {
    type: String,
    default: '',
  },
  formItemTipClass: null,
  elRef: null,
  label: null,
  prop: null,
  labelTipProps: null,
  ai: null,
  aiOutput: null,
  fullLabel: null,
})

defineOptions({
  inheritAttrs: false,
})

const { mittOn } = useFormMitt()

let formItemInstance: { clearValidate?: () => void } | null = null

function setItemRef (el: unknown) {
  formItemInstance = el as { clearValidate?: () => void } | null
  props.elRef?.(el)
}

const { hasAi, generating, aiTip, handleGenerate, cancelGenerate } = useAiGenerate(props, {
  // 思考提示与校验信息同占一个位置，生成开始先清掉校验
  onBeforeGenerate: () => formItemInstance?.clearValidate?.(),
})

// 透出 AI 生成状态，供 VkfFormItemAiButton 在自定义 label 等位置消费
provideFormItemLabelContext({
  get hasAi () { return hasAi.value },
  get generating () { return generating.value },
  handleGenerate,
  cancelGenerate,
})

const collapseItemContext = useCollapseItemContext()

mittOn('afterValidate', ({ invalidFields }) => {
  if (!invalidFields || props.prop == null) return
  // only react when THIS field is among the invalid ones
  if (!(props.prop in invalidFields)) return

  const ctx = collapseItemContext
  if (!ctx) return // not wrapped in a collapse

  const name = ctx.name
  // accordion: model-value is a string; non-accordion: an array
  if (ctx.accordion) {

    // Object.keys 是按照插入顺序返回的，所以第一个 key 就是第一个被验证失败的字段
    const firstKey = Object.keys(invalidFields)[0]

    if (firstKey === props.prop) {
      if (ctx.activeNames.includes(name)) return
      ctx.handleItemClick(name)
    }

 
  } else {
    if (ctx.activeNames.includes(name)) return
    ctx.handleItemClick(name)
  }
})

</script>
<template>
  <ElFormItem
    v-bind="$attrs"
    :ref="setItemRef"
    :prop="prop"
    class="vkf-form-item"
    :class="{
      'is-full-label': $slots.labelActions || fullLabel,
    }"
    :label="label"
  >
    <template #default>
      <slot name="before"></slot>
      <VkfFormItemValidateGuard :suspended="generating">
        <slot />
      </VkfFormItemValidateGuard>
      <slot name="after"></slot>

      <div
        v-if="aiTip"
        class="vkf-form-item__tip vkf-form-item__tip--ai"
      >
        <span>{{ aiTip }}</span>
      </div>

      <div
        v-if="formItemTip"
        class="vkf-form-item__tip"
        :class="formItemTipClass"
      >
        <span>{{ formItemTip }}</span>
      </div>
    </template>

    <template #label="e">
      <slot name="label" v-bind="e">
        <span
          v-if="label"
          class="vkf-form-item-label__span"
        >{{ e.label }}</span>

        <ElTooltip
          v-if="labelTip"
          :content="labelTip"
          v-bind="labelTipProps"
        >
          <ElButton text class="vkf-form-item-label-tip-button">
            <ElIcon><Warning /></ElIcon>
          </ElButton>
        </ElTooltip>

        <VkfFormItemAiButton />

        <div
          v-if="$slots.labelActions"
          class="vkf-form-item-label__actions"
        >
          <slot name="labelActions"></slot>
        </div>
      </slot>
    </template>

    <template #error="e">
      <slot name="error" v-bind="e"></slot>
    </template>
  </ElFormItem>
</template>
<style>
.vkf-form-item-label__span{
  vertical-align: middle;
}

.vkf-form-item-label-tip-button:hover .el-icon {
  color: var(--el-color-primary);
}
.vkf-form-item-label-tip-button .el-icon {
  margin-top: -0.18em;
}
.vkf-form-item-label-tip-button.el-button{
  margin-inline-start: 4px;
  padding: 4px;
}

.el-form-item--label-top.vkf-form-item.is-full-label > .el-form-item__label {
  width: 100%;
  padding: 0;
}


.vkf-form-item__tip {
  color: var(--el-text-color-secondary);
  font-size: 12px;
}

.vkf-form-item__tip--ai {
  /* 与 .el-form-item__error 同位：不占流内空间，生成时不挤动布局 */
  position: absolute;
  top: 100%;
  left: 0;
  padding-top: 2px;
  font-size: 12px;
  line-height: 1;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.vkf-form-item-label__actions {
  float: right;
  align-items: center;
  display: inline-flex;
  height: 1.8em;
}



</style>