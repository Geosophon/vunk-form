---
name: create-vue-component
description: |
  Create a new Vue component for the vunk-form component library.
  Use when asked to:
  "create component", "add component", "new component",
  "create vue component", "add vue component", "scaffold component",
  "封装组件", "创建组件", "添加组件", "新建组件", "包装组件".
---

# Create Vue Component (vunk-form)

Create a new component following the **actual** conventions used across
`packages/components/*`. Read this entire file before scaffolding — the older
"hello-world" template is intentionally replaced by a real project example
(`collapse-item`) so generated code matches the rest of the library.

## Core conventions (MUST follow)

1. **Directory** = `kebab-case` under `packages/components/<name>/`.
   PascalCase = `Vk` + capitalized parts, e.g. `collapse-item` → `VkfCollapseItem`.
   (Library prefix is `Vkf`, not `Vk`.)
2. **`src/index.vue`** is the SFC. For thin Element Plus re-exports you may omit
   `src/` and put the component in `index.ts` directly (see "Re-export wrapper").
3. **`ctx.ts`** defines `props` (and `emits` if any) + the `createBindProps`
   / `createOnEmits` factories. **Never** define props inline in the SFC.
4. **`types.ts`** holds public types (interfaces, `InjectionKey` types, payloads).
5. **`use.ts`** (optional) holds provide/inject logic: an `initXxxContext()` that
   `provide`s, and a `useXxxContext()` that `inject`s. Put the `InjectionKey`
   constant here (private), and the context **shape** interface in `types.ts`.
6. **`index.ts`** re-exports with a fixed 3-line header:
   ```ts
   import VkfXxx from './src/index.vue'            // or re-export for wrappers
   export * as __VkfXxx from './src/types'          // public types namespace
   export * as _VkfXxxCtx from './src/ctx'          // props/emits/ctx namespace
   // export { useXxxContext } from './src/use'     // if use.ts exists
   export { VkfXxx }
   export default VkfXxx
   ```
   - `__` prefix + PascalName = types; `_` prefix + `Ctx` suffix = ctx.
   - Use `export * as` (NOT `export type * as`) unless the file is types-only.

## Directory structure

```
packages/components/<name>/
├── index.ts                # Entry: re-export component + namespaces + composables
└── src/
    ├── index.vue           # SFC (or omit for re-export wrappers)
    ├── ctx.ts              # props (+ emits) + createBindProps/createOnEmits
    ├── types.ts            # public interfaces & InjectionKey types
    └── use.ts              # [optional] provide/inject composables
```

## File templates

### `src/types.ts`
Public types only. Put context-shape interfaces here:
```ts
export interface CollapseItemContext {
  name: string | number
  open: () => void
}
```

### `src/ctx.ts`
Spread Element Plus base props, override/remove conflicts, add custom props,
then build the bind factory. `bindPropsFactory` / `onEmitsFactory` come from
`@vunk/core/shared/utils-vue` (also re-exported from `@vunk-form/shared/element-plus`
as `createXxxBindProps`).
```ts
import { collapseItemProps } from 'element-plus'
import { bindPropsFactory } from '@vunk/core/shared/utils-vue'

const _props = {
  ...collapseItemProps,
  // override or add custom props here
}
// Reflect.deleteProperty(_props, 'size')   // drop conflicting prop if needed

export const props = _props
export const createBindProps = bindPropsFactory(props)

// export const emits = { /* ... */ }
// export const createOnEmits = onEmitsFactory(emits)
```

### `src/use.ts` (when the component provides context to descendants)
```ts
import { inject, InjectionKey, MaybeRef, provide, unref } from 'vue'
import { collapseContextKey } from 'element-plus'
import type { CollapseItemContext } from './types'

const vkfCollapseItemContextKey: InjectionKey<CollapseItemContext> =
  Symbol('vkfCollapseItemContextKey')

export function initCollapseItemContext (name: MaybeRef<string | number>) {
  const collapse = inject(collapseContextKey, null) // ancestor-provided native key
  function open () {
    if (!collapse) return
    if (!collapse.activeNames.value.includes(unref(name))) {
      collapse.handleItemClick(unref(name))
    }
  }
  provide(vkfCollapseItemContextKey, { name: unref(name), open })
}

export function useCollapseItemContext (): CollapseItemContext | null {
  return inject(vkfCollapseItemContextKey, null)
}
```

### `src/index.vue`
```vue
<script lang="ts" setup>
import { ElCollapseItem } from 'element-plus'
import { props as dprops } from './ctx'
import { createCollapseItemBindProps } from '@vunk-form/shared/element-plus'
import { initCollapseItemContext } from './use'
import { computed } from 'vue'

defineOptions({ name: 'VkfCollapseItem' })
const props = defineProps(dprops)
const bindProps = createCollapseItemBindProps(props)
initCollapseItemContext(computed(() => props.name))
</script>

<template>
  <ElCollapseItem v-bind="bindProps">
    <slot />
  </ElCollapseItem>
</template>
```
Rules:
- Always `<script lang="ts" setup>`.
- `defineProps(dprops)` from `./ctx`; never inline props.
- `createXxxBindProps(props)` (or `createBindProps(props)`) → `v-bind`.
- `defineOptions({ name: 'VkfXxx' })`.
- Custom events via `useXxxContext()` / `useCollapseItemContext()` style injects
  for cross-component coordination; `emit()` for own emits.

### `index.ts`
```ts
import VkfCollapseItem from './src/index.vue'
export * as __VkfCollapseItem from './src/types'
export * as _VkfCollapseItemCtx from './src/ctx'
export { useCollapseItemContext } from './src/use'

export { VkfCollapseItem }
export default VkfCollapseItem
```

### Re-export wrapper (no `src/`, thin pass-through)
When the component is just an Element Plus component renamed (no extra logic):
```ts
// packages/components/collapse/index.ts
import { ElCollapse as VkfCollapse } from 'element-plus'
export { VkfCollapse }
export default VkfCollapse
```

## Step-by-step

1. **Validate** — kebab-case name; confirm `packages/components/<name>/` is free.
2. **Scaffold** — create `src/types.ts`, `src/ctx.ts`, (optional `src/use.ts`),
   `src/index.vue`, `index.ts` in that order.
3. **Wire** — add `export * from '@vunk-form/components/<name>'` to
   `packages/entry/index.ts` (so consumers can import `VkfXxx`).
4. **Verify** — files exist; `pnpm run docs:dev` loads the component; type-check
   passes. If a doc demo uses it, confirm the demo compiles with no resolve errors.

## Gotchas that previously caused non-conforming output

- **Don't** write `export type * as __X from './src/ctx'` — context/ctx types live
  in `types.ts`; `ctx.ts` is re-exported as `_XCtx`, not under `__`.
- **Don't** put the `InjectionKey` in `ctx.ts`; it is private to `use.ts`. The
  **shape** interface (`XxxContext`) goes in `types.ts`.
- **Don't** define props inline in the SFC — always via `ctx.ts` + `defineProps`.
- Element Plus base props are spread (`...xxxProps`), not rewritten from scratch.
- `getCurrentInstance()` is `null` inside async `watch`/`computed` callbacks and
  inside functional components — **never** traverse the component tree to find an
  ancestor. Use provide/inject (`use.ts`) instead. This is why wrapper components
  + `provide`/`inject` are the correct pattern for cross-component coordination
  (e.g. auto-expanding a collapse panel on form-item validation error).
- Library prefix is **`Vkf`** (e.g. `VkfCollapseItem`), not `Vk`.

## Notes

- This skill targets the `packages/components/` Vue lib only.
- Components are built via `vite build`; types via `vue-tsc`.
- `*/index.{ts,tsx}` is auto-discovered by the build system.
