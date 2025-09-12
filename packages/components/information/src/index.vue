<script lang="tsx">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { VkfInformationData, VkfInformationRenderer } from '@vunk-form/components/information-renderer'
import { VkfInformationTemplatesDefault } from '@vunk-form/components/information-templates-default'
import { ElForm } from 'element-plus'
export default defineComponent({
  name: 'VkfInformation',
  props,
  emits,
  setup (props, { slots, emit }) {
    return () => <ElForm model={props.data} label-width="auto">
      <VkfInformationData 
        data={props.data}
        onSetData={(e) => emit('setData', e)}
      >
        <VkfInformationRenderer source={props.formItems}>
          {{
            placeholder: () => <VkfInformationTemplatesDefault />,
            default: slots.default, // 传递默认插槽的内容
          }}
        </VkfInformationRenderer>
      </VkfInformationData>
    </ElForm>
  },
})
</script>
