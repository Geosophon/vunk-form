<script lang="ts">
import { props as oProps } from './ctx'
import { ComponentInternalInstance, defineComponent, provide, shallowReactive, VNode, nextTick, inject, h } from 'vue'
import { S_TEMPLATE_INSTANCES, parentTemplateInstancesSymbol } from './symbols'
import { RendererTreeData } from './types'
import { genTemplateIfFunc } from '@vunk-form/shared/form'
import { NormalObject } from '@vunk/shared'
 

const VkfFormItemRenderer = defineComponent({
  name: 'VkfFormItemRenderer',
  props: oProps,
  setup (props, ctx) {
    const pTemplateInstances = inject(parentTemplateInstancesSymbol, null)

    const templateInstances = props.templateInstances 
      ?? pTemplateInstances
      ?? shallowReactive<Record<string, ComponentInternalInstance>>({})

    provide(S_TEMPLATE_INSTANCES, templateInstances)

     
    const Renderer = (props: NormalObject) =>{
      return h(VkfFormItemRenderer, {
        templateInstances: templateInstances,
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
            if (c.templateType && !templateInstances[c.templateType]) {
              // eslint-disable-next-line no-console
              console.warn(c.templateType, 'templateType不存在将跳过')
            }
          })
        }

        if (c.templateType && templateInstances[c.templateType]) {

          const slotData = { ...c }
          Reflect.deleteProperty(slotData, 'templateType')
          Reflect.deleteProperty(slotData, 'templateSlots')
          Reflect.deleteProperty(slotData, 'templateIf')
 
          const nodes = templateInstances[c.templateType].slots.default?.({
            data: slotData,
            raw: c,
            Renderer,
            k: currentK,
            key: currentK.join(',') + '-' + c.templateType + '-' + c?.prop || 'no-prop',
            templateIf: genTemplateIfFunc(c.templateIf),
          })

          nodes && a.push(nodes)

        } else if (c.templateSlots?.default) { 

          // 如果templateType不存在则跳过, 开始渲染 templateSlots.default
          validateTemplateType()

          currentK.push('templateSlots', 'default')
  
          if (Array.isArray(c.templateSlots?.default)) {
            const subNode = renderFormItems(c.templateSlots.default, currentK)
            a = a.concat(subNode)
          }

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

