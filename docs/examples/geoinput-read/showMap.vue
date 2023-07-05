
<script lang="ts" setup>
import { VkfGeoinputRead, __VkfGeoinputRead } from '@vunk-form/components/geoinput-read'
import { reactive } from 'vue'
import type { FeatureCollection } from 'geojson'

const data = reactive({
  geo: {'type': 'FeatureCollection','features': [{'id': '44640e76801b655897d90458b425753e','type': 'Feature','properties': {},'geometry': {'coordinates': [[[120.57290090443695,30.047045029868855],[120.55636794073604,29.985487872644853],[120.6324195737576,29.969734557495627],[120.66383220478912,30.051338289081613],[120.57290090443695,30.047045029868855]]],'type': 'Polygon'}},{'id': '0708ba6ba52e1d111f337574dc414aeb','type': 'Feature','properties': {},'geometry': {'coordinates': [[[121.47943066091011,28.947679896565433],[121.42716515640183,28.83041628427101],[121.57579518484829,28.793207507440698],[121.47943066091011,28.947679896565433]]],'type': 'Polygon'}}]} as FeatureCollection,
})
const editStyles = [
  { 
    'id': 'gl-draw-polygon-fill-inactive',
    'type': 'fill', 
    'filter': [ 'all', [ '==', 'active', 'false' ],
      [ '==', '$type', 'Polygon' ], 
      [ '!=', 'mode', 'static' ] ], 
    'paint': { 
      'fill-color': 'red',
      'fill-outline-color': 'red',
      'fill-opacity': 1, 
    } }, { 'id': 'gl-draw-polygon-fill-active', 'type': 'fill', 'filter': [ 'all', [ '==', 'active', 'true' ], [ '==', '$type', 'Polygon' ] ], 'paint': { 'fill-color': '#fbb03b', 'fill-outline-color': '#fbb03b', 'fill-opacity': 0.1 } }, { 'id': 'gl-draw-polygon-midpoint', 'type': 'circle', 'filter': [ 'all', [ '==', '$type', 'Point' ], [ '==', 'meta', 'midpoint' ] ], 'paint': { 'circle-radius': 3, 'circle-color': '#fbb03b' } }, 
  { 'id': 'gl-draw-polygon-stroke-inactive',
    'type': 'line', 
    'filter': [ 'all', [ '==', 'active', 'false' ], 
      [ '==', '$type', 'Polygon' ],
      [ '!=', 'mode', 'static' ] ], 
    'layout': { 'line-cap': 'round', 'line-join': 'round' }, 
    'paint': { 'line-color': 'green', 'line-width': 5 } }, { 'id': 'gl-draw-polygon-stroke-active', 'type': 'line', 'filter': [ 'all', [ '==', 'active', 'true' ], [ '==', '$type', 'Polygon' ] ], 'layout': { 'line-cap': 'round', 'line-join': 'round' }, 'paint': { 'line-color': '#fbb03b', 'line-dasharray': [ 0.2, 2 ], 'line-width': 2 } }, { 'id': 'gl-draw-line-inactive', 'type': 'line', 'filter': [ 'all', [ '==', 'active', 'false' ], [ '==', '$type', 'LineString' ], [ '!=', 'mode', 'static' ] ], 'layout': { 'line-cap': 'round', 'line-join': 'round' }, 'paint': { 'line-color': '#3bb2d0', 'line-width': 2 } }, { 'id': 'gl-draw-line-active', 'type': 'line', 'filter': [ 'all', [ '==', '$type', 'LineString' ], [ '==', 'active', 'true' ] ], 'layout': { 'line-cap': 'round', 'line-join': 'round' }, 'paint': { 'line-color': '#fbb03b', 'line-dasharray': [ 0.2, 2 ], 'line-width': 2 } }, { 'id': 'gl-draw-polygon-and-line-vertex-stroke-inactive', 'type': 'circle', 'filter': [ 'all', [ '==', 'meta', 'vertex' ], [ '==', '$type', 'Point' ], [ '!=', 'mode', 'static' ] ], 'paint': { 'circle-radius': 5, 'circle-color': '#fff' } }, { 'id': 'gl-draw-polygon-and-line-vertex-inactive', 'type': 'circle', 'filter': [ 'all', [ '==', 'meta', 'vertex' ], [ '==', '$type', 'Point' ], [ '!=', 'mode', 'static' ] ], 'paint': { 'circle-radius': 3, 'circle-color': '#fbb03b' } }, { 'id': 'gl-draw-point-point-stroke-inactive', 'type': 'circle', 'filter': [ 'all', [ '==', 'active', 'false' ], [ '==', '$type', 'Point' ], [ '==', 'meta', 'feature' ], [ '!=', 'mode', 'static' ] ], 'paint': { 'circle-radius': 5, 'circle-opacity': 1, 'circle-color': '#fff' } }, { 'id': 'gl-draw-point-inactive', 'type': 'circle', 'filter': [ 'all', [ '==', 'active', 'false' ], [ '==', '$type', 'Point' ], [ '==', 'meta', 'feature' ], [ '!=', 'mode', 'static' ] ], 'paint': { 'circle-radius': 3, 'circle-color': '#3bb2d0' } }, { 'id': 'gl-draw-point-stroke-active', 'type': 'circle', 'filter': [ 'all', [ '==', '$type', 'Point' ], [ '==', 'active', 'true' ], [ '!=', 'meta', 'midpoint' ] ], 'paint': { 'circle-radius': 7, 'circle-color': '#fff' } }, { 'id': 'gl-draw-point-active', 'type': 'circle', 'filter': [ 'all', [ '==', '$type', 'Point' ], [ '!=', 'meta', 'midpoint' ], [ '==', 'active', 'true' ] ], 'paint': { 'circle-radius': 5, 'circle-color': '#fbb03b' } }, { 'id': 'gl-draw-polygon-fill-static', 'type': 'fill', 'filter': [ 'all', [ '==', 'mode', 'static' ], [ '==', '$type', 'Polygon' ] ], 'paint': { 'fill-color': '#404040', 'fill-outline-color': '#404040', 'fill-opacity': 0.1 } }, { 'id': 'gl-draw-polygon-stroke-static', 'type': 'line', 'filter': [ 'all', [ '==', 'mode', 'static' ], [ '==', '$type', 'Polygon' ] ], 'layout': { 'line-cap': 'round', 'line-join': 'round' }, 'paint': { 'line-color': '#404040', 'line-width': 2 } }, { 'id': 'gl-draw-line-static', 'type': 'line', 'filter': [ 'all', [ '==', 'mode', 'static' ], [ '==', '$type', 'LineString' ] ], 'layout': { 'line-cap': 'round', 'line-join': 'round' }, 'paint': { 'line-color': '#404040', 'line-width': 2 } }, { 'id': 'gl-draw-point-static', 'type': 'circle', 'filter': [ 'all', [ '==', 'mode', 'static' ], [ '==', '$type', 'Point' ] ], 'paint': { 'circle-radius': 5, 'circle-color': '#404040' } },
] as __VkfGeoinputRead.EditStyle[]

const handleClick = () => {
  data.geo = {'type': 'FeatureCollection','features': [{'type': 'Feature','properties': {},'geometry': {'type': 'LineString','coordinates': [[-122.483696,37.833818],[-122.483482,37.833174],[-122.483396,37.8327],[-122.483568,37.832056],[-122.48404,37.831141],[-122.48404,37.830497],[-122.483482,37.82992],[-122.483568,37.829548],[-122.48507,37.829446],[-122.4861,37.828802],[-122.486958,37.82931],[-122.487001,37.830802],[-122.487516,37.831683],[-122.488031,37.832158],[-122.488889,37.832971],[-122.489876,37.832632],[-122.490434,37.832937],[-122.49125,37.832429],[-122.491636,37.832564],[-122.492237,37.833378],[-122.493782,37.833683]]}}]}
}
</script>
<template>
  <ElButton @click="handleClick">change</ElButton>

  <VkfGeoinputRead
    :showMap="true"
    :id="'layer-id-test'"
    :type="'fill'"
    
    :editStyles="editStyles"
    :modelValue="data.geo"
  ></VkfGeoinputRead>

</template>
