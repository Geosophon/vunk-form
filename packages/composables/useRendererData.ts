import { AnyFunc, NormalObject } from '@vunk/shared'
import { computed, inject, provide } from 'vue'
import { MaybeArray, SetDataEvent, defaultIntoUndefined } from '@vunk/core'
import { RendererData } from '@vunk-form/shared'

export const initRendererData = (props: {
  data: NormalObject
}, ctx: { emit: AnyFunc }) => {

  const data = computed(() => props.data)

  const emitSetData = (e: SetDataEvent) => {
    ctx.emit('setData', {
      intoUndefined: defaultIntoUndefined,
      ...e,
    })
  }

  const getDataValue = (key: MaybeArray<string|number>) => {
    

  }

  const rendererData = {
    data,
    emitSetData,
  }
 
  provide('vkRendererData', rendererData)


  return rendererData
}


export const useRendererData = () => {
  const rendererData = inject<Partial<RendererData>>(
    'vkRendererData', 
    {},
  )
  return rendererData 
}
