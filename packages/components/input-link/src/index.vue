<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, h } from 'vue'
import { VkfInput, _VkfInputCtx } from '@vunk-form/components/input'
import { ElButton, ElIcon, FormItemRule } from 'element-plus'
import { Right } from '@element-plus/icons-vue'
import { isPlainObject } from '@vunk/core/shared/utils-object'
import { useComputedReadonly } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'
export default defineComponent({
  name: 'VkfInputLink',
  components: {
    VkfInput,
  },
  props,
  emits,
  setup (props, { emit }) {
    const coreProps = _VkfInputCtx.createBindProps(props)
    const coreEmits = _VkfInputCtx.createOnEmits(emit)
    const readonly = useComputedReadonly(props)
    const { tr } = useLocale()

    const inputLabel = computed(() => props.label || tr('vkf.inputLink.label', '回填地址'))
    const inputPlaceholder = computed(() => props.placeholder || tr('vkf.inputLink.placeholder', '上传文件后, 将文件下载地址粘贴到此处'))
    const theReferenceLabel = computed(() => props.referenceLabel || tr('vkf.inputLink.referenceLabel', '参考地址'))

    const createAppendEl = (url?: string) =>  () => h(
      ElButton, {
        onClick: () => window.open(url),
        disabled: !url,
      }, () => h(ElIcon,
        {
          class: 'vkf-input-link-icon',
          size: 16,
        },
        () => h(Right),
      ),
    )
    
    const rules = computed(() => {
      const data = [
        {
          pattern: /^(http|https):\/\/([\w.]+\/?)\S*$/,
          message: tr('vkf.inputLink.invalidUrl', '请输入正确的链接地址'),
        },
      ] as FormItemRule[]

      if (Array.isArray(props.rules)) {
        data.push(...props.rules)
      } 

      if (isPlainObject(props.rules)) {
        data.push(props.rules as FormItemRule)
      }

      return data
    }) 

    return {
      coreProps,
      coreEmits,
      createAppendEl,
      inputLabel,
      inputPlaceholder,
      rules,
      theReferenceLabel,
      readonly, 
    }
  },
})
</script>
<template>
  <div class="vkf-form-item vkf-input-link">
    <VkfInput 
      :label="theReferenceLabel"
      :disabled="true"
      :model-value="referenceUrl ?? uploadUrl"
      :input-slots="{
        append: createAppendEl(referenceUrl ?? uploadUrl),
      }"
    >
    </VkfInput>

    <VkfInput
      v-if="!referenceOnly"
      v-bind="coreProps"
      :label="inputLabel"
      :placeholder="inputPlaceholder"
      :rules="rules"
      :readonly="readonly"
      :type="readonly ? 'text' : type"
      :input-slots="{
        append: readonly ? createAppendEl(modelValue) : undefined,
      }"
      v-on="coreEmits"
    >
    </VkfInput>
  </div>
</template>
<style>
.vkf-input-link-icon{
  color: var(--el-color-primary);
  cursor: inherit;
}
</style>