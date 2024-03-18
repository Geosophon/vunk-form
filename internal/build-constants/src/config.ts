import { LIB_ALIAS, LIB_NAME } from './name'

const arcgisExternalRule = /^@arcgis\/core/

export const libExternal = [
  'vue',
  /^@vunk\/core/,
  'element-plus',
  /^@vumap\/core/,
  'mapbox-gl',
  /^vditor/,
  /^@vumap\/mapbox/,
  arcgisExternalRule,
  /^vant/,
  /^@varlet\/ui/,

  /^@vuesri\/core/,
  /^@skzz\/platform/,
  new RegExp(`^${LIB_NAME}`),
  new RegExp(`^${LIB_ALIAS}`),
]
export const hasArcgisExternalRule = libExternal.includes(arcgisExternalRule)


export const filePathIgnore = [
  'gulpfile.ts',
  'package.json',
  'node_modules',
  '**/README.md',
  '**/__tests__/**.ts',
]

