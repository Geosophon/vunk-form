/**
 * 文件 → GeoJSON。
 *
 * 原先来自 `@vunk/skzz/shared/utils-file`，现由 @vunk-form 自持：
 * `.geojson` / `.json` 直接解析，`.shp` 交给公开的 `shapefile` 解析（按需动态加载）。
 */
import type { Feature, FeatureCollection } from 'geojson'

interface ShpReader {
  read: () => Promise<{ done: boolean, value?: Feature }>
  cancel?: () => void
}

interface ShapefileModule {
  open: (source: ArrayBuffer | Uint8Array) => Promise<ShpReader>
}

export async function toGeojson (file: File): Promise<FeatureCollection> {
  const suffix = file.name.split('.').pop()?.toLowerCase()

  if (suffix === 'geojson' || suffix === 'json') {
    return JSON.parse(await file.text())
  }

  if (suffix === 'shp') {
    return shpToGeojson(file)
  }

  throw new Error(`Can't resolve the .${suffix} file`)
}

async function shpToGeojson (file: File): Promise<FeatureCollection> {
  const { open } = await import('shapefile') as unknown as ShapefileModule
  const source = await open(await file.arrayBuffer())
  const features: Feature[] = []

  let result = await source.read()
  while (!result.done) {
    if (result.value) features.push(result.value)
    result = await source.read()
  }
  if (result.value) features.push(result.value)

  return {
    type: 'FeatureCollection',
    features,
  }
}
