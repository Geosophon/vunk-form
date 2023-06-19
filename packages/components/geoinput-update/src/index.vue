<script lang="tsx">
import { props, emits } from './ctx'
import { computed, defineComponent, nextTick, onMounted, Ref, ref, shallowRef } from 'vue'
import { VkfInput, _VkfInputCtx } from '@vunk-form/components/input'
import AppendVue from './append.vue'
import { ElDialog, UploadFile, ElIcon, ElMessage } from 'element-plus'
import { VmMap } from '@vumap/core'
import { VmTdtLayers } from '@vumap/core/components/tdt-layers'
import { VmControlDraw } from '@vumap/core/components/control-draw'
import { Deferred } from '@vunk/core/shared/utils-promise'
import type { Map as MgMap, MapboxOptions } from 'mapbox-gl'
import { toGeojson } from '@vunk/skzz/shared/utils-file'
import { VkAsyncTeleport } from '@vunk/core'
import { VmControlDrawUi } from '@vumap/core/components/control-draw-ui'
import { Checked } from '@element-plus/icons-vue'

export default defineComponent({
  name: 'VkfGeoinputUpdate',
  components: {
    VkfInput,
    ElDialog,
    VmMap,
    VmTdtLayers,
    VmControlDraw,
    VkAsyncTeleport,
    VmControlDrawUi,
    ElIcon,
    Checked,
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

    /* map 相关 */
    const mapOptions = computed<Partial<MapboxOptions>>(() => {
      return {
        center: props.mapCenter,
      }
    })
    const geoInputMapDialogNode = shallowRef() as Ref<HTMLDivElement>
    const geoInputMapXNode = shallowRef() as Ref<HTMLDivElement>
    const editPlayground = ref(geoInputMapXNode.value as HTMLDivElement)
    onMounted(() => {
      editPlayground.value = geoInputMapXNode.value
    })
    const mapTo = computed(() => {
      return editPlayground.value === geoInputMapDialogNode.value 
        ? geoInputMapDialogNode.value // 在 dialog 中优先
      
        : (props.mapTo ?? editPlayground.value)
    })
    const mapControls = computed(() => {
      return props.readonly ? [] 
        : typeof props.editTypes === 'string'
          ? [props.editTypes, ...props.editControls]
          : [...props.editTypes, ...props.editControls]
  
    })
    /* map 相关 ed */

    /* 保存时数据交互 */
    const currentDrawCacheValue = ref(props.modelValue)
    const currentDrawValue = computed(() => {
      return props.spikSave ? props.modelValue : currentDrawCacheValue.value
    })
    const setCurrentDrawValue = (value: any) => {
      if (props.spikSave) {
        emit('update:modelValue', value)
      } else {
        currentDrawCacheValue.value = value
      }
    }
    const doSave = () => {
      emit('update:modelValue', currentDrawCacheValue.value)
      ElMessage({
        message: '保存成功',
        type: 'success',
      })
      dialogShow.value = false
    }
    /* 保存时数据交互 /> */

    /* 弹窗展示 */
    const dialogShow = ref(false)
    const mapDef = new Deferred<MgMap>()
    const dialogOnOpen = async () => {
      await nextTick()
      editPlayground.value = geoInputMapDialogNode.value
      await nextTick()
      const map = await mapDef.promise
      currentDrawCacheValue.value = props.modelValue
      map.resize()
    }
    const dialogOnClose = async () => {
      editPlayground.value = geoInputMapXNode.value
      const map = await mapDef.promise
      map.resize()
    }
    /* 弹窗展示 end */

    /* 触发按钮 */
    const append = () => <AppendVue
      dialog={ props.dialogEdit }
      disabled={ props.disabled }
      onUpload={ onUpload }
      onEdit={ onEdit }
    ></AppendVue>

    async function onUpload (e: UploadFile) { // 上传
      if (!e.raw) return
      toGeojson(e.raw).then(res => {
        emit('update:modelValue', res)
      })
     
    }
    
    function onEdit () {  // 编辑
      dialogShow.value = true
    }
    /* 触发按钮 end */

  

    return {
      inputBindProps,
      inputOnEmits,
      append,
      dialogShow,
      mapDef,
      dialogOnOpen,
      dialogOnClose,
      mapOptions,
      geoInputMapDialogNode,
      geoInputMapXNode,
      mapTo,
      mapControls,
      doSave,
      currentDrawValue,
      setCurrentDrawValue,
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
    :inputSlots="readonly ? {} : {
      append
    }"
  ></VkfInput>

    <VkAsyncTeleport :to="mapTo">
      <VmMap 
        :defaultOptions="mapOptions"
        class="vk-geoinput-edit-map"
        @load="mapDef.resolve($event.map)"
      >
        <VmTdtLayers></VmTdtLayers>



        <VmControlDraw
          :styles="editStyles"
          :modelValue="currentDrawValue"
          @update:modelValue="setCurrentDrawValue"
          @update="$emit('editUpdate', $event)"
          :controls="mapControls"
          :multiple="multiple"
        >
          <VmControlDrawUi v-if="!spikSave" @click.prevent="doSave">
            <ElIcon>
              <Checked></Checked>
            </ElIcon>
          </VmControlDrawUi>
        </VmControlDraw>

        <slot name="map"></slot>

        <component 
          v-if="slots.map" 
          :is="typeof slots.map === 'function' ? slots.map() : slots.map">
        </component>
      </VmMap>
    </VkAsyncTeleport>

    <ElDialog 
      v-model="dialogShow"
      :title="dialogEditTitle"
      :fullscreen="dialogEditFullscreen"
      modalClass="vk-geoinput-edit-dialog-x"
      :appendToBody="true"
      @open="dialogOnOpen"
      @close="dialogOnClose"
      :closeOnClickModal="false"
      :draggable="true"
    >

      <div class="geoinput-map-dialog" ref="geoInputMapDialogNode">
    
      </div>
    </ElDialog>
    
    <div class="geoinput-map-x" ref="geoInputMapXNode" v-show="showMap">
    </div>
  </div>
</template>
<style>
.geoinput-map-x{
  margin-bottom: 18px;
  height: 300px;
}
.geoinput-map-dialog{
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.vk-geoinput-edit-map{
  height: 100%;
}
/* #vkGeoInputMap .vk-geoinput-edit-map{
  height: 100%;
} */
.vk-geoinput-edit-dialog-x .el-dialog.is-fullscreen{
  height: 100%;
}
.vk-geoinput-edit-dialog-x .el-dialog{
  display: flex;
  flex-direction: column;
  min-height: 50%;
}
.vk-geoinput-edit-dialog-x .el-dialog__body{
  display: flex;
  flex-direction: column;
  flex: 1;
  overflow: hidden;
  padding: 0;
}
.vk-geoinput-edit-map{
  flex: 1;
}
</style>