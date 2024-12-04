<script lang="js" setup>
import Form from './form.vue'

const data = {
  name: 'cx',
}
const formItems = [
  {
    templateType: 'VkfInput',
    prop: 'name',
  },
  {
    templateType: 'test',
  },
]

</script>
<template>
  <Form
    :data="data"
    :form-items="formItems"
  ></Form>
</template>
