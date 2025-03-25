<script lang="ts" setup>
import { VkfInputTag } from '@vunk-form/components/input-tag'
import { ref } from 'vue'
const value = ref(['tag1', 'tag2'])
</script>
<template>
  <p> value: {{ typeof value }} | {{ value }} </p>
  <VkfInputTag
    v-model="value"
    :label="'input tag'"
  ></VkfInputTag>
</template>