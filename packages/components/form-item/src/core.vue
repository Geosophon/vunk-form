<script lang="ts" setup>
import { ElFormItem, ElTooltip , ElIcon, ElButton } from 'element-plus'
import { Warning } from '@element-plus/icons-vue'

defineProps({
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
})

defineOptions({
  inheritAttrs: false,
})

</script>
<template>
  <ElFormItem
    v-bind="$attrs"
    :ref="elRef"
    class="vkf-form-item"
    :class="{
      'has-label-actions': $slots.labelActions,
    }"
    :label="label"
  >
    <template #default>
      <slot name="before"></slot>
      <slot />
      <slot name="after"></slot>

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
        >
          <ElButton text class="vkf-form-item-label-tip-button">
            <ElIcon><Warning /></ElIcon>
          </ElButton>
        </ElTooltip>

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

.el-form-item--label-top.vkf-form-item.has-label-actions > .el-form-item__label {
  width: 100%;
  padding: 0;
}


.vkf-form-item__tip {
  color: var(--el-text-color-secondary);
}

.vkf-form-item-label__actions {
  float: right;
  align-items: center;
  display: inline-flex;
  height: 1.8em;
}



</style>