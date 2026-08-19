<script lang="tsx">
import { props, emits } from './ctx'
import { EDIT_TYPE_REFLECT } from './const'
import { EditTypeMedia } from './types'
import AppendVue from './append.vue'
import ViewerVue from './viewer.vue'
import { defineComponent, ref, Ref, shallowRef, computed, nextTick, onMounted, watch } from 'vue'
import { ElMessage, UploadFile } from 'element-plus'
import { VkfInput, _VkfInputCtx } from '@vunk-form/components/input'
import { toGeojson } from '@vunk/skzz/shared/utils-file'
import { VaSketch, __VaSketch, VaGraphicsLayer, __VaGraphicsLayer } from '@vuesri/core'
import { arcgisToGeoJSON, geojsonToArcGIS } from '@terraformer/arcgis'
import { VkAsyncTeleport } from '@vunk/core'
import { DocumentChecked } from '@element-plus/icons-vue'
import Graphic from '@arcgis/core/Graphic'
import { useComputedReadonly } from '@vunk-form/composables'
import { useLocale } from '@vunk-form/composables/element-plus'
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
  props,
  emits,
  setup (props, { emit }) {
    const inputBindProps = _VkfInputCtx.createBindProps(props, [
      'inputSlots',
      'readonly',
      'modelValue',
    ])
    const inputOnEmits = _VkfInputCtx.createOnEmits(emit, ['update:modelValue'])
    const { tr } = useLocale()
    const getInputModelValue = (v: typeof props.modelValue) => {
      const emptyStr = tr('el.table.emptyText', '暂无数据')
      if (!v) return emptyStr
      if (!v.features.length) return emptyStr
      return JSON.stringify(v)
    }
    const readonly = useComputedReadonly(props)

    const sketchIf = ref(!props.view)
    const sketchRef = shallowRef() as Ref<__esri.Sketch>
    const shetchPanel = computed(() => {
      const container = sketchRef.value?.container as HTMLDivElement
      return container?.querySelector('.esri-sketch__panel')
    })
    const viewDef = new Deferred<__esri.MapView>()
    const layerRef = shallowRef() as Ref<__esri.GraphicsLayer>
    const sketchLoad: __VaSketch.OnLoad = async (e) => {
      await e.sketch.when()
      sketchRef.value = e.sketch
      viewDef.resolve(sketchRef.value.view as __esri.MapView)
    }
    const layerLoad: __VaGraphicsLayer.OnLoad = async ({
      view, layer,
    }) => {
      viewDef.resolve(view as __esri.MapView)
      layerRef.value = layer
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
      if (!ov?.features.length) {
        fly()
      }
    }, { immediate: true })

    const handleUpdateSketchValue = (e: __esri.Collection<__esri.Graphic> | __esri.Graphic[]) => {
      sketchValue.value = Array.isArray(e) ? e : e.toArray()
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
    const setDialogShow = (v: boolean) => {
      dialogShow.value = v
    }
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
        message: tr('vkf.esriInputGeojson.saveSuccess', '保存成功'),
        type: 'success',
      })
      dialogShow.value = false
      if (props.view) {
        sketchIf.value = false
      }
    }

    /**
     * 只读时，不需要上传
     * 只读时，不需要编辑
     */
    const append = () => <AppendVue
      dialog={!readonly.value && props.dialogEdit}
      upload={!readonly.value}

      disabled={props.disabled}
      onUpload={onUpload}
      onEdit={onEdit}
      onFly={() => {
        // 如果没有 showMap 并且 没有 props.view 外界view，
        // 则地图在弹窗里面, 打开弹窗
        if (
          !props.showMap
          && !props.view
        ) {
          dialogShow.value = true
        }
        emit('appendFly')
        fly()
      }}
    ></AppendVue>

    async function onUpload (e: UploadFile) { // 上传
      if (!e.raw) return
      toGeojson(e.raw).then(res => {
        emit('update:modelValue', res)
      }).then(() => {
        ElMessage.success(tr('vkf.esriInputGeojson.uploadSuccess', '上传成功'))
      })
        .then(fly)

    }
    function onEdit () {  // 编辑

      if (!props.view) {
        dialogShow.value = true
      } else {
        sketchIf.value = true

      }
      emit('appendEdit')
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
      setDialogShow,
      normalMapRef,
      dialogMapRef,
      dialogOnOpen,
      dialogOnClose,
      mapTo,
      doSave,
      readonly,
      layerLoad,
      sketchIf,
      fly,
      layerRef,
      getInputModelValue,
      tr,
    }
  },
})
</script>
<template>
  <div class="vkf-form-item">
    <slot 
      name="custom" 
      :model-value="modelValue" 
      :fly="fly" 
      :set-dialog-show="setDialogShow"
      :layer="layerRef"
      :show-map="showMap"
    >
      <VkfInput 
        :readonly="true" 
        :model-value="getInputModelValue(modelValue)" 
        v-bind="inputBindProps" 
        :input-slots="{
          append
        }" 
        v-on="inputOnEmits"
      ></VkfInput>
    </slot>


    <VkAsyncTeleport :to="mapTo">
      <ViewerVue 
        :view="view" 
        :view-component="viewComponent"
        :view-component-attrs="viewComponentAttrs"
      >
        <VaGraphicsLayer  
          :index="layerIndex"
          :graphics="sketchValue" 
          @load="layerLoad"
        >
          <VaSketch 
            v-if="!(readonly || !sketchIf)" 
            :view-model-active-fill-symbol="viewModelActiveFillSymbol"
            :view-model-active-line-symbol="viewModelActiveLineSymbol"
            :view-model-active-point-symbol="viewModelActivePointSymbol" 
            :multiple="multiple"
            :available-creature-tools="availableCreatureTools" 
            :model-value="sketchValue"
            :visible-elements="visibleElements" 
            @update:model-value="handleUpdateSketchValue"
            @load="sketchLoad"
          >
            <VkAsyncTeleport v-if="!skipSave && shetchPanel" :to="shetchPanel">
              <ElIcon class="esri-sketch-ui-save esri-widget--button" @click="doSave">
                <DocumentChecked></DocumentChecked>
              </ElIcon>
            </VkAsyncTeleport>
          </VaSketch>
        </VaGraphicsLayer>
      </ViewerVue>
    </VkAsyncTeleport>

    <div v-show="showMap" ref="normalMapRef" class="vkf-esri-input-geojson__map"></div>

    <ElDialog
      v-model="dialogShow" :title="dialogEditTitle || tr('vkf.esriInputGeojson.dialogEditTitle', '绘制图斑')" :fullscreen="dialogEditFullscreen"
      modal-class="vkf-esri-input-geojson-dialog" :append-to-body="true" :close-on-click-modal="false" :draggable="true"
      @open="dialogOnOpen" @close="dialogOnClose"
    >
      <div ref="dialogMapRef" class="vkf-esri-input-geojson-dialog__map">
      </div>
    </ElDialog>
  </div>
</template>
<style>
.vkf-esri-input-geojson__map {
  height: 350px;
}

.vkf-esri-input-geojson-dialog .el-dialog.is-fullscreen {
  height: 100%;
}

.vkf-esri-input-geojson-dialog .el-dialog {
  display: flex;
  flex-direction: column;
  min-height: 50%;
}

.vkf-esri-input-geojson-dialog .el-dialog__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
  padding: 0;
}

.vkf-esri-input-geojson-dialog__map {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.vkf-esri-input-geojson-dialog__map>.va-map-view {
  flex: 1;
}
</style>