<script lang="tsx">
import { props, emits } from './ctx'
import { EDIT_TYPE_REFLECT } from './const'
import { EditTypeMedia } from './types'
import AppendVue from './append.vue'
import ViewerVue from './viewer.vue'
import { defineComponent, ref, Ref, shallowRef, computed, nextTick } from 'vue'
import { ElMessage, UploadFile } from 'element-plus'
import { VkfInput, _VkfInputCtx } from '@vunk-form/components/input'
import { toGeojson } from '@vunk/skzz/shared/utils-file'
import { VaSketch, __VaSketch, VaGraphicsLayer, __VaGraphicsLayer } from '@vuesri/core'
import { arcgisToGeoJSON, geojsonToArcGIS } from '@terraformer/arcgis'
import { VkAsyncTeleport } from '@vunk/core'
import { DocumentChecked } from '@element-plus/icons-vue'
import { onMounted, watch } from 'vue'
import Graphic from '@arcgis/core/Graphic'
import { useComputedReadonly } from '@vunk-form/composables'
import { Deferred } from '@vunk/core/shared/utils-promise'

export default defineComponent({
  name: 'VkfEsriInputGeojson',
  components: {
    VkfInput,
    VaSketch,
    ViewerVue,
    VkAsyncTeleport,
    DocumentChecked,
    VaGraphicsLayer,
  },
  emits,
  props,
  setup (props, { emit }) {
    const inputBindProps = _VkfInputCtx.createBindProps(props, [
      'inputSlots',
      'readonly',
      'modelValue',
    ])
    const inputOnEmits = _VkfInputCtx.createOnEmits(emit, ['update:modelValue'])
    const readonly = useComputedReadonly(props)

    const sketchRef = shallowRef() as Ref<__esri.Sketch>
    const shetchPanel = computed(() => {
      const container = sketchRef.value?.container as HTMLDivElement
      return container?.querySelector('.esri-sketch__panel') 
    })
    const viewDef = new Deferred<__esri.MapView>()
    const sketchLoad:__VaSketch.OnLoad = async (e) => {
      await e.sketch.when()
      sketchRef.value = e.sketch
      viewDef.resolve(sketchRef.value.view as __esri.MapView)
    }
    const layerLoad: __VaGraphicsLayer.OnLoad = async ({
      view,
    }) => {
      viewDef.resolve(view as __esri.MapView)
    }


    const availableCreatureTools = computed(() => {
      if (Array.isArray(props.editTypes)) {
        return props.editTypes.reduce((pre, cur) => {
          return pre.concat(
            EDIT_TYPE_REFLECT[cur].availableCreatureTools,
          )
        }, [] as EditTypeMedia['availableCreatureTools'])
      } else {
        return EDIT_TYPE_REFLECT[props.editTypes].availableCreatureTools
      }
    })

    const sketchValueUpdating = ref(false)
    const sketchValue = shallowRef([]) as Ref<__esri.Graphic[]>
    /**
     * 初始化
     */
    watch(() => props.modelValue, (v, ov) => {
      if (sketchValueUpdating.value) return
      uSketchValue()
      console.log('watch', v, ov)
      if (!ov?.features.length) {
        fly()
      }
    }, { immediate: true })

    const handleUpdateSketchValue = (e: __esri.Graphic[]) => {
      sketchValue.value = e
      if (props.skipSave) {
        u()
      }
    }

    /* dialog map */
    const normalMapRef = shallowRef() as Ref<HTMLDivElement>
    const dialogMapRef = shallowRef() as Ref<HTMLDivElement>
    const mapTo = shallowRef() as Ref<HTMLDivElement>
    onMounted(() => {
      mapTo.value = normalMapRef.value
    })
    const dialogShow = ref(false)
    const dialogOnOpen = async () => {
      //打开弹窗 将地图挂载到弹窗中
      mapTo.value = dialogMapRef.value
    }
    const dialogOnClose = async () => {
      //关闭弹窗 将地图挂载到正常位置
      mapTo.value = normalMapRef.value
    }
    /* dialog map end */

    const doSave = () => {
      u()
      ElMessage({
        message: '保存成功',
        type: 'success',
      })
      dialogShow.value = false
    }


    const append = () => <AppendVue
      dialog={ props.dialogEdit }
      upload={ !readonly.value }

      disabled={ props.disabled }
      onUpload={ onUpload }
      onEdit={ onEdit }
      onFly={ fly }
    ></AppendVue>

    async function onUpload (e: UploadFile) { // 上传
      if (!e.raw) return
      toGeojson(e.raw).then(res => {
        emit('update:modelValue', res)
      }).then(() => {
        ElMessage.success('上传成功')
      })
        .then(fly)
     
    }
    function onEdit () {  // 编辑
      dialogShow.value = true
    }

    function u () {
      sketchValueUpdating.value = true
      const features = sketchValue.value.map(item => {
        return arcgisToGeoJSON(item)
      })

      emit('update:modelValue', {
        type: 'FeatureCollection',
        features,
      })
      
      nextTick(() => {
        sketchValueUpdating.value = false
      })
    }

    function uSketchValue () {

      const esriData = geojsonToArcGIS(props.modelValue)
      const graphics = esriData.map(item => {
        const g = item.geometry
        if (g.rings) {
          g.type = 'polygon'
          item.symbol = props.viewModelActiveFillSymbol
        } else if (g.paths) {
          g.type = 'polyline'
          item.symbol = props.viewModelActiveLineSymbol
        } else if (g.x) {
          g.type = 'point'
          item.symbol = props.viewModelActivePointSymbol
        }
        return new Graphic(item)
      })
      sketchValue.value = graphics
    }

    watch(() => props.flying, (v) => {
      v && fly()
    })
    async function fly () {
      const view = await viewDef.promise
      console.log('fly', view)
      if (!view) return
      emit('update:flying', true)
      await view.when()
      view.goTo(sketchValue.value).finally(() => {
        emit('update:flying', false)
      })
    }


    return {
      inputBindProps,
      inputOnEmits,
      append,
      availableCreatureTools,
      sketchValue,
      handleUpdateSketchValue,
      sketchRef,
      sketchLoad,
      shetchPanel,

      dialogShow,
      normalMapRef,
      dialogMapRef,
      dialogOnOpen,
      dialogOnClose,
      mapTo,
      doSave,
      readonly,
      layerLoad,
    }
  },
})
</script>
<template>
   <div class="vkf-form-item">
    <VkfInput
      :readonly="true"
      :modelValue="JSON.stringify(modelValue)"
      v-bind="inputBindProps"
      v-on="inputOnEmits"
      :inputSlots="{
        append
      }"
    ></VkfInput>

    <VkAsyncTeleport :to="mapTo">
      <ViewerVue :view="view">
        <VaGraphicsLayer 
          v-if="readonly"
          :graphics="sketchValue"
          @load="layerLoad"
        >
        </VaGraphicsLayer>

        <VaSketch
          v-else
          :viewModelActiveFillSymbol="viewModelActiveFillSymbol"
          :viewModelActiveLineSymbol="viewModelActiveLineSymbol"
          :viewModelActivePointSymbol="viewModelActivePointSymbol"
        
          :multiple="multiple"
          :availableCreatureTools="availableCreatureTools"
          :modelValue="sketchValue"
          @update:modelValue="handleUpdateSketchValue"
          @load="sketchLoad"
          
        >

          <VkAsyncTeleport
            v-if="!skipSave && shetchPanel"
            :to="shetchPanel"
          >  
            <ElIcon
              class="esri-sketch-ui-save esri-widget--button"
              @click="doSave"
            >
              <DocumentChecked></DocumentChecked>
            </ElIcon>
          </VkAsyncTeleport>

        </VaSketch>


      </ViewerVue>
    </VkAsyncTeleport>

    <div 
      v-show="showMap"
      class="vkf-esri-input-geojson__map"
      ref="normalMapRef"
    ></div>

    <ElDialog 
      v-model="dialogShow"
      :title="dialogEditTitle"
      :fullscreen="dialogEditFullscreen"
      modalClass="vkf-esri-input-geojson-dialog"
      :appendToBody="true"
      @open="dialogOnOpen"
      @close="dialogOnClose"
      :closeOnClickModal="false"
      :draggable="true"
    >
      <div 
        ref="dialogMapRef"
        class="vkf-esri-input-geojson-dialog__map"
      >
      </div>
    </ElDialog>

   </div>
</template>
<style>
.vkf-esri-input-geojson__map{
  height: 350px;
}

.vkf-esri-input-geojson-dialog .el-dialog.is-fullscreen{
  height: 100%;
}
.vkf-esri-input-geojson-dialog .el-dialog{
  display: flex;
  flex-direction: column;
  min-height: 50%;
}
.vkf-esri-input-geojson-dialog .el-dialog__body{
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
  padding: 0;
}
.vkf-esri-input-geojson-dialog__map{
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.vkf-esri-input-geojson-dialog__map > .va-map-view{
  flex: 1;
}

</style>