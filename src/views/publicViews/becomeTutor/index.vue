<template>
  <div>
    <globalHeader v-if="userInfo.id" />
    <naviBar v-else />
    <div class="banner">
      <video
        src="https://sg.fiverrcdn.com/packages_lp/cover_video.mp4"
        autoplay
        loop
        muted
        preload="auto"
      />
      <div class="banner-text">
        <div class="banner-text-title">Become Tutor Hero</div>
        <div class="banner-text-subtitle">传播个人价值，获得丰厚收入</div>
        <el-button type="primary" class="banner-text-button" @click="handleAction"
          >成为 Tutor</el-button
        >
      </div>
    </div>
    <div class="join-us">
      <div class="join-us-title">加入 Tutor Heroes 大家庭！</div>
      <el-row :gutter="50" class="tutor-cards-row">
        <el-col :span="6" v-for="item in 4" :key="item">
          <el-card class="tutur-card" :body-style="{ padding: 0 }">
            <el-image :src="getAssetsFile('home/banner.svg')"></el-image>
            <div class="tutor-card-title">我可以辅导数学相关课程</div>
          </el-card>
        </el-col>
      </el-row>
      <el-row :gutter="50" class="tutor-cards-row">
        <el-col :span="6" v-for="item in 3" :key="item">
          <el-card class="tutur-card" :body-style="{ padding: 0 }">
            <el-image :src="getAssetsFile('home/banner.svg')"></el-image>
            <div class="tutor-card-title">帝国理工大学-计算机</div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card>
            <div class="tutor-card-title">你擅长什么呢？</div>
            <el-button type="primary" @click="handleAction">成为 Tutor</el-button>
          </el-card>
        </el-col>
      </el-row>
    </div>
    <div class="how-it-works">
      <div class="how-it-works-title">How it works</div>
      <div class="how-it-works-content">
        <div class="how-it-works-block">
          <h2>1. 注册 tutor</h2>
          <p>免费注册，完善 tutor 个人资料，上传学历相关证明</p>
        </div>
        <div class="how-it-works-block">
          <h2>2. 发布服务商品</h2>
          <p>根据您的能力和兴趣，发布对应的服务商品</p>
        </div>
        <div class="how-it-works-block">
          <h2>3. 完美交付服务</h2>
          <p>与客户沟通细节，并在系统中及时跟进订单情况</p>
        </div>
        <div class="how-it-works-block">
          <h2>4. 获得报酬</h2>
          <p>客户确认订单完成后，即可获得报酬，报酬支持随时提现！</p>
        </div>
      </div>
    </div>
    <!-- <div class="buyer-stories">
      <div class="buyer-stories-title">买家的小故事</div>
    </div> -->
    <div class="q-and-a">
      <div class="q-and-a-title">Q&A</div>
      <el-collapse v-model="collapseActiveName" accordion>
        <el-row :gutter="50">
          <el-col :span="12">
            <el-collapse-item :name="index" v-for="index in [0, 2, 4]" :key="index">
              <template #title>
                <span style="font-size: 1rem">{{ questions[index].label }}</span>
              </template>
              <p>
                {{ questions[index].content }}
              </p>
            </el-collapse-item>
          </el-col>
          <el-col :span="12">
            <el-collapse-item :name="index" v-for="index in [1, 3, 5]" :key="index">
              <template #title>
                <span style="font-size: 1rem">{{ questions[index].label }}</span>
              </template>
              <p>
                {{ questions[index].content }}
              </p>
            </el-collapse-item>
          </el-col>
        </el-row>
      </el-collapse>
    </div>
    <div class="get-start">
      <p>现在注册，并发布一个属于你的服务商品吧！</p>
      <el-button type="primary" class="get-start-btn" @click="handleAction">立即注册</el-button>
    </div>
    <el-divider />
    <div style="padding-bottom: 30px">
      <el-row>
        <el-col :span="2"></el-col>
        <el-col :span="20"> xxx网络科技（xx）有限公司 </el-col>
        <el-col :span="2"></el-col>
      </el-row>
    </div>
  </div>
  <login
    @handleCloseDialog="handleLoginDialogClosed"
    :after-login-redirect="'/become-tutor-breakdown'"
    v-if="showLoginDialog"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import naviBar from '@/views/customerViews/landing/naviBar.vue'
import globalHeader from '@/views/customerViews/components/globalHeader.vue'
import login from '@/views/customerViews/login/index.vue'
import { getAssetsFile } from '@/utils'

const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')

const showLoginDialog = ref(false)
const handleLoginDialogClosed = () => {
  showLoginDialog.value = false
}
const router = useRouter()

const handleAction = () => {
  console.log(userInfo.id)

  if (!userInfo.id) {
    showLoginDialog.value = true
  } else {
    router.push('/become-tutor-breakdown')
  }
}

const collapseActiveName = ref()
const questions = [
  {
    label: '我可以卖什么？',
    content: '你想卖什么就卖什么！只要这些服务商品是合法且符合平台规约的，你都可以在这里发布。'
  },
  {
    label: '我可以赚多少钱？',
    content: '想赚多少赚多少！取决于你的服务商品的价格和精力的投入程度！'
  },
  {
    label: '有中间费用嘛？',
    content:
      '加入平台是完全免费的，没有任何入驻费用，发布服务商品也是免费的！你可以获得每笔订单 90% 的收入'
  },
  {
    label: '我需要投入多少时间？',
    content:
      '你可以根据自己的时间安排，自由选择投入的时间。起初的时候可以只投入部分时间，然后你可以决定投入更多的时间，以获得更多的收入。'
  },
  {
    label: '我该怎么给我的服务商品定价？',
    content: '所有的服务商品定价可在 100 - 10000 不等的价格区间内自由选择。'
  },
  {
    label: '获得报酬会有账期吗？',
    content:
      '客户会有14天的时间去确认订单的情况，一旦客户确认商品完成，报酬就会立刻到你的账户。不需要等待 30 - 90 天的确认时间'
  }
]
</script>

<style scoped lang="less">
.banner {
  position: relative;
  width: 100%;
  height: 30rem;
  overflow: hidden;
  background-color: #000;
  .banner-text {
    position: absolute;
    z-index: 999;
    top: 100px;
    width: 100%;
    text-align: center;
    .banner-text-title {
      font-size: 3rem;
      font-weight: bold;
      color: white;
    }
    .banner-text-subtitle {
      margin-top: 1rem;
      font-size: 2rem;
      letter-spacing: 1.3rem;
      font-weight: 500;
      color: white;
    }
    .banner-text-button {
      margin-top: 1rem;
      width: 10rem;
      height: 3rem;
      font-size: 1.2rem;
    }
  }
}

.join-us {
  width: 80%;
  margin: 4rem auto;
  .join-us-title {
    font-size: 2rem;
    font-weight: bold;
    text-align: center;
    margin: 2rem 0;
  }
  .tutor-cards-row {
    margin-top: 1rem;
    .tutur-card {
      position: relative;
      .tutor-card-title {
        position: absolute;
        z-index: 999;
        width: 100%;
        height: 40px;
        background: rgba(0, 0, 0, 0.3);
        font-size: 1.5rem;
        color: white;
        font-weight: bold;
        text-align: center;
        line-height: 40px;
        bottom: 0;
      }
    }
  }
}
.how-it-works {
  background-color: lightgray;
  padding: 4rem 0;
  .how-it-works-title {
    font-size: 2rem;
    font-weight: bold;
    text-align: center;
  }
  .how-it-works-content {
    width: 80%;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    .how-it-works-block {
      width: 15rem;
    }
  }
}

.q-and-a {
  width: 80%;
  margin: 3rem auto;
  .q-and-a-title {
    margin: 1rem 0;
    font-size: 2rem;
    font-weight: bold;
    text-align: center;
  }
}
.get-start {
  text-align: center;
  padding-bottom: 2rem;
  font-size: 1.2rem;
  .get-start-btn {
    width: 8rem;
    height: 3rem;
  }
}
</style>
