import { ElMessage } from 'element-plus'

/**
 * 表单验证失败, 处理方式
 * 消息提示
 * @param err 
 */
export const validateCatch = (err) => {
  let msg = ''
  for (const key in err) {
    err[key].forEach((v) => {
      msg += v.message + ';'
    })
  }
  ElMessage({
    type: 'warning',
    message: msg,
  })
}

