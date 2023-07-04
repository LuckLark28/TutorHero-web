<template>
  <div>
    <el-dialog
      v-model="centerDialogVisible"
      width="800px"
      top="16vh"
      center
      @close="handleCloseDialog"
    >
      <el-container>
        <el-aside width="35%" style="padding: 0">
          <div class="left-aside">
            <div class="title">TutorHero</div>
            <div class="slogan">「让留学更简单」</div>
            <div class="service">
              <el-space direction="vertical" :size="20" alignment="start">
                <div>200+ 专业 tutor</div>
                <div>1000+ 专业留学服务</div>
                <div>直接对接老师, 效率倍增</div>
                <div>平台担保, 支付无忧</div>
                <div>全视频云端存储, 无限回放</div>
              </el-space>
            </div>
          </div>
        </el-aside>
        <el-main style="padding: 0">
          <div class="right-main">
            <div class="title">
              {{ loginTitle }}
            </div>

            <div v-if="currentLoginMethod === 'weixin'">
              <div style="text-align: center; margin: 10px">未注册的微信号将自动创建账号</div>
              <loginWeixin @handleCloseDialog="handleCloseDialog" />
            </div>

            <div v-else-if="currentLoginMethod === 'phone'">
              <div style="text-align: center; margin: 10px">未注册的手机号将自动创建账号</div>
              <loginPhone
                @handleCloseDialog="handleCloseDialog"
                style="margin-top: 50px"
                :after-login-redirect="afterLoginRedirect"
              />
            </div>

            <div v-else-if="currentLoginMethod === 'email'">
              <div style="text-align: center; margin: 10px">未注册的邮箱将自动创建账号</div>
              <loginEmail
                @handleCloseDialog="handleCloseDialog"
                style="margin-top: 50px"
                :after-login-redirect="afterLoginRedirect"
              />
            </div>

            <div class="login-option-wrapper">
              <el-tooltip
                class="box-item"
                effect="dark"
                content="微信登录"
                placement="top"
                v-if="currentLoginMethod !== 'weixin'"
              >
                <el-button @click="developingNow">
                  <!-- <el-button @click="switchLoginMethod('weixin')"> -->
                  <!-- <el-icon size="20"><Message /></el-icon> -->
                  <el-image
                    :src="getAssetsFile('globalStatic/wechat-logo.svg')"
                    style="width: 25px"
                  />
                </el-button>
              </el-tooltip>
              <el-tooltip
                class="box-item"
                effect="dark"
                content="邮箱登录"
                placement="top"
                v-if="currentLoginMethod !== 'email'"
              >
                <el-button @click="switchLoginMethod('email')">
                  <el-icon size="20"><Message /></el-icon>
                </el-button>
              </el-tooltip>
              <el-tooltip
                class="box-item"
                effect="dark"
                content="手机号登录"
                placement="top"
                v-if="currentLoginMethod !== 'phone'"
              >
                <!-- <el-button @click="switchLoginMethod('phone')"> -->
                <el-button @click="developingNow()">
                  <el-icon size="20"><Iphone /></el-icon>
                </el-button>
              </el-tooltip>
            </div>
            <div class="policy">
              <div>登录即视为同意</div>
              <el-link @click="newWindowTo('https://tutorhero.feishu.cn/wiki/Q0erwv1MJiU3zbkD5cacH2ucn0d')"> 用户服务协议</el-link>
              <div>和</div>
              <el-link @click="newWindowTo('https://tutorhero.feishu.cn/wiki/Gy1xwQHwVioR5iklAkfcq0i2nlg')">隐私政策</el-link>
            </div>
          </div>
        </el-main>
      </el-container>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import loginWeixin from './login-weixin.vue'
import loginPhone from './login-phone.vue'
import loginEmail from './login-email.vue'
import { developingNow, getAssetsFile, newWindowTo } from '@/utils'

defineProps({
  afterLoginRedirect: {
    type: String,
    default() {
      return ''
    }
  }
})
const emit = defineEmits(['handleCloseDialog'])

const centerDialogVisible = ref(true)
const currentLoginMethod = ref('email')
const loginTitle = ref('邮箱验证码登录')

const switchLoginMethod = (method: string): void => {
  currentLoginMethod.value = method
  if (method === 'weixin') {
    loginTitle.value = '微信扫码一键登录'
  } else if (method === 'email') {
    loginTitle.value = '邮箱验证码登录'
  } else {
    loginTitle.value = '手机验证码登录'
  }
}

const handleCloseDialog = () => {
  emit('handleCloseDialog')
}
</script>

<style scoped lang="less">
.left-aside {
  background-color: blue;
  height: 100%;
  width: 100%;
  border-radius: 20px 0 0 20px;
  .title {
    font-size: 24px;
    font-weight: bold;
    padding-top: 60px;
    padding-left: 40px;
    color: white;
  }
  .slogan {
    font-size: 26px;
    font-weight: bold;
    padding-top: 40px;
    padding-left: 20px;
    color: white;
  }
  .service {
    padding: 50px 40px 0 40px;
    font-size: 16px;
    color: white;
  }
}
.right-main {
  margin: 50px 50px 10px 50px;

  .title {
    text-align: center;
    font-size: 28px;
    font-weight: bold;
  }

  .policy {
    margin: 20px 0;
    height: 30px;
    line-height: 30px;
    display: flex;
    justify-content: center;
    color: gray;
  }

  .login-option-wrapper {
    margin-top: 40px;
    display: flex;
    justify-content: space-evenly;
    .login-option {
      width: 30px;
      height: 30px;
      text-align: center;
      line-height: 30px;
      border: 1px solid gray;
      border-radius: 5px;
      cursor: pointer;
      i {
        vertical-align: middle;
      }
    }
  }
}
:deep(.el-dialog__header) {
  padding: 0;
}

:deep(.el-dialog__body) {
  padding: 0;
}

:deep(.el-dialog) {
  border-radius: 20px;
}
</style>
