import { __VaSketch } from '@vuesri/core'
import { Media } from '@vunk/core'
import { EDIT_TYPE } from './const'

export interface EditTypeMedia extends Media {
  value: EDIT_TYPE
  availableCreatureTools: __VaSketch.AvailableCreatureTool[]
}
