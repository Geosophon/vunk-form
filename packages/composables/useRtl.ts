import {
  computed,
  onBeforeUnmount,
  ref,
  watch,
  type ComputedRef,
  type Ref,
} from 'vue'

/**
 * Detect whether the given element is rendered in an RTL context.
 *
 * The check delegates to the browser's CSS engine via
 * `Element.matches(':dir(rtl)')` — the same code path the selector uses
 * for actual style matching. This means it covers every edge case the
 * browser covers: `dir="auto"` resolved by content sniffing, CSS
 * `direction` overrides via stylesheet, inline `style="..."`, etc.
 *
 * Falls back to `getComputedStyle(el).direction === 'rtl'` for browsers
 * without `:dir()` support (Safari < 16.4).
 *
 * Reactivity: a `MutationObserver` watches `dir` / `style` / `class`
 * changes on every ancestor up to the document root, so flipping
 * `dir="rtl"` on a parent at runtime re-evaluates the result.
 */
export const useRtl = (
  target: Ref<HTMLElement | null | undefined>,
): ComputedRef<boolean> => {
  const tick = ref(0)

  const isRtl = computed(() => {
    void tick.value
    const el = target.value
    if (!el) return false

    if (typeof el.matches === 'function') {
      try {
        if (el.matches(':dir(rtl)')) return true
        if (el.matches(':dir(ltr)')) return false
      } catch {
        // :dir() unsupported (older Safari), fall through to getComputedStyle
      }
    }

    return window.getComputedStyle(el).direction === 'rtl'
  })

  let observer: MutationObserver | null = null
  const watchAncestors = (el: HTMLElement) => {
    observer?.disconnect()
    observer = new MutationObserver(() => { tick.value++ })
    let cur: HTMLElement | null = el.parentElement
    while (cur) {
      observer.observe(cur, {
        attributes: true,
        attributeFilter: ['dir', 'style', 'class'],
      })
      cur = cur.parentElement
    }
  }

  watch(
    target,
    (el) => {
      if (el) watchAncestors(el)
      else observer?.disconnect()
    },
    { immediate: true, flush: 'post' },
  )

  onBeforeUnmount(() => observer?.disconnect())
  return isRtl
}
