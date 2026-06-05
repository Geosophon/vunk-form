<script lang="ts" setup>
import { isGte2_6_0 } from '@vunk-form/shared/element-plus'
import { NormalObject } from '@vunk/shared'
import { pickObject } from '@vunk/shared/object'
import { ElCard, ElRadioButton, RadioProps, ElRadio } from 'element-plus'
import { computed, PropType } from 'vue'

const props = defineProps({
  type: {
    type: String as PropType<'radio' | 'button' | 'card'>,
    default: 'radio',
  },
  item: {
    type: Object as PropType<NormalObject>,
    required: true,
  },
  modelValue: null,
})

defineEmits([
  'update:modelValue',
])


const coreProps = computed(() => {
  const obj = pickObject(props.item, {
    excludes: ['label', 'value'],
  }) as NormalObject
  if (isGte2_6_0) {
    obj.value = props.item.value
  } else {
    obj.label = props.item.value
  }

  return obj as RadioProps
})
    

</script>
<template>
  <ElRadioButton v-if="type === 'button'" v-bind="coreProps">
    <slot name="option" v-bind="item">
      {{ item.label ?? item.value }}
    </slot>
  </ElRadioButton>

  <ElCard
    v-else-if="type === 'card'" 
    shadow="hover"
    class="vkf-radio-option-card"
    :class="{ 'is-checked': modelValue === item.value }"
    @click="$emit('update:modelValue', item.value)"
  >
    <div class="vkf-radio-option-card__content">
      <slot name="option" v-bind="item">
        {{ item.label ?? item.value }}
      </slot>
    </div>
    <ElRadio
      v-bind="coreProps"
      :border="false"
    ></ElRadio>
  </ElCard>

  <ElRadio v-else v-bind="coreProps">
    <slot name="option" v-bind="item">
      {{ item.label ?? item.value }}
    </slot>
  </ElRadio>
</template>
<style>
.vkf-radio-option-card.is-checked {
  border-color: var(--el-color-primary);
}
.vkf-radio-option-card{
  font-size: var(--el-font-size-base);
  cursor: pointer;
}
.vkf-radio-option-card:not(:last-child) {
  margin-inline-end: 30px;
}
.vkf-radio-option-card > .el-card__body{
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: max-content;
}

</style>