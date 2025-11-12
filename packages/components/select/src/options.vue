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
  },
  setup (props, { slots }) {
    const ItemView = (item: NormalObject) => {
      const isGroup = 
          props.optionChildrenProp
          && Array.isArray(item[props.optionChildrenProp])
          && item[props.optionChildrenProp].length > 0

      return isGroup ? (
        <ElOptionGroup
          label={item.label}
          key={item.value || item.label}
          disabled={item.disabled}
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
          key={item.value}
          value={item.value}
          class={item.class}
          created={item.created}
          disabled={item.disabled}
          label={item.label}
          ref={item.ref}
          style={item.style}
        >
          {{
            default: () => slots.option ? slots.option(item) : item.label,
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
