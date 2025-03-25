<script lang="tsx">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfFormItemRenderer } from '@vunk-form/components/form-item-renderer'
import { VkfRendererData } from '@vunk-form/components/renderer-data'
import { VkfInformationTemplatesDefault } from '@vunk-form/components/information-templates-default'
import { ElForm } from 'element-plus'
export default defineComponent({
  name: 'VkfInformation',
  props,
  emits,
  setup (props, {  slots }) {
    return () => <ElForm model={props.data} label-width="auto">
      <VkfRendererData data={props.data}>
        <VkfFormItemRenderer source={props.formItems}>
          {{
            placeholder: () => <VkfInformationTemplatesDefault />,
            default: slots.default, // 传递默认插槽的内容
          }}
        </VkfFormItemRenderer>
      </VkfRendererData>
    </ElForm>
  },
})
</script>
