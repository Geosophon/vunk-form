import { VkfCheckboxSource, VkfColorPickerSource, VkfDatePickerSource, VkfInputNumberSource, VkfInputSource, VkfRadioSource, VkfSelectSource, VkfSwitchSource, VkfUploadSource } from '@vunk-form/shared/types'

export const defaultRendererSource: {
  VkfInput: VkfInputSource,
  VkfInputNumber: VkfInputNumberSource,
  VkfSwitch: VkfSwitchSource,
  VkfRadio: VkfRadioSource,
  VkfSelect: VkfSelectSource,
  VkfCheckbox: VkfCheckboxSource,
  VkfColorPicker: VkfColorPickerSource,
  VkfDatePicker: VkfDatePickerSource,
  VkfUpload: VkfUploadSource
} = {
  VkfInput: { // string
    templateType: 'VkfInput',
    prop: '', // 字段
    label: '', // 显示名称
  },
  VkfInputNumber: { // number
    templateType: 'VkfInputNumber',
    prop: '',
    label: '', // 显示名称

    // 小数点
    // precision: 0,
  },
  
  VkfSwitch: { // boolean
    templateType: 'VkfSwitch',
    prop: '',
    label: '',
  },

  VkfRadio: { // enum
    templateType: 'VkfRadio',
    prop: '',
    label: '性别',
    options: [ 
      { // value: 值 label: 显示名称
        value: 0, label: '女',
      },
      {
        value: 1, label: '男',
      },
    ],
  },

  VkfSelect: { // enum
    templateType: 'VkfSelect',
    prop: '',
    label: '',
    multiple: false, // 是否多选
    options: [
      { // value: 值 label: 显示名称
        value: 0, label: '女',
      },
      {
        value: 1, label: '男',
      },
    ],
  },

  // #VkfCheckbox?url=xxx&aa=xxx
  VkfCheckbox: { // enum
    templateType: 'VkfCheckbox',
    prop: '',
    options: [ 
      // xxx -> options -> url
      { // value: 值 label: 显示名称
        value: 0, label: '女',
      },
      {
        value: 1, label: '男',
      },
    ], // maybe url,
  },

  // zb
  // 颜色#VkfColorPicker
  // string [ rgba(19, 206, 102, 0.8) ] 约定
  // [] 输入  {}
  VkfColorPicker: { // color #409EFF rgba(19, 206, 102, 0.8)
    templateType: 'VkfColorPicker',
    prop: 'color',
    label: '颜色', 

    // 约定
    showAlpha: true, // false: #409EFF  true: rgba(19, 206, 102, 0.8)
    
  },
  
  // 储存的格式是什么 YYYY-MM-DD
  // [YYYY-MM-DD, YYYY-MM-DD]

  // shangxue_start: []
  // shangxue_end: []
  // shangxue: [ shangxue_start, shangxue_end ]
  // xx: []

  VkfDatePicker: { // string
    templateType: 'VkfDatePicker',
    prop: '',
    label: '',

    /* year/month/date/dates/datetime/ week/datetimerange/daterange/ monthrange */
    type: 'date', // [range]: [valueFormat, valueFormat]
    valueFormat: 'YYYY-MM-DD', // 值格式  x: 时间戳
    format: 'YYYY年MM月DD日', // 显示格式

  },

  // prop: files; files: 'xxxx,xxxx,xxx'
  // files: { name: 'xxx', url: 'xxxx' }
  VkfUpload: { // name.jpg
    templateType: 'VkfUpload',
    prop: '',
    label: '',
  },
  
}



// name 名称 -> 条件
// const item  = defaultConfig.VkfInput
// item.prop = 'name'
// item.label = '名称'
