<script lang="ts" setup>
import { VkfCascader } from '@vunk-form/components/cascader'
import { ref } from 'vue'
const options = [
  { label: '1l', value: '1' },
]
const value = ref([])
const url = ref('')

</script>
<template>
  <ElButton @click="url = '/data/cascaderUrlOptions.json'"> setUrl </ElButton>
  <ElButton @click="url = ''"> unsetUrl </ElButton>
  <p> value:{{ value }} </p> 
  <p> url: {{ url }} </p>

  <VkfCascader
    v-model="value"
    :label="'Cascader'"
    :options="options"
    :optionsUrl="url"
  ></VkfCascader>
</template>