<script lang="tsx" setup>
import { props as dProps, emits } from './ctx'
import { computed, useId } from 'vue'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { ElText } from 'element-plus'
import { __VkfForm, useComputedReadonly } from '@vunk/form'
import { useModelComputed } from '@vunk/core/composables'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { setData } from '@vunk/core'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { CloseBold, Checked } from '@element-plus/icons-vue'


defineOptions({
  name: 'VkfEditableText',
})
const props = defineProps(dProps)
const emit = defineEmits(emits)
const id = useId()
const editable = useModelComputed({
  key: 'editable',
  default: false,
}, props, emit)

const prop = computed(() => {
  return props.prop ?? id
})

const formItemBindProps = _VkfFormItemCtx.createBindProps(props, [])
const readonly = useComputedReadonly(props)


const editSource = computed(() => {
  const source = { 
    templateType: 'VkfInput',
    ...formItemBindProps.value,
    inline: true,
    ...props.edit, 
    prop: prop.value,

  } as __VkfForm.FormItem

  return [source]
})

const rendererData = computed(() => {
  const data = {}
  setData(data, {
    k: prop.value,
    v: props.modelValue,
  })  
  return data
})

const handleSetData = ({ v }) => {
  emit('update:modelValue', v)
}

function toggle () {
  editable.value = !editable.value
}

</script>
<template>
  <VkfFormItem 
    v-if="readonly || !editable"
    v-bind="formItemBindProps"
  >
    <slot name="text">
      <ElText @dblclick="toggle">
        {{ modelValue }}
      </ElText>
    </slot>
  </VkfFormItem>

  <VkfRendererData 
    v-else
    :data="rendererData"
    @set-data="handleSetData"
  >
    <VkfFormItem>
      <VkfFormItemRenderer :source="editSource">
        <template #placeholder>
          <VkfTemplatesDefault></VkfTemplatesDefault>
        </template>
      </VkfFormItemRenderer>
      <div>
        <VkAvatar :icon="Checked"></VkAvatar>
        <VkAvatar :icon="CloseBold"></VkAvatar>
      </div>
    </VkfFormItem>
  </VkfRendererData>
</template>
