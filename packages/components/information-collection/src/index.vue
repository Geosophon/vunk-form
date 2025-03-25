<script lang="tsx">
import { props, emits } from './ctx'
import { defineComponent } from 'vue'
import { _VkfFormItemCtx , VkfFormItem } from '@vunk-form/components/form-item'
import { VkfInformationTag } from '@vunk-form/components/information-tag'
import { VkfTemplateInstancesProvider } from '@vunk-form/components/template-instances-provider'
import { VkfInformationTemplatesDefault } from '@vunk-form/components/information-templates-default'

export default defineComponent({
  name: 'VkfInformationCollection',
  props,
  emits,
  setup (props, { emit }) {
    const formItemProps = _VkfFormItemCtx.createBindProps(props)

    return () => <VkfFormItem
      class="vk-information-collection"
      information={true}
      { ...formItemProps.value }
    >
      <div class="vk-information-collection-value">
        <VkfTemplateInstancesProvider>
          {{
            placeholder: () => <VkfInformationTemplatesDefault />,
            default: () => props.modelValue.map((item, index) => (
              <VkfInformationTag
                key={index}
                data={item}
                type={props.typeRender?.(item)}
                labelRender={props.labelRender}
                formItems={props.columns.map((v) => ({
                  ...v,
                  ...v.templateProps?.createTemplateProps?.({
                    row: item,
                  }),
                }))}
              />
            )),
          }}

        </VkfTemplateInstancesProvider>
      </div>
    </VkfFormItem>
  },
})
</script>