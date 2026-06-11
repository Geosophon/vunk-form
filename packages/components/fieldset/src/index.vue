<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, inject, provide, reactive, ref, toRefs } from 'vue'
import { FormContext, formContextKey } from 'element-plus'
import { useFormLabelWidth } from 'element-plus/es/components/form/src/utils'
import { NormalObject } from '@vunk/shared'
import { noop } from '@vunk/shared/function'
import { useComputedLabelPosition } from '@vunk-form/composables'

export default defineComponent({
  name: 'VkfFieldset',
  props,
  emits,
  setup (props) {
    const backupFormContext: NormalObject = {
      addField: noop,
    } 
    const formContext = inject(formContextKey, backupFormContext) as FormContext 

    const fieldsetRef = ref<HTMLElement>()
    const rawLabelPosition = computed(() => {
      return props.labelPosition ?? formContext.labelPosition
    })
    const labelPosition = useComputedLabelPosition(fieldsetRef, rawLabelPosition)


    const labelWidth = computed(() => {
      return props.labelWidth ?? formContext.labelWidth
    })
    const labelSuffix = computed(() => {
      return props.labelSuffix ?? formContext.labelSuffix
    })

    provide(
      formContextKey,
      reactive({
        ...(
          formContext === backupFormContext 
            ? backupFormContext 
            : toRefs(formContext)
        ),
        labelWidth,
        labelPosition,
        labelSuffix,
        ...useFormLabelWidth(),
      }) as FormContext,
    )


    
    return {}
  },
})
</script>

<template>
  <fieldset ref="fieldsetRef" class="vkf-fieldset">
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
