<template>
  <div>
    <el-form label-width="80px" :model="account" ref="formRef" class="form">
      <el-form-item label="邮箱" prop="email" :rules="emailRules" ref="emailFormItemRef">
        <el-input v-model="account.email" placeholder="tutor@hero.com" size="large" />
      </el-form-item>
      <el-form-item label="验证码" prop="verificationCode" :rules="verificationCodeRules">
        <el-row style="width: 100%">
          <el-col :span="16">
            <el-input size="large" v-model="account.verificationCode" />
          </el-col>
          <el-col :span="7" :offset="1">
            <el-button
              style="width: 110px"
              size="large"
              type="primary"
              @click="sendCode(emailFormItemRef)"
              :disabled="countDown > 0"
            >
              {{ countDown == 0 ? '发送验证码' : countDown }}
            </el-button>
          </el-col>
        </el-row>
      </el-form-item>
      <div style="display: flex; justify-content: center">
        <el-button style="width: 400px" size="large" type="primary" @click="submitLogin(formRef)">
          {{ buttonText }}
        </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElForm, type FormInstance, ElMessage, type FormItemInstance } from 'element-plus'
import { emailRules, verificationCodeRules } from './form-rules'
import { useLoginStore } from '@/store'
import { SystemTypeEnum } from '@/model'
import { sendVerificationCode, userUpdateUserEmail, userGetInvited } from '@/api'
import { responseUnwrapper } from '@/utils'
import router from '@/router'

const props = defineProps({
  buttonText: {
    type: String,
    default: '登录/注册'
  },
  afterLoginRedirect: {
    type: String,
    required: true
  }
})

const loginStore = useLoginStore()
const emit = defineEmits(['handleCloseDialog'])

const countDown = ref(0)

const account = reactive({
  email: localStorage.getItem('email') ?? '',
  verificationCode: ''
})

const formRef = ref<FormInstance>()
const emailFormItemRef = ref<FormItemInstance>()

const countDownMethod = () => {
  setTimeout(() => {
    if (countDown.value > 0) {
      countDown.value--
      countDownMethod()
    }
  }, 1000)
}

const sendCode = (formItemEl: FormItemInstance | undefined) => {
  if (!formItemEl) return
  formItemEl.validate(account.email, (valid) => {
    if (valid) {
      localStorage.setItem('email', account.email)
      countDown.value = 60
      countDownMethod()
      sendVerificationCode({
        email: account.email,
        sysType: SystemTypeEnum.WEB
      })
        .then((res) => {
          const successMessage = responseUnwrapper(res)
          if (successMessage) {
            ElMessage.success('验证码发送成功!')
          }
        })
        .catch((err) => {
          console.log(err)
          ElMessage.error('验证码发送失败!')
        })
    }
  })
}

const submitLogin = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      if (props.buttonText === '登录/注册') {
        loginStore
          .accountLoginAction({
            email: account.email,
            verificationCode: account.verificationCode,
            sysType: SystemTypeEnum.WEB
          })
          .then(() => {
            const invitationCode = localStorage.getItem('inv')
            if (invitationCode) {
              userGetInvited(invitationCode)
            }
            emit('handleCloseDialog')
            if (props.afterLoginRedirect !== '') {
              router.push(props.afterLoginRedirect)
            }

          })
          .catch((err) => {
            console.log(err)
            ElMessage.error('登录失败')
          })
      } else {
        userUpdateUserEmail({
          email: account.email,
          verificationCode: account.verificationCode,
          sysType: SystemTypeEnum.WEB
        }).then((res) => {
          if (res.success) {
            ElMessage.success('邮箱绑定成功')
            loginStore.email = account.email
            emit('handleCloseDialog', 'email')
          } else {
            ElMessage.error('邮箱绑定失败')
          }
        })
      }
    } else {
      ElMessage.error('请检查输入内容是否符合要求噢～')
      return false
    }
  })
}
</script>

<style scoped lang="less">
.form {
  height: 170px;
}
</style>
