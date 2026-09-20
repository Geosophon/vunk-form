<script lang="ts" setup>
import type { AnyFunc } from '@vunk/shared'
import type { ElForm } from 'element-plus'
import { setData } from '@vunk/core'
import { useDeferred, useModelComputed } from '@vunk/core/composables'
import { VkfForm } from '@vunk-form/components/form'
import { useLocale } from '@vunk-form/composables/element-plus'
import { validateCatch as defaultValidateCatch } from '@vunk-form/shared/form'
import { ElDialog } from 'element-plus'
import { type PropType, watch } from 'vue'
import { VkfFormsProvider } from '@vunk-form/components/forms-provider'

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  modelValue: {
    type: Object,
    default: () => ({}),
  },
  openReset: {
    type: Boolean,
    default: true,
  },
  visible: {
    type: Boolean,
    default: false,
  },
  formItems: {
    type: Array,
    default: () => [],
  },
  dialogFormProps: {
    type: Object,
    default: () => ({}),
  },

  validateCatch: {
    type: Function as PropType<AnyFunc>,
    default: defaultValidateCatch,
  },
  
  formdata: null,
})
const emit = defineEmits(['update:modelValue', 'update:visible', 'change', 'update:formdata'])

const { tr } = useLocale()

const formData = useModelComputed({
  key: 'formdata',
  default: {},
}, props, emit)

const formDef = useDeferred<InstanceType<typeof ElForm>>()
formDef.promise.then((form) => {
  props.dialogFormProps.elRef?.(form)
})

watch(() => props.visible, (v) => {
  if (props.openReset && v) {
    formData.value = { ...props.modelValue }

    setTimeout(() => {
      formDef.value?.clearValidate()
    })
  }
})

function handleSubmit () {
  formDef.value?.validate().then(() => {
    emit('update:modelValue', formData.value)
    emit('change', formData.value)
    emit('update:visible', false)
  }).catch(props.validateCatch)
}
</script>

<template>
  <ElDialog
    :model-value="visible"
    append-to-body
    @update:model-value="$emit('update:visible', $event)"
  >
    <template #header>
      <slot name="header"></slot>
    </template>

    <VkfFormsProvider>
      <VkfForm
        v-bind="dialogFormProps"
        :el-ref="formDef.resolve"
        :form-items="formItems"
        :data="formData"
        @set-data="setData(formData, $event)"
      >
      </VkfForm>
    </VkfFormsProvider>

    <template #footer>
      <ElButton @click="$emit('update:visible', false)">
        {{ tr('el.messagebox.cancel', '取消') }}
      </ElButton>
      <ElButton type="primary" @click="handleSubmit">
        {{ tr('el.messagebox.confirm', '确定') }}
      </ElButton>
    </template>
  </ElDialog>
</template>
