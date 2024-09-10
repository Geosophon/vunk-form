<script lang="ts" setup>
import { VkfEsriInputGeojson, EDIT_TYPE_OPTIONS } from '@vunk-form/components/esri-input-geojson'
import { Ref, ref, reactive } from 'vue'
import { FeatureCollection } from 'geojson'
import { VkfForm, __VkfForm } from '@vunk-form/components/form'
import { NormalObject, setData } from '@vunk/core'

const geojson = ref() as Ref<FeatureCollection>
window.setTimeout(() => {
  // geojson.value = {'type': 'FeatureCollection','features': [{'type': 'Feature','geometry': {'type': 'MultiPolygon','coordinates': [[[[115.3260759161922,26.67786569152754],[115.3260759161922,24.724488442209605],[116.8404919858881,24.724488442209605],[116.8404919858881,26.67786569152754],[115.3260759161922,26.67786569152754]]]]}}]} as any
}, 1000)
const formData = reactive<NormalObject>({
  showMap: true,
  readonly: true,
})
const formItems: __VkfForm.FormItem[] = [
  {
    templateType: 'VkfSwitch',
    prop: 'skipSave',
    label: '跳过保存',
  },
  {
    templateType: 'VkfRadio',
    prop: 'editTypes',
    label: '编辑类型',
    options: EDIT_TYPE_OPTIONS,
  },
  {
    templateType: 'VkfSwitch',
    prop: 'dialogEditFullscreen',
    label: '编辑对话框全屏',
    defaultModelValue: true,
  },

  {
    templateType: 'VkfSwitch',
    prop: 'showMap',
    label: '显示地图',

  },

  {
    templateType: 'VkfSwitch',
    prop: 'multiple',
    label: '绘制多个',
    defaultModelValue: true,
  },

  {
    templateType: 'VkfSwitch',
    prop: 'readonly',
    label: '只读',
  },
]
const flying = ref(true)

const viewComponentAttrs = {
  defaultOptions: {
    center: [116.8404919858881, 25.70117706686857],
    zoom: 8,
  },
}


</script>
<template>
  <ElButton @click="flying = true">
    flying {{ flying }}
  </ElButton>
  <VkfForm
    :form-items="formItems"
    :data="formData"
    @set-data="setData(formData, $event)"
  >
  </VkfForm>

  <VkfEsriInputGeojson
    v-model="geojson"
    :view-component-attrs="viewComponentAttrs"
    v-bind="formData"
  >
  </VkfEsriInputGeojson>
</template>