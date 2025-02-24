<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, inject, provide, reactive, toRefs } from 'vue'
import { FormContext, formContextKey } from 'element-plus'
import { useFormLabelWidth } from 'element-plus/es/components/form/src/utils'

export default defineComponent({
  name: 'VkfFieldset',
  props,
  emits,
  setup (props) {
    const formContext = inject(formContextKey) as FormContext 

    const labelWidth = computed(() => {
      return props.labelWidth ?? formContext.labelWidth
    })
    const labelPosition = computed(() => {
      return props.labelPosition ?? formContext.labelPosition
    })

    provide(
      formContextKey,
      reactive({
        ...toRefs(formContext),
        labelWidth,
        labelPosition,
        ...useFormLabelWidth(),
      }) as any,
    )


    
    return {}
  },
})
</script>

<template>
  <fieldset class="vkf-fieldset">
    <slot></slot>
  </fieldset>
</template>

<style>
.vkf-fieldset {
  border: none;
  padding: 0;
  margin: 0;
}

</style>
