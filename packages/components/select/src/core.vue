<script lang="ts">
import { props, emits } from './ctx'
import { computed, defineComponent, ref, watch, nextTick, normalizeClass } from 'vue'
import { VkfFormItem, _VkfFormItemCtx } from '@vunk-form/components/form-item'
import { createSelectBindProps, createSelectOnEmits } from '@vunk-form/shared/element-plus'
import { ElSelect, ElOption } from 'element-plus'
import { isNotEmptyObject, isPlainObject } from '@vunk/core/shared/utils-object'
import { useComputedReadonly, useRtl } from '@vunk-form/composables'
import { jsonSchema, Output } from 'ai'
import Options from './options.vue'

export default defineComponent({
  components: {
    VkfFormItem, 
    ElSelect: ElSelect as never, 
    ElOption,
    Options,
  },
  props,
  emits,
  setup (props, { emit }) {
    const formItemBindProps = _VkfFormItemCtx.createBindProps(props)
    const selectBindProps = createSelectBindProps(props, ['disabled', 'modelValue'])
    const readonly = useComputedReadonly(props)
    const selectElRef = ref<HTMLDivElement>()
    const selectCompRef = ref<any>()
    const selectRefResolve = (e) => {
      props.selectRef?.(e)
      selectElRef.value = e?.$el
      selectCompRef.value = e
    }

    /* closeOnClickOutside */
    const isOptionSelecting = ref(false)
    const isMousedownOnSelect = ref(false)

    const onSelectMousedown = () => {
      isMousedownOnSelect.value = true
    }

    const onVisibleChange = (visible: boolean) => {
      emit('visible-change', visible)
      if (!visible && !props.closeOnClickOutside) {
        if (!isOptionSelecting.value && !isMousedownOnSelect.value) {
          if (selectCompRef.value) {
            selectCompRef.value.expanded = true
          }
        }
      }
      nextTick(() => {
        isOptionSelecting.value = false
        isMousedownOnSelect.value = false
      })
    }

    const selectOnEmits = {
      ...createSelectOnEmits(emit, ['update:modelValue']),
      'visible-change': onVisibleChange,
    }
    /* endof closeOnClickOutside */
    const isRtl = useRtl(selectElRef)

    const thePropperClass = computed(() => {
      return normalizeClass([
        props.popperClass,
        {
          'is-rtl': isRtl.value,
        },
      ])
    })


    /* modelValue */

    const theModelValue = computed({
      get: () => {
        if (
          props.multiple
          && props.stringify
          && typeof props.modelValue === 'string'
        ) {
          return props.modelValue ? props.modelValue.split(',') : []
        } 

        return props.modelValue ?? props.defaultModelValue
      },
      set: (modelValue) => {

        isOptionSelecting.value = true

        if (
          props.multiple
          && props.stringify
          && Array.isArray(modelValue)
        ) {
          const value = modelValue.reduce((a, v) => {
            if (typeof v === 'string') {
              a.push(v)
            } else if (
              isNotEmptyObject(v) && v[props.valueKey] !== undefined
            ) {
              a.push(v[props.valueKey])
            }
            return a
          }, [] as string[]).join(',')

          emit('update:modelValue', value)
          return
        } 

        emit('update:modelValue', modelValue)
      },
    })
    /* endof modelValue */


    /* set Options */
    type OptionType = (typeof props.options)[number]
    const optionsFromUrl = ref<OptionType[]>([])
    const rUrlOptions = (url: string) => {
      if (url) {
        fetch(url)
          .then(res => res.json())
          .then(data => {
            optionsFromUrl.value = data
          })
      } else {
        optionsFromUrl.value = []
      }
    }
    if (props.optionsUrl) {
      rUrlOptions(props.optionsUrl)
    }
    watch(() => props.optionsUrl, (url) => {
      emit('update:modelValue', undefined)
      rUrlOptions(url)
    })

    const optionChildrenProp = computed(
      () => props.props?.options ?? props.optionChildrenProp,
    )

    const optionLabelProp = computed(
      () => props.props?.label ?? 'label',
    )
    const optionValueProp = computed(
      () => props.props?.value ?? 'value',
    )
    const optionDisabledProp = computed(
      () => props.props?.disabled ?? 'disabled',
    )

    const getKey = (item: OptionType) => {
      const raw = item?.[optionValueProp.value]
      return isPlainObject(raw)
        ? raw[selectBindProps.value.valueKey]
        : raw
    }
    const selectOptions = computed(() => {
      const options = optionsFromUrl.value.length ? optionsFromUrl.value : props.options
      return options.reduce((a, c) => {
        const k = getKey(c)
        if (!k && k !== 0 && k !== false) return a
        a.push({
          ...c,
          key: k,
        })
        return a
      }, [] as (OptionType & { key: any })[])
    })
    /* set Options /> */

    const flattenSelectValues = (options: OptionType[]): any[] => {
      return options.flatMap((item: any) => {
        const childrenProp = optionChildrenProp.value
        const children = childrenProp ? item?.[childrenProp] : undefined

        if (Array.isArray(children) && children.length) {
          return flattenSelectValues(children as OptionType[])
        }

        const k = getKey(item as OptionType)
        return (k === undefined || k === null || k === '')
          ? []
          : [k]
      })
    }

    /* set Ai */
    const aiSchema = computed(() => {
      const sourceOptions = optionsFromUrl.value.length
        ? optionsFromUrl.value
        : props.options
      const values = flattenSelectValues(sourceOptions)
      if (!values.length) return undefined

      const propKey = String(props.prop)
      const fieldSchema = props.multiple
        ? {
          type: 'array' as const,
          items: { enum: values },
        }
        : { enum: values }

      return jsonSchema({
        type: 'object',
        properties: {
          [propKey]: fieldSchema,
        },
        required: [propKey],
      })
    })

    const theAiOutput = computed(() => {
      return aiSchema.value
        ? Output.object({ schema: aiSchema.value })
        : undefined
    })
    /* set Ai /> */

    const reshow = ref(true)
    watch(() => selectBindProps.value.multiple, () => {
      emit('update:modelValue', undefined)
      reshow.value = false
      nextTick(() => {
        reshow.value = true
      })
    })
 

    return {
      formItemBindProps,
      selectBindProps,
      selectOnEmits,
      selectOptions,
      reshow,
      readonly,
      theModelValue,
      selectRefResolve,
      isRtl,
      thePropperClass,
      onSelectMousedown,
      theAiOutput,
      optionChildrenProp,
      optionLabelProp,
      optionValueProp,
      optionDisabledProp,
    }
  },
})
</script>
<template>
  <VkfFormItem
    v-bind="formItemBindProps"
    :ai-output="theAiOutput"
  >
    <ElSelect 
      v-if="reshow" 
      v-bind="selectBindProps" 
      :ref="selectRefResolve"
      v-model="theModelValue"
      :disabled="readonly || disabled"
      :class="{
        'is-readonly': readonly
      }"
      :popper-class="thePropperClass"
      v-on="selectOnEmits"
      @mousedown="onSelectMousedown"
    >
      <template
        v-for="(item, key) of selectSlots"
        #[key]="e"
        :key="key"
      >
        <component :is="item?.(e)"></component>
      </template>


      <Options
        :data="selectOptions"
        :option-children-prop="optionChildrenProp"
        :label-prop="optionLabelProp"
        :value-prop="optionValueProp"
        :disabled-prop="optionDisabledProp"
      >
        <template #option="e">
          <slot name="option" v-bind="e"></slot>
        </template>
      </Options>

      <slot name="footer"></slot>
    </ElSelect>
    <slot></slot>
  </VkfFormItem>
</template>

<style>
.el-select.is-readonly{
  --el-readonly-cursor: text;
  --el-disabled-bg-color: initial;
  --el-disabled-text-color: var(--el-input-text-color);
}

.el-select.is-readonly .el-select__wrapper.is-disabled {
  background-color: initial;
  color: var(--el-input-text-color);
  cursor: var(--el-readonly-cursor);
}
.el-select.is-readonly .el-input.is-disabled .el-input__inner,
.el-select.is-readonly .el-input.is-disabled .el-select__caret,
.el-select.is-readonly .el-input.is-disabled .el-input__wrapper{
  cursor: var(--el-readonly-cursor);
}



/* 1. main input text alignment */
.el-select__wrapper:dir(rtl) {
  text-align: right;
}

/* 2. .is-near adds a left margin to push suffix away from selection
      — only used when multiple && !$slots.prefix && has selection */
.el-select__selection.is-near:dir(rtl) {
  margin-left: 0;
  margin-inline-start: var(--el-select-near-margin-left, 8px);
}

/* 3. caret / suffix icon — element-plus draws the suffix on the right.
      In RTL flex the suffix is already on the left; nothing to do here
      for layout. The rotateZ(180deg) on expand is animation, keep it. */

/* 4. dropdown option padding (LTR: 0 32 0 20) */
.el-select-dropdown__item:dir(rtl) {
  padding: 0 20px 0 32px;
}

/* 5. multi-select ✓ icon — element-plus positions it with right: 20px
      via mask. Flip horizontally. */
.el-select-dropdown__item.is-selected:dir(rtl)::after {
  right: auto;
  left: 20px;
}


.el-popper.is-rtl .el-select-dropdown__item {
  padding: 0 20px 0 32px;
}
.el-popper.is-rtl .el-select-dropdown__item.is-selected::after {
  right: auto;
  left: 20px;
}

</style>