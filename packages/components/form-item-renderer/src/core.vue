<script lang="ts">
import { props as oProps } from './ctx'
import { defineComponent, VNode, nextTick, h , computed } from 'vue'
import { RendererTreeData } from './types'
import { genTemplateIfFunc } from '@vunk-form/shared/form'
import { NormalObject } from '@vunk/shared'
import { useRendererData, useTemplateInstancesContext } from '@vunk-form/composables'
import { TemplateInstances } from '@vunk-form/shared'
import { isCallable } from '@vunk/shared/function'

 

const VkfFormItemRenderer = defineComponent({
  name: 'VkfFormItemRenderer',
  props: oProps,
  setup (props, ctx) {
    const { templateInstances, getTemplateInstance } = useTemplateInstancesContext()
    const { 
      emitSetData, 
      data: rendererData,
      getDataValue, 
    } = useRendererData()

    const Renderer = (props: NormalObject) =>{
      return h(VkfFormItemRenderer, {
        templateInstances: templateInstances as TemplateInstances,
        ...props,
      })
    }


    const renderFormItems = (
      data: RendererTreeData[], 
      pK: (string | number)[] = [],
    ): Array<(VNode | undefined)[]> => {

      return data.reduce((a, c, index) => {
        
        c.key = c.key ?? (
          Array.isArray(c.prop) 
            ? c.prop.join() 
            : c.prop
        )

        const currentK = [...props.k, ...pK, index]
        const validateTemplateType = () => {
          nextTick(() => {
            if (
              c.templateType 
              && !getTemplateInstance(c.templateType)
            ) {
              // eslint-disable-next-line no-console
              console.warn(
                c.templateType, 
                'templateType不存在将跳过',
              )
            }
          })
        }

      
        if (
          c.templateType 
          && getTemplateInstance(c.templateType)
        ) {
          const templateIf = genTemplateIfFunc(c.templateIf)
          const preTemplateVisible = rendererData 
            ? templateIf(rendererData.value) 
            : true
        
          if (!preTemplateVisible) return a


          const slotData = { ...c }

          Object.assign(
            slotData, 
            isCallable(c.templateProps) 
              ? c.templateProps(rendererData?.value) 
              : c.templateProps,
          )

          const informationProps =  isCallable(slotData.informationProps) 
            ? slotData.informationProps(rendererData?.value) 
            : slotData.informationProps 

          Reflect.deleteProperty(slotData, 'templateType')
          Reflect.deleteProperty(slotData, 'templateIf')
          Reflect.deleteProperty(slotData, 'templateProps')
          Reflect.deleteProperty(slotData, 'informationProps')
      



          const nodeKey = currentK.join(',') 
            + '-' + c.templateType 
            + '-' + (c.prop || 'no-prop')


          const modelValue = computed({
            get: () => c.prop && getDataValue?.(c.prop),
            set: (v) => emitSetData?.({
              k: c.prop,
              v: v,
            }),
          })

          const nodes = getTemplateInstance(c.templateType)
            ?.slots.default?.({
              // for legacy
              data: slotData,

              raw: c,
              props: slotData,
              k: currentK,
              key: nodeKey,

              value: modelValue.value,
              input: (v) => modelValue.value = v,

              informationProps,

              templateIf,

              Renderer,
    
              getDataValue,
              emitSetData,

            })
            
          nodes && a.push(nodes)

        } else {
          validateTemplateType()
        }
       
        return a
      }, [] as Array<(VNode | undefined)[]>)
    }

    return () => {
      const tempSlots = ctx.slots.default?.()
      return [
        tempSlots,
        renderFormItems(props.source),
      ]
    }
  },
})
export default VkfFormItemRenderer
</script>

