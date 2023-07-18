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

