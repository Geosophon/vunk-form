<script lang="tsx" setup>
import { props as dProps, emits } from './ctx'
import { computed, ref, useId, nextTick } from 'vue'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { ElFormItem, ElIcon } from 'element-plus'
import { __VkfForm, useComputedReadonly } from '@vunk/form'
import { useModelComputed } from '@vunk/core/composables'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfTemplatesDefault } from '@vunk-form/components/templates-default'
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { setData } from '@vunk/core'
import { VkAvatar } from '@vunk/plus/components/avatar'
import { CloseBold, Select, EditPen } from '@element-plus/icons-vue'
import { VkText } from '@vunk/plus/components/text'


defineOptions({
  name: 'VkfEditableText',
  inheritAttrs: false,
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
const formItemContainerRef = ref<{ $el: HTMLDivElement }>()
const formItemRef = ref<typeof ElFormItem>()


const editSource = computed(() => {
  const source = { 
    templateType: 'VkfInput',
    ...formItemBindProps.value,
    inline: true,
    onBlur: props.clickOutsideToClose ? handleCheck : undefined,
    onKeydown: (e: any) => {
      if (e.key === 'Enter') {
        handleCheck()
      } else if (e.key === 'Escape') {
        handleCancel()
      }
      e.stopPropagation()
    },
    ...props.edit, 
    prop: prop.value,
    elRef: (e) => {
      props.edit?.elRef?.(e)
      formItemRef.value = e
    },
 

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

const originValue = ref(props.modelValue)


function handleEdit () {
  originValue.value = props.modelValue
  editable.value = true
  nextTick(() => {
    const input = formItemContainerRef.value?.$el.querySelector('input, textarea') as HTMLInputElement | HTMLTextAreaElement
    if (input) {
      input.focus()
    }
  })
}

function handleCheck () {

  const success = () => {
    editable.value = false
    emit('checked', props.modelValue)
  }
  const error = () => {
    // eslint-disable-next-line no-console
    console.warn('Validation failed, editable text remains open.')
  }

  if (props.validate) {
    props.validate(props.modelValue).then(success).catch(error)
  } else if (formItemRef.value?.validate) {
    formItemRef.value.validate().then(success).catch(error)
  } else {
    success()
  }
}
function handleCancel () {
  emit('update:modelValue', originValue.value)
  editable.value = false
}

</script>
<template>
  <VkfFormItem 
    v-if="readonly || !editable"
    v-bind="{
      ...formItemBindProps,
      ...$attrs,
    }"
    class="vkf-editable-text"
  >
    <slot name="text" :handle-edit="handleEdit">
      <VkText v-bind="textProps" @dblclick="handleEdit">
        {{ modelValue }}
      </VkText>
    </slot>
    <ElIcon  
      v-if="!readonly && showEditIcon" 
      color="var(--el-color-primary)"
      class="vk-editable-text-edit" 
      @click="handleEdit"
    > 
      <EditPen />
    </ElIcon>
  </VkfFormItem>

  <VkfRendererData 
    v-else
    :data="rendererData"
    @set-data="handleSetData"
  >
    <VkfFormItem ref="formItemContainerRef" class="vk-editable-text-edit-x" v-bind="$attrs">
      <VkfFormItemRenderer :source="editSource">
        <template #placeholder>
          <VkfTemplatesDefault></VkfTemplatesDefault>
        </template>
      </VkfFormItemRenderer>
      <div class="vkf-editable-text-actions">
        <VkAvatar
          :icon="Select"
          :size="iconSize"
          :color="'var(--el-color-primary)'"
          @click="handleCheck"
        ></VkAvatar>
        <VkAvatar
          :icon="CloseBold" :size="iconSize"
          :color="'var(--el-color-danger)'"
          @click="handleCancel"
        ></VkAvatar>
      </div>
    </VkfFormItem>
  </VkfRendererData>
</template>
<style>
.vkf-editable-text > .el-form-item__content{
    flex-wrap: nowrap;
}
.vkf-editable-text-actions{
  display: flex;
}
.vkf-editable-text-actions .el-avatar {
  cursor: pointer;
}
.vk-editable-text-edit{
  margin-inline-start: 4px;
  cursor: pointer;
}
.vk-editable-text-edit-x .el-form-item__content {
  flex-wrap: nowrap;
}
</style>