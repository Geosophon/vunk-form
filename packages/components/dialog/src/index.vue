<script lang="ts" setup>
import { createBindProps, createOnEmits, props as dprops, emits } from './ctx'
import { ElDialog } from 'element-plus'
import { VkfFormsProvider, VkfFormsView } from '@vunk-form/components/forms-provider'
import { computed, nextTick, ref, useSlots, watch } from 'vue'
defineOptions({
  name: 'VkfDialog',
  inheritAttrs: false,
})

const props = defineProps(dprops)
const emit = defineEmits(emits)

const coreProps = createBindProps(props)
const coreEmits = createOnEmits(emit)
const formsRef = ref<InstanceType<typeof VkfFormsView>>()
const slots = useSlots()
const hasFooterSlot = computed(() => !!slots.footer)



watch(() => props.modelValue, () => { // open 的时候，重置表单验证
  props.modelValue  && nextTick(() => {
    console.log('reset forms', formsRef.value?.forms)
    formsRef.value?.forms.forEach(({ form }) => form.clearValidate?.())
  })
})

async function validate () {
  return formsRef.value?.validate() ?? [] as boolean[]
}
const elForm = computed(() => formsRef.value?.forms[0]?.form)
const forms = computed(() => formsRef.value?.forms ?? [])



</script>
<template>
  <VkfFormsProvider>
    <ElDialog
      v-bind="{
        ...coreProps,
        ...$attrs,
      }"
      v-on="coreEmits"
    >
      <template #header>
        <slot name="header" />
      </template>

      <slot></slot>

      <VkfFormsView ref="formsRef" />

      <template
        v-if="hasFooterSlot"
        #footer
      >
        <slot
          name="footer"
          :forms="forms"
          :validate="validate"
          :el-form="elForm"
        />
      </template>
    </ElDialog>
  </VkfFormsProvider>
</template>
<style>
/* RTL support for Dialog */
.el-button + .el-button:dir(rtl) {
  margin-left: 0;
  margin-inline-start: 12px;
}

/* Dialog header close button positioning */
.el-dialog__header.show-close:dir(rtl) {
  padding-right: var(--el-dialog-padding-primary);
  padding-left: calc(
    var(--el-dialog-padding-primary) +
    var(--el-message-close-size, 16px)
  );
}

.el-dialog__headerbtn:dir(rtl) {
  right: auto;
  left: 0;
}

/* Dialog footer text alignment */
.el-dialog__footer:dir(rtl) {
  text-align: left;
}

/* Center layout should not be affected by RTL */
.el-dialog--center:dir(rtl) {
  text-align: center;
}

.el-dialog--center .el-dialog__footer:dir(rtl) {
  text-align: inherit;
}
</style>