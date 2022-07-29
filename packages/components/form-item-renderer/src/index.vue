<script lang="ts">
import { props as oProps } from './ctx'
import { ComponentInternalInstance, defineComponent, h, provide, shallowReactive, VNode, nextTick } from 'vue'
import { S_TEMPLATE_INSTANCES } from './symbols'
import { RendererTreeData } from './types'
const VkfFormItemRenderer = defineComponent({
  name: 'VkfFormItemRenderer',
  props: oProps,
  setup (props, ctx) {

    const templateInstances = props.templateInstances ?? shallowReactive<Record<string, ComponentInternalInstance>>({})
    provide(S_TEMPLATE_INSTANCES, templateInstances)

    const createRenderer = (k: (string|number)[]) => defineComponent({
      props: oProps,
      setup (props) {
        return () => h(VkfFormItemRenderer, {
          templateInstances: templateInstances,
          source: props.source,
          k: props.k.length ? props.k : k,
        })
      },
    })

    const renderFormItems = (data: RendererTreeData[], pK: (string | number)[] = []): Array<(VNode | undefined)[]> => {
      return data.reduce((a, c, index) => {

        const currentK = [...props.k, ...pK, index]
        const validateTemplateType = () => {
          nextTick(() => {
            if (c.templateType && !templateInstances[c.templateType]) {
              console.warn(c.templateType, 'templateType不存在将跳过')
            }
          })
        }
        if (c.templateType && templateInstances[c.templateType]) {

          const slotData = { ...c }
          Reflect.deleteProperty(slotData, 'templateType')
          Reflect.deleteProperty(slotData, 'templateSlots')

          const nodes = templateInstances[c.templateType].slots.default?.({
            data: slotData,
            raw: c,
            Renderer: createRenderer(currentK),
            k: currentK,
          })

          nodes && a.push(nodes)


        } else if (c.templateSlots?.default) { // 如果templateType不存在则跳过, 开始渲染templateSlots.default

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
      // 预加载 temp 到 formItems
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

