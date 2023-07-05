import { CascaderOption } from 'element-plus'
import { computed, ref, watch } from 'vue'

export const useOptions = (
  props: {
    options?: CascaderOption[],
    optionsUrl?: string
  }, 
  emit: (event: 'update:modelValue', val: any) => void,
) => {
  
  const optionsFromUrl = ref<CascaderOption[]>([])
  const rUrlOptions = (url: string) => {
    if (url) {
      fetch(url)
        .then(res => res.json())
        .then(data => {
          optionsFromUrl.value = data
        })
    } else {
      optionsFromUrl.value = []
    }
  }
  if (props.optionsUrl) {
    rUrlOptions(props.optionsUrl)
  }
  watch(() => props.optionsUrl, (url) => {
    emit('update:modelValue', undefined as any)
    if (url) rUrlOptions(url)

  })
  
  const options = computed(() => optionsFromUrl.value.length 
    ? optionsFromUrl.value 
    : props.options,
  )

  return options
}
