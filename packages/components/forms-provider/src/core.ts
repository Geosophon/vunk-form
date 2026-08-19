import { 
  createSegmentRenderer, 
  __VkSegmentRenderer, 
} from '@vunk/core/components/segment-renderer'


const {
  SegmentRenderer,
  Segment,
  SegmentView,
  useSegmentRendererContext,
} = createSegmentRenderer('@vunk/form:provider')


export {
  SegmentRenderer,
  Segment,
  SegmentView,
  useSegmentRendererContext,
  type __VkSegmentRenderer,
}