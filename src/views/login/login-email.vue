<template>
  <div>
    <div style="text-align: center; margin: 10px">未注册的邮箱将自动创建账号</div>
    <el-form label-width="80px" :rules="emailRules" :model="account" ref="formRef" class="form">
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="account.email" placeholder="tutor@hero.com" size="large" />
      </el-form-item>
      <el-form-item label="验证码" prop="verify_code">
        <el-row>
          <el-col :span="16">
            <el-input size="large" v-model="account.verify_code" />
          </el-col>
          <el-col :span="7" :offset="1">
            <el-button size="large" type="primary">发送验证码</el-button>
          </el-col>
        </el-row>
      </el-form-item>
      <div style="display: flex; justify-content: center">
        <el-button style="width: 400px" size="large" type="primary">登录/注册</el-button>
      </div>
    </el-form>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive, ref } from 'vue'
import { ElForm } from 'element-plus'
import localCache from '@/utils/cache'
import { emailRules } from './form-rules'

export default defineComponent({
  name: 'LoginEmail',
  setup() {
    const account = reactive({
      email: localCache.getCache('email') ?? '',
      verify_code: ''
    })

    const formRef = ref<InstanceType<typeof ElForm>>()
    return {
      account,
      formRef,
      emailRules
    }
  }
})
</script>

<style scoped lang="less">
.form {
  height: 170px;
  margin-top: 50px;
}
</style>
