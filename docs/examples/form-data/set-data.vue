<script lang="ts" setup>
import { NormalObject, setData } from '@vunk/core'
import { ElButton } from 'element-plus'
import { ref } from 'vue'
const data = ref<NormalObject>({
  a: '',
  arr: [],
})


</script>
<template>
  <div>{{ data }}</div>

  <ElButton
    @click="setData(data, {
      k: 'a',
      v: 'a',
    })"
  >
    set data.a = 'a'
  </ElButton>

  <ElButton
    @click="setData(data, {
      k: ['arr', data.arr?.length ?? 0],
      v: 'a',
    })"
  >
    data.arr.push('a')
  </ElButton>

  <ElButton
    @click="setData(data, {
      k: ['arr'],
      v: [],
    })"
  >
    data.arr = []
  </ElButton>

  <ElButton
    @click="setData(data, {
      k: ['arr', 0],
      v: 'aaaa',
    })"
  >
    data.arr[0] = 'aaaa'
  </ElButton>

  <ElButton
    @click="setData(data, {
      k: ['arr', 1],
      v: 'bbbb',
      insert: true,
    })"
  >
    data.arr.splice(1, 0, 'aaaa')
  </ElButton>
</template>
