//  定义 @terraformer/arcgis 这个包的类型
declare module '@terraformer/arcgis' {
  export function geojsonToArcGIS (geojson: any): any;
  export function arcgisToGeoJSON (arcgis: any): any;
}