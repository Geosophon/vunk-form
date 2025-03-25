import { Func, NormalObject } from '@vunk/core'
import { ElMessage } from 'element-plus'

/**
 * 表单验证失败, 处理方式
 * 消息提示
 * @param err Record<string, {message: string}[]> 
 */
export const validateCatch = (err, init: {
  prefix?: string
  suffix?: string
} = {}) => {
  let msg = ''
  msg += init.prefix || ''
  for (const key in err) {
    err[key].forEach((v) => {
      msg += v.message + ';'
    })
  }
  msg += init.suffix || ''
  ElMessage({
    type: 'warning',
    message: msg,
  })
}


/**
 * 根据 templateIf 生成 显隐函数
 * @param templateIfRaw 
 * @returns 
 */
export const genTemplateIfFunc: Func<
  [any], 
  (e?: NormalObject) => boolean
> = (templateIfRaw: any) => {

  if (typeof templateIfRaw === 'boolean') {
    const flag = templateIfRaw
    return () => flag
  } else if (typeof templateIfRaw === 'string'){
    const templateIf = new Function('data', templateIfRaw) as ((data?: NormalObject) => boolean)
    return templateIf

  } else if (typeof templateIfRaw === 'function') {
    return templateIfRaw
  }

  return () => true
}


