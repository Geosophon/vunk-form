<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkMonacoEditor, _VkMonacoEditorCtx } from '@vunk/plus/components/monaco-editor'
import { _VkfFormItemCtx, VkfFormItem } from '@vunk-form/components/form-item'
import { useComputedReadonly } from '@vunk-form/composables'


export default defineComponent({
  name: 'VkfMonacoEditor',
  components: {
    VkMonacoEditor,
    VkfFormItem,
  },
  props,
  emits,
  setup (props, { emit }) {

    const coreProps = _VkMonacoEditorCtx.createBindProps(props, ['readOnly', 'defaultOptions'])
    const coreEmits = _VkMonacoEditorCtx.createOnEmits(emit)

    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)
    
    return {
      formItemBindProps,
      readonly,
      coreProps,
      coreEmits,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
  >
    <VkMonacoEditor
      :read-only="readonly"
      v-bind="coreProps"
      :default-options="{
        scrollBeyondLastLine: false,
        ...defaultOptions,
      }"
      v-on="coreEmits"
    >
    </VkMonacoEditor>
  </VkfFormItem> 
</template>

<style>
.vkf-form-item .vk-monaco-editor{
  margin-top: 0.5em;
  width: 100%;
}
</style>