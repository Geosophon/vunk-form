import { _VkfGeoinputReadCtx } from '@vunk-form/components/geoinput-read'
import { _VkfGeoinputUpdateCtx } from '@vunk-form/components/geoinput-update'

export const props = {
  ..._VkfGeoinputReadCtx.props,
  ..._VkfGeoinputUpdateCtx.props,
  readonly: {
    type: Boolean,
    default: undefined,
  },
  showMap: {
    type: Boolean,
    default: true,
  },
  /**
   * @description geoinput-read GeojsonLayer 的 type
   */
  type: {
    type: String,
    default: '',
  },
}

export const emits = {
  ..._VkfGeoinputReadCtx.emits,
  ..._VkfGeoinputUpdateCtx.emits,
}