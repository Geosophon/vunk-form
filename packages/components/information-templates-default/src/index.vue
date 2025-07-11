<script lang="tsx">
import { defineComponent } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import type {} from '@sxzz/popperjs-es'
import { VkfSelect } from '@vunk-form/components/select'
import { VkfInformationCollection } from '@vunk-form/components/information-collection'
import { VkfInformationTemplate } from '@vunk-form/components/information-renderer'
import { VkfSwitch } from '@vunk/form'


export default defineComponent({
  name: 'VkfInformationTemplatesDefault',
  setup () {
    const prefixCls = 'vkf-information-templates-default'

    const simpleStringTemplates = [
      'VkfInput',
      'VkfInputNumber',
      'VkfSlider',
    ]

    const simpleSelectTemplates = [
      'VkfSelect',
      'VkfRadio',
    ] as const

    const simpleCollectionTemplates = [
      'VkfInputCollection',
    ]
    return () => <>
      {simpleStringTemplates.map((t) => (
        <VkfInformationTemplate key={t} type={t}>
          {{
            default: ({ props, value }) => (
              <VkfFormItem
                class={`${prefixCls}-main`}
                label={props.label}
                prop={props.prop}
                information={true}
              >
                <div class={`${prefixCls}-value`}>{value}</div>
              </VkfFormItem>
            ),
          }}
        </VkfInformationTemplate>
      ))}

      {simpleSelectTemplates.map((t) => (
        <VkfInformationTemplate key={t} type={t}>
          {{
            default: ({ props, value }) => (
              <VkfSelect
                label={props.label}
                information={true}
                class={`${prefixCls}-main`}
                readonly={true}
                modelValue={value}
                options={props.options}
              />
            ),
          }}
        </VkfInformationTemplate>
      ))}

      {simpleCollectionTemplates.map((t) => (
        <VkfInformationTemplate key={t} type={t}>
          {{
            default: ({ props, value, raw }) => {
              const formItemProps = _VkfFormItemCtx.createBindProps(props)
              return <VkfInformationCollection
                class={`${prefixCls}-main`}
                modelValue={value}
                columns={props.columns}
                {...formItemProps.value}
                {...raw.informationProps}
              />
            } ,
          }}
        </VkfInformationTemplate>
      ))}

      <VkfInformationTemplate type="VkfSwitch">
        {{
          default: ({ props, value }) => {
            const formItemProps = _VkfFormItemCtx.createBindProps(props)
            return  <VkfSwitch
              class={`${prefixCls}-main`}
              size='small'
              information={true}
              {...formItemProps.value}
              modelValue={value}
              disabled={true}
            ></VkfSwitch>
          },
        
        }}
      </VkfInformationTemplate>
    </>
  },
})
</script>
<style>
.vkf-information-templates-default-main .el-form-item__label {
  color: var(--el-text-color-secondary);
  font-weight: normal;
}


.vkf-information-templates-default-main .el-select__wrapper.el-select__wrapper {
  padding: 0;
  border: none;
  box-shadow: none;
  pointer-events: auto;
}

.vkf-information-templates-default-main .el-select__suffix {
  display: none;
}

.vkf-information-templates-default-main .el-select__selected-item {
  user-select: text;
}
</style>