<script lang="ts" setup>
import VpThemeToggler from '#/vitepress/components/navbar/vp-theme-toggler.vue'
const base = import.meta.env.VITE_BASE_URL

</script>
<template>
  <div
    sk-flex="row-between-center"
    class="h-full layout-default-navbar"
  >
    <div class="font-600 plr-l ptb-s text-primary">
      <a :href="base">@vunk/form</a> 
    </div>
    <VpThemeToggler></VpThemeToggler>
  </div>
</template>

