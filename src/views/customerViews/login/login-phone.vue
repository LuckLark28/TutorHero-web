<template>
  <div>
    <el-form label-width="80px" :model="account" ref="formRef" class="form">
      <el-form-item label="手机号" prop="phone" :rules="phoneRules" ref="phoneFormItemRef">
        <el-input v-model="account.phone" placeholder="请输入手机号" size="large">
          <template #prepend>
            <el-select size="large" v-model="account.phone_prefix" style="width: 80px" disabled>
              <el-option label="+86" value="+86" />
              <el-option label="+44" value="+44" />
            </el-select>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item label="验证码" prop="verificationCode" :rules="verificationCodeRules">
        <el-row style="width: 100%">
          <el-col :span="16">
            <el-input size="large" v-model="account.verificationCode" />
          </el-col>
          <el-col :span="7" :offset="1">
            <el-button
              size="large"
              type="primary"
              :disabled="countDown > 0"
              @click="sendCode(phoneFormItemRef)"
              style="width: 110px"
              >{{ countDown == 0 ? '发送验证码' : countDown }}</el-button
            >
          </el-col>
        </el-row>
      </el-form-item>
      <div style="display: flex; justify-content: center">
        <el-button style="width: 400px" size="large" type="primary" @click="submitLogin(formRef)">{{
          buttonText
        }}</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElForm, type FormInstance, type FormItemInstance, ElMessage } from 'element-plus'
import localCache from '@/utils/cache'
import { phoneRules, verificationCodeRules } from './form-rules'
import { useLoginStore } from '@/store'
import { useRouter } from 'vue-router'
import { SystemTypeEnum } from '@/model'
import { sendVerificationCode, userUpdateUserPhone, userGetInvited } from '@/api'
import { responseUnwrapper } from '@/utils'

const props = defineProps({
  buttonText: {
    type: String,
    default: '登录/注册'
  },
  afterLoginRedirect: {
    type: String,
    default() {
      return ''
    }
  }
})
const emit = defineEmits(['handleCloseDialog'])

const account = reactive({
  phone_prefix: localCache.getCache('phone-prefix') ?? '+86',
  phone: localCache.getCache('phone') ?? '',
  verificationCode: ''
})
const countDown = ref(0)

const formRef = ref<InstanceType<typeof ElForm>>()

const phoneFormItemRef = ref<FormItemInstance>()
const sendCode = (formItemEl: FormItemInstance | undefined) => {
  if (!formItemEl) return
  formItemEl.validate(account.phone, (valid) => {
    if (valid) {
      localCache.setCache('phone', account.phone)
      countDown.value = 60
      countDownMethod()

      sendVerificationCode({
        phone: account.phone,
        sysType: SystemTypeEnum.WEB
      })
        .then((res) => {
          const invitationCode = localStorage.getItem('inv')
          if (invitationCode) {
            userGetInvited(invitationCode)
          }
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

const loginStore = useLoginStore()
const router = useRouter()
const submitLogin = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      if (props.buttonText === '登录/注册') {
        loginStore
          .accountLoginAction({
            phone: account.phone,
            verificationCode: account.verificationCode,
            sysType: SystemTypeEnum.WEB
          })
          .then(() => {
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
        userUpdateUserPhone({
          phone: account.phone,
          verificationCode: account.verificationCode,
          sysType: SystemTypeEnum.WEB
        }).then((res) => {
          if (res.success) {
            ElMessage.success('手机绑定成功！')
            emit('handleCloseDialog', 'phone')
          } else {
            ElMessage.error('手机绑定失败')
          }
        })
      }
    } else {
      ElMessage.error('请检查输入内容是否符合要求噢～')
      return false
    }
  })
}

const countDownMethod = () => {
  setTimeout(() => {
    if (countDown.value > 0) {
      countDown.value--
      countDownMethod()
    }
  }, 1000)
}
</script>

<style scoped lang="less">
.form {
  height: 170px;
}
</style>
