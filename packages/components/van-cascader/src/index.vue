<script lang="ts" setup>
import { props as dProps, emits } from './ctx'
import { Ref, ref, watch } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { Cascader, CascaderOption, Popup } from 'vant'
import { ElSelect as _ElSelect } from 'element-plus'
import 'vant/es/cascader/style'
import 'vant/es/popup/style'
import { _VkfCascaderUse } from '@vunk-form/components/cascader'
import { useComputedReadonly } from '@vunk-form/composables'

const ElSelect = _ElSelect as never

defineOptions({
  name: 'VkfVanCascader',
})

const props = defineProps(dProps)
const emit = defineEmits(emits)


const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
const popupShow = ref(false)
const fieldValue = ref('')
const cascaderValue = ref('')
const options = _VkfCascaderUse.useOptions(props, emit) as Ref<CascaderOption[]>
const readonly = useComputedReadonly(props)

watch(() => props.modelValue, (val) => {
  if (Array.isArray(val) && val.length) {
    fieldValue.value = val.join('/')
    const last = val.at(-1)
    if (typeof last === 'string' || typeof last === 'number') {
      cascaderValue.value = last + ''
    }
  }
}, {
  deep: true,
})


const handleFinish = ({ selectedOptions }) => {
  popupShow.value = false
  emit('update:modelValue', selectedOptions.map((item) => item.value))
}

const preInput = () => {
  if (readonly.value) return
  popupShow.value = true
}



</script>
<template>
  <VkfFormItem 
    class="vkf-van-cascader"
    v-bind="formItemBindProps"
  >
    <ElSelect
      :popper-class="'vkf-van-cascader-input'"
      :model-value="fieldValue"
      @click="preInput"
    ></ElSelect>


    <Popup v-model:show="popupShow" round position="bottom">
      <Cascader
        v-model="cascaderValue"
        :options="options"
        :field-names="{
          text: 'label',
          value: 'value',
          children: 'children'
        }"
        @close="popupShow = false"
        @finish="handleFinish"
      ></Cascader>
    </Popup>
  </VkfFormItem>
</template>

<style>
.vkf-van-cascader .el-select{
  --el-readonly-cursor: pointer;
}
.vkf-van-cascader-input{
  display: none;
}
</style>