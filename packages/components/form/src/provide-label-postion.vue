<script lang="ts" setup>
import { NormalObject } from '@vunk/shared'
import { noop } from '@vunk/shared/function'
import { FormContext, formContextKey } from 'element-plus'
import { computed, inject, provide, reactive, toRefs } from 'vue'

const props = defineProps({
  labelPosition: null,
})
const backupFormContext: NormalObject = {
  addField: noop,
} 
const formContext = inject(formContextKey, backupFormContext) as FormContext 

const rawLabelPosition = computed(() => {
  return props.labelPosition ?? formContext.labelPosition
})

// fix:  Invalid prop: validation failed for prop "labelPosition". Expected one of ["left", "right", "top"], got value "end"
provide(
  formContextKey,
  reactive({
    ...(
      formContext === backupFormContext 
        ? backupFormContext 
        : toRefs(formContext)
    ),
    labelPosition: rawLabelPosition,
  }) as FormContext,
)
</script>
<template>
  <slot></slot>
</template>
