<script lang="ts" setup>
import { inject, provide } from 'vue'
import { formItemContextKey, type FormItemContext } from 'element-plus'

const props = defineProps({
  suspended: {
    type: Boolean,
    default: false,
  },
})

const formItem = inject(formItemContextKey, null)

if (formItem) {
  // 原型链保留 context 的响应式读取，只替换 validate 一处
  const guarded = Object.create(formItem) as unknown as FormItemContext

  guarded.validate = (trigger, callback) => {
    if (props.suspended) {
      callback?.(true)
      return Promise.resolve(true)
    }
    return formItem.validate(trigger, callback)
  }

  provide(formItemContextKey, guarded)
}
</script>

<template>
  <slot />
</template>
