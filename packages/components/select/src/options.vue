<script lang="tsx">
import { NormalObject } from '@vunk/shared'
import { defineComponent, PropType } from 'vue'
import { ElOptionGroup, ElOption } from 'element-plus'
export default defineComponent({
  props: {
    data: {
      type: Array as PropType<NormalObject[]>,
      required: true,
    },
    optionChildrenProp: {
      type: String,
      default: '',
    },
    labelProp: {
      type: String,
      default: 'label',
    },
    valueProp: {
      type: String,
      default: 'value',
    },
    disabledProp: {
      type: String,
      default: 'disabled',
    },
  },
  setup (props, { slots }) {
    const ItemView = (item: NormalObject) => {
      const isGroup = 
          props.optionChildrenProp
          && Array.isArray(item[props.optionChildrenProp])
          && item[props.optionChildrenProp].length > 0

      return isGroup ? (
        <ElOptionGroup
          label={item[props.labelProp]}
          key={item[props.valueProp] || item[props.labelProp]}
          disabled={item[props.disabledProp]}
        >
          {
            item[props.optionChildrenProp].map((childOption: NormalObject) => (
              <ItemView
                key={childOption.value}
                { ...childOption }
              />
            ))
          }
        </ElOptionGroup>
      ) : (
        <ElOption
          key={item[props.valueProp] || item[props.labelProp]}
          value={item[props.valueProp]}
          class={item.class}
          created={item.created}
          disabled={item[props.disabledProp]}
          label={item[props.labelProp]}
          ref={item.ref}
          style={item.style}
        >
          {{
            default: () => slots.option ? slots.option(item) : item[props.labelProp],
          }}
        </ElOption>
      )
    }


    return () => {
      return  props.data.map((item) => ItemView(item))
      
    }
  },
})
</script>
