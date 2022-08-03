import { LIB_NAME } from '@lib-env/build-constants'
import { mergeImport } from '@lib-env/shared'

/**
 * 还原别名
 * @param source 
 * @returns 
 */
export const restoreAlias = (source: string) => {
  const componentRe = new RegExp(`import(.+)from\\s['"]${LIB_NAME.replace('/', '\\/')}\\/components\\/(.+)['"]`, 'g')
  source = source
    .replace(
      componentRe, 
      function (a, p1, p2){
        return `import${p1}from '${LIB_NAME}'`
      },
    )
  source = mergeImport(source)
  return source
}
