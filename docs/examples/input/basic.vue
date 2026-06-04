<script lang="ts" setup>
import { VkfInput } from '@vunk-form/components/input'
import { VkfForm } from '@vunk/form'
import { ref } from 'vue'
const data = ref('')
</script>
<template>
  <p>value: {{ typeof data }} | {{ data }} </p>

  <VkfInput v-model="data" :label="'test'" :show-password="true">
    <template #formItem>
      <p>xxx</p>
    </template>
  </VkfInput>




  <div dir="rtl">
    <VkfForm>
      <VkfInput 
        v-model="data" 
        :label="'test111111'"
      >
      </VkfInput>
      <VkfInput 
        v-model="data"
        :label="'test'"
        :show-password="true"
      >
      </VkfInput>


      <VkfInput 
        v-model="data"
        dir="ltr"
        :label="'test'"
        :show-password="true"
      >
      </VkfInput>
    </VkfForm>
  </div>
</template>