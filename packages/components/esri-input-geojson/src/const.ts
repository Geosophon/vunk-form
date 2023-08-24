import { EditTypeMedia } from './types'

export enum EDIT_TYPE {
  POINT = 'point',
  POLYGON = 'polygon',
  LINE_STRING = 'line_string',
}

export const EDIT_TYPE_OPTIONS: EditTypeMedia[] = [
  {
    label: '点',
    value: EDIT_TYPE.POINT,
    availableCreatureTools: ['point'],
  },
  {
    label: '线',
    value: EDIT_TYPE.LINE_STRING,
    availableCreatureTools: ['polyline'],
  },
  {
    label: '面',
    value: EDIT_TYPE.POLYGON,
    availableCreatureTools: ['polygon', 'circle', 'rectangle'],
  },
]

export const EDIT_TYPE_REFLECT = EDIT_TYPE_OPTIONS.reduce((acc, cur) => {
  acc[cur.value] = cur
  return acc
}, {} as Record<EDIT_TYPE, EditTypeMedia>)

export const EMPTY_FEATURE_COLLECTION = {
  type: 'FeatureCollection',
  features: [],
}
