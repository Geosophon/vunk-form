import { computed, inject, InjectionKey, MaybeRef, provide, reactive, unref } from 'vue'
import { CollapseContext, collapseContextKey } from 'element-plus'


const vkfCollapseItemContextKey: InjectionKey<CollapseItemContext> =
  Symbol('vkfCollapseItemContextKey')


export interface CollapseItemContext {
  /** Unwrapped value of ElCollapse's activeNames: a string in accordion mode,
   *  an array otherwise. Mutating it drives the native collapse. */
  activeNames: (string | number)[]
  handleItemClick: (name: string | number) => void
  name: string | number
  accordion?: boolean
}


export function initCollapseItemContext (props: {
  name: MaybeRef<string | number>
}) {
  const collapseContext = inject(collapseContextKey, null) as
    | (CollapseContext & { accordion?: boolean })
    | null

  const data = reactive({
    activeNames: collapseContext?.activeNames,
    handleItemClick: collapseContext?.handleItemClick,
    name: computed(() => unref(props.name)),
    accordion: collapseContext?.accordion,
  })
  provide(vkfCollapseItemContextKey, data as CollapseItemContext)
}


export function useCollapseItemContext (): CollapseItemContext | null {
  return inject(vkfCollapseItemContextKey, null)
}
