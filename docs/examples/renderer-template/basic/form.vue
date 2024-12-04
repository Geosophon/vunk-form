<script lang="ts" setup>
import { VkfForm, VkfFormItemRendererTemplate } from '@vunk/form'

</script>
<template>
  <VkfForm>
    <template #rendererTemplate>
      <VkfFormItemRendererTemplate type="test">
        <div font-bold>
          templateType test
        </div>
      </VkfFormItemRendererTemplate>
    </template>
  </VkfForm>
</template>
