import { version } from 'element-plus'
import { compare } from 'compare-versions'


/* 
https://element-plus.org/zh-CN/component/radio.html
label 作为 value 来使用已经被 废弃, 建议label 只用来表示展示的文字，这个被废弃的用法将会在 3.0.0 版本被移除，请考虑使用新 API 替换.

新 API value 在2.6.0 中已经可用，您可以使用 value API 来设置复选框的值。
*/
export const isGte2_6_0 = compare(version, '2.6.0', '>=')


