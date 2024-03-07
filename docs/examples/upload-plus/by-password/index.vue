<script lang="tsx" setup>
import { loginByPassword } from '@skzz/platform/api/login'
import { FirstParameter, setData, SetDataEvent } from '@vunk/core'
import { 
  VkfForm as SkAppForm,
  __VkfForm as __SkAppForm,
} from '@vunk-form/components/form'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import CaptchaVue from './captcha.vue'
import { dayjs } from 'element-plus'
type LoginFormData = FirstParameter<typeof loginByPassword>

const emit = defineEmits({
  setData: (e: SetDataEvent<keyof LoginFormData>) => e,
  login: (e: LoginFormData) => e,
})
/* --------------------- */
const router = useRouter()



const formData = ref({
  userCode: 'root',
  password: '123456',
} as LoginFormData)

const login = () => {
  loginByPassword({
    ...formData.value,
    padValue: 'c9cfcb0ef7fc5987',
    padTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
  } as LoginFormData).then(() => {
    
  })
}

const defaultFormItemProps = {
  labelWidth: 0,
  size: 'large' as const,
  class: 'mb-28px',
}
const formItems: __SkAppForm.FormItem<keyof LoginFormData>[] = [
  {
    templateType: 'VkfInput',
    ...defaultFormItemProps,
    prop: 'userCode',
    rules: {
      required: true,
      message: '请输入用户名',
    },
    
  },
  {
    templateType: 'VkfInput',
    ...defaultFormItemProps,
    prop: 'password',
    rules: {
      required: true,
      message: '请输入密码',
    },
  },
  {
    templateType: 'Component',
    // will set captchaId and captcha
    is: () => <CaptchaVue
      data={formData.value}
      prop="captcha"
      {
        ...defaultFormItemProps
      }
      onSetData={e => setData(formData.value, e)}
    ></CaptchaVue>,
  },
  {
    templateType: 'VkfButton',
    buttonLabel: '登录',
    class: 'sub-btn-full pt-56px',
    type: 'primary',
    size: 'large',
    
    validate: true,
    onClick: () => {
      login()
      emit('login', formData.value)
    },
  },
]

</script>
<template>
  <SkAppForm 
    :data="formData"
    :form-items="formItems"
    @setData="setData(formData, $event)"
    @enter="login"
  >
  </SkAppForm>
</template>
