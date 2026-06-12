import { computed, inject, unref, type ComputedRef, type Ref } from 'vue'
import { useRtl } from './useRtl'
import { noop } from '@vunk/shared/function'
import { FormContext, formContextKey } from 'element-plus'


/**
 * Resolve a logical label-position (`start`/`end`) to the physical
 * value (`left`/`right`) that element-plus understands, according to
 * the current RTL direction.
 *
 * LTR:      start → left,   end → right
 * RTL:      start → right,  end → left
 * Physical values (`left`/`right`/`top`) pass through unchanged.
 *
 * @param elRef - DOM element ref for RTL detection
 * @param raw   - raw label-position value (may contain `start`/`end`)
 * @returns     resolved physical label-position value
 */
export function useComputedLabelPosition (
  elRef: Ref<HTMLElement | undefined | null>,
  raw: Ref< 'left' | 'right' | 'top' | 'start' | 'end' | undefined>,
): ComputedRef<'left' | 'right' | 'top' | undefined> {
  const isRtl = useRtl(elRef)
  const formContext = inject(formContextKey, null) as FormContext | null

  return computed(() => {
    noop(elRef.value) // ensure elRef is tracked
    const position = raw.value ?? unref(formContext?.labelPosition)
    if (position === 'start') return isRtl.value ? 'right' : 'left'
    if (position === 'end') return isRtl.value ? 'left' : 'right'
    return position
  })
}