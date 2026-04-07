<script lang="ts">
import { props, emits } from './ctx'
import { defineComponent, ref, watch, computed, h, useSlots } from 'vue'
import { VkfUpload } from '@vunk-form/components/upload'
import { UploadFile, genFileId, UploadRawFile } from 'element-plus'

export default defineComponent({
  name: 'VkfInputFile',
  components: {
    VkfUpload,
  },
  props,
  emits,
  setup (props, { emit }) {
    const fileList = ref<UploadFile[]>([])
    const slots = useSlots()

    // File 转 UploadFile
    const fileToUploadFile = (file: File): UploadFile => {
      const uid = genFileId()
      const rawFile = file as UploadRawFile
      rawFile.uid = uid
      
      return {
        name: file.name,
        size: file.size,
        uid,
        status: 'success',
        raw: rawFile,
        url: URL.createObjectURL(file),
      }
    }

    // 初始化 fileList
    const initFileList = () => {
      if (!props.modelValue) {
        fileList.value = []
        return
      }

      const files = Array.isArray(props.modelValue) 
        ? props.modelValue 
        : [props.modelValue]
      
      fileList.value = files.filter(Boolean).map(fileToUploadFile)
    }

    // 监听外部 modelValue 变化
    watch(() => props.modelValue, initFileList, { immediate: true })

    // 监听内部 fileList 变化，同步到外部
    const handleFileListChange = (newFileList: UploadFile[]) => {
      fileList.value = newFileList
      
      const files = newFileList
        .map(item => item.raw as File | undefined)
        .filter((raw): raw is File => raw !== undefined)

      if (props.multiple) {
        emit('update:modelValue', files)
      } else {
        emit('update:modelValue', files[0] || undefined)
      }
    }

    // 计算传递给 VkfUpload 的 props
    const uploadProps = computed(() => ({
      fileList: fileList.value,
      multiple: props.multiple,
      accept: props.accept,
      disabled: props.disabled,
      limit: props.limit,
      listType: props.listType,
      tip: props.tip,
      showFileList: props.showFileList,
      drag: props.drag,
      autoUpload: false,
      action: '#', // 占位符，不会实际触发
    }))

    return () => h(
      VkfUpload,
      {
        ...uploadProps.value,
        'onUpdate:file-list': handleFileListChange,
      },
      {
        ...slots,
        ...props.slots,
      },
    )
  },
})
</script>
