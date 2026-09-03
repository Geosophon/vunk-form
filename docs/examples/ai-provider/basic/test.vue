<script lang="ts" setup>
import { ref } from 'vue'
import { useAi } from '@vunk-form/components/ai-provider'
import { ElButton, ElText } from 'element-plus'

const ai = useAi()

const result = ref('')

async function handleGenerate () {
  if (!ai) return

  const patch = await ai.generate({
    prop: 'companyName',
    label: '企业名称',
    client: ai,
  })

  result.value = JSON.stringify(patch)
}

</script>

<template>
  <div>
    <ElText>
      AI client：{{ ai ? '已注入' : '未注入' }}
    </ElText>

    <ElButton
      :disabled="!ai"
      @click="handleGenerate"
    >
      触发 generate
    </ElButton>

    <ElText v-if="result">
      返回：{{ result }}
    </ElText>
  </div>
</template>