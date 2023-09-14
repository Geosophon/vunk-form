<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, h } from 'vue'
import { VkfInput, _VkfInputCtx } from '@vunk-form/components/input'
import { ElButton, ElIcon, FormItemRule } from 'element-plus'
import { Right } from '@element-plus/icons-vue'
import { isPlainObject } from '@vunk/core/shared/utils-object'
import { useComputedReadonly } from '@vunk-form/composables'
export default defineComponent({
  name: 'VkfInputLink',
  components: {
    VkfInput,
  },
  emits,
  props,
  setup (props, { emit }) {
    const coreProps = _VkfInputCtx.createBindProps(props)
    const coreEmits = _VkfInputCtx.createOnEmits(emit)
    const readonly = useComputedReadonly(props)

    const createAppendEl = (url: string) =>  () => h(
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
          message: '请输入正确的链接地址',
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
      rules,
      readonly, 
    }
  },
})
</script>
<template>
  
  <div class="vkf-form-item vkf-input-link">
    <VkfInput 
      :label="referenceLabel"
      :disabled="true"
      :modelValue="referenceUrl ?? uploadUrl"
      :inputSlots="{
        append: createAppendEl(referenceUrl ?? uploadUrl),
      }"
    >
    </VkfInput>

    <VkfInput
      v-if="!referenceOnly"
      v-bind="coreProps"
      v-on="coreEmits"
      :rules="rules"
      :readonly="readonly"
      :type="readonly ? 'text' : type"
      :inputSlots="{
        append: readonly ? createAppendEl(modelValue + '') : undefined,
      }"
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