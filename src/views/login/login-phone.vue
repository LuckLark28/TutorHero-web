<template>
  <div>
    <div style="text-align: center; margin: 10px">未注册的手机号将自动创建账号</div>
    <el-form label-width="80px" :rules="phoneRules" :model="account" ref="formRef" class="form">
      <el-form-item label="手机号" prop="phone">
        <el-input v-model="account.phone" placeholder="Please input" size="large">
          <template #prepend>
            <el-select size="large" v-model="account.phone_prefix" style="width: 80px">
              <el-option label="+86" value="+86" />
              <el-option label="+44" value="+44" />
            </el-select>
          </template>
        </el-input>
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
import { phoneRules } from './form-rules'

export default defineComponent({
  name: 'LoginPhone',
  setup() {
    const account = reactive({
      phone_prefix: localCache.getCache('phone') ?? '+86',
      phone: localCache.getCache('phone') ?? '',
      verify_code: ''
    })

    const formRef = ref<InstanceType<typeof ElForm>>()
    return {
      account,
      formRef,
      phoneRules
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
