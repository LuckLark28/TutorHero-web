<template>
  <div>
    <div style="text-align: center; margin: 10px">未注册的邮箱将自动创建账号</div>
    <el-form label-width="80px" :model="account" ref="formRef" class="form">
      <el-form-item label="邮箱" prop="email" :rules="emailRules" ref="emailFormItemRef">
        <el-input v-model="account.email" placeholder="tutor@hero.com" size="large" />
      </el-form-item>
      <el-form-item label="验证码" prop="verificationCode" :rules="verificationCodeRules">
        <el-row>
          <el-col :span="16">
            <el-input size="large" v-model="account.verificationCode" />
          </el-col>
          <el-col :span="7" :offset="1">
            <el-button size="large" type="primary" @click="sendCode(emailFormItemRef)">发送验证码</el-button>
          </el-col>
        </el-row>
      </el-form-item>
      <div style="display: flex; justify-content: center">
        <el-button style="width: 400px" size="large" type="primary" @click="submitLogin(formRef)">登录/注册</el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { ElForm, type FormInstance, ElMessage, type FormItemInstance } from 'element-plus'
import localCache from '@/utils/cache'
import { emailRules, verificationCodeRules } from './form-rules'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { SystemTypeEnum } from '@/model'
import { sendVerificationCode } from '@/api'
import { responseUnwrapper } from '@/utils'

const store = useStore()
const router = useRouter()
const emit = defineEmits(['handleCloseDialog'])

const account = reactive({
  email: localCache.getCache('email') ?? '',
  verificationCode: '',
})

const formRef = ref<FormInstance>()
const emailFormItemRef = ref<FormItemInstance>()
const sendCode = (formItemEl: FormItemInstance | undefined) => {
  if (!formItemEl) return
  formItemEl.validate(account.email, (valid) => {
    if (valid) {
      sendVerificationCode({ email: account.email }).then((res) => {
        const successMessage = responseUnwrapper(res)
        if (successMessage) {
          ElMessage.success('验证码发送成功!')
        }
      }).catch(err => {
        console.log(err);
        ElMessage.error('验证码发送失败!')
      })
    }
  })
}

const submitLogin = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      store.dispatch('login/accountLoginAction', {
        email: account.email,
        verificationCode: account.verificationCode,
        sysType: SystemTypeEnum.WEB,
      }).then(res => {
        console.log(res);
        emit('handleCloseDialog')
        ElMessage.success('登录成功')
        router.push({ path: '/home' })
      }).catch(err => {
        console.log(err);
        ElMessage.error('登录失败')
      })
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
  margin-top: 50px;
}
</style>
