
export const PATTERN = {
  /**
   * 由数字、26个英文字母或者下划线以及中文组成的字符串
   */
  normal: /^[\u4e00-\u9fa5_a-zA-Z0-9]+$/,

  /**
   * 只能由 中文 和 英文 组成
   */
  normalName: /^[\u4e00-\u9fa5_a-zA-Z]+$/,

  /**
   * 只能由数字、字母、下划线组成, 且不能以下划线和数字开头
   */
  code: /^[a-zA-Z][a-zA-Z0-9_]*$/,
  
  /**
   * 只能由数字或字母组成, 且不能以数字开头
   */
  strictCode: /^[a-zA-Z][a-zA-Z0-9]*$/,


  /**
   * 只能由字母、数字或特殊字符组成，且长度在8到16之间
   */
  password: /^[a-zA-Z0-9~!@#$%^&*()_+|<>?:{}\.]{8,16}$/,

  /**
   *  要求密码必须同时包含至少一个小写字母、一个大写字母和一个数字，且长度在8到16之间。
   */
  strictPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[^]{8,16}$/,

  /**
   * 正确的手机号码
   */
  phone: /^1[3456789]\d{9}$/,

}

export const PATTERN_OPTIONS = [
  { label: '常规', value: PATTERN.normal, title: '由数字、26个英文字母或者下划线以及中文组成的字符串' },
  {
    label: '常规姓名',
    value: PATTERN.normalName,
    title: '只能由 中文 和 英文 组成',
  },
  { label: '密码', value: PATTERN.password, title: '只能由字母、数字或特殊字符组成，且长度在8到16之间' },
  { label: '严格密码', value: PATTERN.strictPassword,  title: '要求密码必须同时包含至少一个小写字母、一个大写字母和一个数字，且长度在8到16之间' },
  { label: '手机号', value: PATTERN.phone, title: '正确的手机号码' },
  {
    label: '编码',
    value: PATTERN.code,
    title: '只能由数字、字母、下划线组成, 且不能以下划线和数字开头',
  },
  {
    label: '严格编码',
    value: PATTERN.strictCode,
    title: '只能由数字或字母组成, 且不能以数字开头',
  },
]
