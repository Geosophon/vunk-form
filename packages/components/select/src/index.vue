<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, ref, watch, nextTick } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createSelectBindProps, createSelectOnEmits } from '@vunk-form/shared/element-plus'
import { ElSelect, ElOption } from 'element-plus'
import { isPlainObject } from '@vunk/core/shared/utils-object'

export default defineComponent({
  name: 'VkfSelect',
  components: {
    VkfFormItem, ElSelect, ElOption,
  },
  emits,
  props,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const selectBindProps = createSelectBindProps(props)
    const selectOnEmits = createSelectOnEmits(emit)

    type OptionType = (typeof props.options)[number]
    const getKey = (item: OptionType) => isPlainObject(item.value) ? item.value[
      selectBindProps.value.valueKey
    ] : item.value

    const selectOptions = computed(() => {
      return props.options.reduce((a, c) => {
        const k = getKey(c)
        if (!k && k !== 0) return a
        a.push({
          ...c,
          key: k,
        })
        return a
      }, [] as (OptionType & { key: any })[])
    })

    const reshow = ref(true)
    watch(() => selectBindProps.value.multiple, () => {
      emit('update:modelValue', undefined)
      reshow.value = false
      nextTick(() => {
        reshow.value = true
      })
    })

    return {
      formItemBindProps,
      selectBindProps,
      selectOnEmits,
      selectOptions,
      reshow,
    }
  },
})
</script>
<template>
  <VkfFormItem v-bind="formItemBindProps">
    <ElSelect 
      v-bind="selectBindProps" 
      v-on="selectOnEmits" 
      v-if="reshow"
    >
      <ElOption 
        v-for="item of selectOptions" 
        v-bind="item"
        :key="item.key"
      ></ElOption>

      <template v-for="(item, key) of selectSlots" #[key]="e" :key="key">
        <component :is="item?.(e)"></component>
      </template>
      <slot></slot>
    </ElSelect>
  </VkfFormItem>
</template>
