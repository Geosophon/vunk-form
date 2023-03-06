<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, ref, watch } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { ElCascader } from 'element-plus'
import { useComputedReadonly } from '@vunk-form/composables'
import { createCascaderBindProps, createCascaderOnEmits } from '@vunk-form/shared/element-plus'

export default defineComponent({
  name: 'VkfCascader',
  components: {
    ElCascader, VkfFormItem,
  },
  emits,
  props,
  setup (props, { emit }) {
    const coreBindProps = createCascaderBindProps(props, ['options'])
    const coreOnEmits = createCascaderOnEmits(emit)

    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const readonly = useComputedReadonly(props)

    /* set options */
    type OptionType = (typeof props.options)[number]
    const optionsFromUrl = ref<OptionType[]>([])
    const rUrlOptions = (url: string) => {
      if (url) {
        fetch(url)
          .then(res => res.json())
          .then(data => {
            optionsFromUrl.value = data
          })
      } else {
        optionsFromUrl.value = []
      }
    }
    if (props.optionsUrl) {
      rUrlOptions(props.optionsUrl)
    }
    watch(() => props.optionsUrl, (url) => {
      emit('update:modelValue', undefined)
      rUrlOptions(url)
    })
    const options = computed(() => optionsFromUrl.value.length 
      ? optionsFromUrl.value 
      : props.options,
    )

    /* set options /> */

    return {
      coreBindProps,
      coreOnEmits,

      formItemBindProps,
      readonly,
      options,
    }
  },
})
</script>
<template>
<VkfFormItem 
  v-bind="formItemBindProps"
>   
  <ElCascader
    v-bind="coreBindProps"
    v-on="coreOnEmits"
    :readonly="readonly"
    :options="options"
  >
  </ElCascader>
  
</VkfFormItem>
</template>
