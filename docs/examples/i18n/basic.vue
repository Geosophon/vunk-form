<script lang="ts" setup>
import { ref, computed } from 'vue'
import { setData } from '@vunk/core'
import { __VkfForm, VkfForm } from '@vunk/form'
import { ElConfigProvider, ElButton, ElButtonGroup } from 'element-plus'
import elZhCn from 'element-plus/es/locale/lang/zh-cn'
import elEn from 'element-plus/es/locale/lang/en'
import elAr from 'element-plus/es/locale/lang/ar'
import { zhCn as vkfZhCn, en as vkfEn, ar as vkfAr } from '@vunk-form/locale'

const lang = ref<'zhCn' | 'en' | 'ar'>('zhCn')

const locales = {
  zhCn: { el: elZhCn, vkf: vkfZhCn, dir: 'ltr' },
  en: { el: elEn, vkf: vkfEn, dir: 'ltr' },
  ar: { el: elAr, vkf: vkfAr, dir: 'rtl' },
}

const locale = computed(() => ({
  ...locales[lang.value].el,
  ...locales[lang.value].vkf,
}))

const dir = computed(() => locales[lang.value].dir)

const data = ref({
  username: '',
  email: '',
})

const formItems = computed(() => {
  return [
    {
      label: { zhCn: '用户名', en: 'Username', ar: 'اسم المستخدم' }[lang.value],
      prop: 'username',
      required: true,
      templateType: 'VkfInput',
    },
    {
      label: { zhCn: '邮箱', en: 'Email', ar: 'البريد الإلكتروني' }[lang.value],
      prop: 'email',
      templateType: 'VkfInput',
    },
  ] as __VkfForm.FormItem[]
}) 
</script>

<template>
  <ElButtonGroup>
    <ElButton
      :type="lang === 'zhCn' ? 'primary' : 'default'"
      @click="lang = 'zhCn'"
    >
      中文
    </ElButton>
    <ElButton
      :type="lang === 'en' ? 'primary' : 'default'"
      @click="lang = 'en'"
    >
      English
    </ElButton>
    <ElButton
      :type="lang === 'ar' ? 'primary' : 'default'"
      @click="lang = 'ar'"
    >
      العربية
    </ElButton>
  </ElButtonGroup>

  <div :dir="dir" style="margin-top: 16px;">
    <ElConfigProvider :locale="locale">
      <VkfForm
        :label-width="120"
        :label-position="'end'"
        :data="data"
        :form-items="formItems"
        @set-data="setData(data, $event)"
      />
    </ElConfigProvider>
  </div>
</template>
