import { FormItemRendererSource } from '@vunk-form/shared/types'
import { MaybeRef } from '@vunk/core'
import { computed, isRef, unref, ref, Ref } from 'vue'

/* 便于管理formSource */
export const useFormSourceManager = <T = FormItemRendererSource>(
  source: MaybeRef<T[]>,
  opts: {
    slotsChildren?: string[]
  } = {},
) => {
  if (!isRef(source)) {
    source = ref(source) as Ref<T[]>
  }

  const op = {
    ...opts,
    slotsChildren: ['default'],
  }
  opts.slotsChildren && op.slotsChildren.push(...opts.slotsChildren)

  interface ManagerInfo<I = T> {
    source: I,
    key: any[],
    nextKey: any[]
    prop: string,
  }
  const manager = computed(() => {
    const keyRecord = {} as Record<string, ManagerInfo>
    const propRecord = {} as Record<string, ManagerInfo>

    function intoData (list: any[], k: Array<number | string> = []) {
      list.forEach((item, index) => {
        const currentK = [...k, index]
      
        const managerInfo = {
          source: item,
          key: currentK,
          nextKey: [...k, index + 1],
          prop: item.prop,
        }

        keyRecord[currentK.join()] = managerInfo

        if (item.prop) {
          propRecord[item.prop] = managerInfo
        }
   
        if (item.templateSlots) {

          // templateSlots 是 arr 则默认他是 SourceItem
          if (Array.isArray(item.templateSlots)) {
            currentK.push('templateSlots')
            intoData(item.templateSlots, currentK)
          }


          // slotsChildren  指定了 SourceItem 在
          op.slotsChildren.forEach(filed => {
            if (Array.isArray(item.templateSlots[filed])) {
              currentK.push('templateSlots', filed)
              intoData(item.templateSlots[filed], currentK)
            }
          })
         

        }

      })
    }
    
    intoData(unref(source))
    
    return {
      keyRecord,
      propRecord,
    }
  })

  const getManagerInfoByProp = <I = T>(prop: string) => {
    return manager.value.propRecord[prop] as unknown as ManagerInfo<I>
  }

  const getManagerInfoByKey = <I = T>(key: (string|number)[]) => {
    return manager.value.propRecord[key.join()] as unknown as ManagerInfo<I>
  }


  return [
    source,
    {
      manager,
      getManagerInfoByProp,
      getManagerInfoByKey,
    },
  ] as const
}


