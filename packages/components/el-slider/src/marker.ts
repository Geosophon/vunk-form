import { computed, defineComponent, h } from 'vue'
import { useNamespace } from 'element-plus'

import type {
  CSSProperties,
  ExtractPropTypes,
  ExtractPublicPropTypes,
  PropType,
} from 'vue'

export const sliderMarkerProps = {
  mark: {
    type: [String, Object] as PropType<
      | string
      | {
          style: CSSProperties
          label: any
        }
    >,
    default: undefined,
  },
} as const
export type SliderMarkerProps = ExtractPropTypes<typeof sliderMarkerProps>
export type SliderMarkerPropsPublic = ExtractPublicPropTypes<
  typeof sliderMarkerProps
>

export default defineComponent({
  name: 'ElSliderMarker',
  props: sliderMarkerProps,
  setup(props) {
    const ns = useNamespace('slider')
    const label = computed(() => {
      return typeof props.mark === 'string' ? props.mark : props.mark!.label
    })
    const style = computed(() =>
      typeof props.mark === 'string' ? undefined : props.mark!.style
    )

    return () =>
      h(
        'div',
        {
          class: ns.e('marks-text'),
          style: style.value,
        },
        label.value
      )
  },
})
