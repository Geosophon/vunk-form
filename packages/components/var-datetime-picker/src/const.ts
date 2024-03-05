import { DatePickType } from 'element-plus'
import { ElDatePickerTypeMedia, VarDatePickerTypeMedia } from './types'

export enum VarDatePickerType {
  date = 'date',
  year = 'year',
  month = 'month',
}

export const VarDatePickerTypeOptions: VarDatePickerTypeMedia[] = [
  {
    label: '日期',
    value: VarDatePickerType.date,
    format: 'YYYY-MM-DD',
  },
  {
    label: '年',
    value: VarDatePickerType.year,
    format: 'YYYY',
  },
  {
    label: '月',
    value: VarDatePickerType.month,
    format: 'YYYY-MM',
  },
]

export const VarDatePickerTypeReflect = VarDatePickerTypeOptions
  .reduce((acc, cur) => {
    acc[cur.value] = cur
    return acc
  }, {} as Record<VarDatePickerType, VarDatePickerTypeMedia>)


  
export const ElDatePickerTypeOptions: ElDatePickerTypeMedia[] = [
  {
    label: '日期',
    value: 'date',
    varDatePickerType: VarDatePickerType.date,
    isRange: false,
  },
  {
    label: '年',
    value: 'year',
    varDatePickerType: VarDatePickerType.year,
    isRange: false,
  },
  {
    label: '月',
    value: 'month',
    varDatePickerType: VarDatePickerType.month,
    isRange: false,
  },
  {
    value: 'dates',
    label: '多选日期',
    varDatePickerType: VarDatePickerType.date,
    isRange: false,
  },
  {
    value: 'week',
    label: '周',
    varDatePickerType: VarDatePickerType.date,
    isRange: false,
  },
  {
    value: 'datetime',
    label: '日期时间',
    varDatePickerType: VarDatePickerType.date,
    isRange: false,
    hasTime: true,
  },
  {
    value: 'datetimerange',
    label: '日期时间范围',
    varDatePickerType: VarDatePickerType.date,
    /**
     * 采用独立的时间选择器
     */
    isRange: false, 
    hasTime: true,
  },
  {
    value: 'daterange',
    label: '日期范围',
    varDatePickerType: VarDatePickerType.date,
    isRange: true,
  },
  {
    value: 'monthrange',
    label: '月范围',
    varDatePickerType: VarDatePickerType.month,
    isRange: true,
  },

]

export const ElDatePickerTypeReflect = ElDatePickerTypeOptions.reduce((acc, cur) => {
  acc[cur.value] = cur
  return acc
}, {} as Record<DatePickType, ElDatePickerTypeMedia>)
