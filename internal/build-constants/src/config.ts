import { LIB_ALIAS, LIB_NAME } from './name'


export const libExternal = [
  'vue',
  /^@vunk\/core/,
  /^@vunk\/shared/,
  /^@vunk\/plus/,
  'element-plus',
  /^@vumap\/core/,
  'mapbox-gl',
  /^vditor/,
  /^@vumap\/mapbox/,
  /^vant/,
  /^@varlet\/ui/,
  /^@arcgis\/core/,
  /^@vuesri\/core/,
  /^@skzz\/platform/,
  new RegExp(`^${LIB_NAME}`),
  new RegExp(`^${LIB_ALIAS}`),
]



export const filePathIgnore = [
  'gulpfile.ts',
  'package.json',
  'node_modules',
  '**/README.md',
  '**/__tests__/**.ts',
]

