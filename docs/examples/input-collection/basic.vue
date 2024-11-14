<script lang="ts" setup>
import { VkfInputCollection, __VkfInputCollection } from '@vunk-form/components/input-collection'
import { ref } from 'vue'

const currentData = ref([])
const columns: __VkfInputCollection.Column[] = [
  {
    prop: 'name',
    label: 'Name',
    templateType: 'VkfInput',
  },
  {
    prop: 'age',
    label: 'Age',
    templateType: 'VkfInputNumber',
  },
]

</script>
<template>
  {{ currentData }}
  <VkfInputCollection
    v-model="currentData"
    :label="'Input Collection'"
    :columns="columns"
  ></VkfInputCollection>
</template>