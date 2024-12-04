<script lang="ts">
import { defineComponent, onBeforeMount } from 'vue'
import { redirect } from 'vike/abort'
export default defineComponent({
  setup () {

    onBeforeMount(() => {
      redirect(import.meta.env.BASE_URL + 'zh-CN/guide/introduction')
    })

    return () => null
  },
})
</script>
