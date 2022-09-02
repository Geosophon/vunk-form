import { FormItemRendererSource } from '@vunk-form/shared/types'

export interface PropInfo {
  prop: string
  type: string
}

export const propInfoAction = {
  VkfSelect: () => ({
    type: 'string', // templateType -> type
  }),
} as Record<
  FormItemRendererSource['templateType'],
  (item?: FormItemRendererSource) => Partial<PropInfo>
>
 