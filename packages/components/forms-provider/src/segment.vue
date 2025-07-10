<script lang="ts" setup>
import { inject } from 'vue'
import { FormContext, formContextKey, FormValidateCallback, FormValidationResult } from 'element-plus'
import { Segment, useSegmentRendererContext } from './core'

function trySegmentRendererContext () {
  try {
    return useSegmentRendererContext()
  } catch {
    return null
  }
}

defineOptions({
  name: 'VkfFormsSegment',
  inheritAttrs: false,
})

const segmentRendererContext = trySegmentRendererContext()
const formContext = inject(formContextKey) as FormContext 


const validate = async (
  callback?: FormValidateCallback,
): FormValidationResult => formContext.validateField(
  undefined, 
  callback,
)


</script>
<template>
  <Segment
    v-if="segmentRendererContext"
    :validate="validate"
    :form="formContext"
    v-bind="$attrs"
  ></Segment>
  <slot v-else></slot>
</template>
