<script lang="ts" setup>
import { ElCollapseItem, useIdInjection, useNamespace } from 'element-plus'
import { props as dprops } from './ctx'
import { createCollapseItemBindProps } from '@vunk-form/shared/element-plus'
import { initCollapseItemContext } from './use'
import { computed } from 'vue'


defineOptions({
  name: 'VkfCollapseItem',
})
const props = defineProps(dprops)
const bindProps = createCollapseItemBindProps(props)

const { namespace } = useNamespace('collapse')

const idInjection = useIdInjection()
// evaluate the auto-id once at setup so the registered name stays stable
// (a reactive computed would re-increment and desync register/setError)
const autoId = `${namespace.value}-id-${idInjection.prefix}-${idInjection.current++}`
const name = computed(() => props.name ?? autoId)

initCollapseItemContext({ name })


</script>
<template>
  <ElCollapseItem
    v-bind="bindProps"
    :name="name"
    :title="title"
  >
    <template
      v-if="$slots.title"
      #title="titleSlotProps"
    >
      <slot
        name="title"
        v-bind="titleSlotProps"
      />
    </template>
    <template
      v-if="$slots.icon"
      #icon="iconSlotProps"
    >
      <slot
        name="icon"
        v-bind="iconSlotProps"
      />
    </template>
    <slot />
  </ElCollapseItem>
</template>
