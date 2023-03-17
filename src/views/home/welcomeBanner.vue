<template>
  <div class="welcome-box">
    <el-card class="welcome-left" v-if="showWelcomeLeft">
      <span class="welcome-title">Hi {{ 'username' }}</span>
      <br />
      <span class="welcome-message">课程跟不上? 快去配对专属你的tutor!</span>
      <el-button class="welcome-btn" type="primary" size="large" @click="postDemand">
        发布需求
      </el-button>
    </el-card>
    <el-card class="welcome-right" :body-style="{ padding: '0px' }">
      <el-carousel trigger="click" style="width: 100%">
        <el-carousel-item v-for="(item, index) in topCarousel" :key="index">
          <el-link :href="item.redirect_url">
            <el-image :src="item.image_src" />
          </el-link>
        </el-carousel-item>
      </el-carousel>
    </el-card>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'
import { getTopCarousel } from '@/service'
import { responseUnwrapper } from '@/utils/utils'
import type { Carousel } from '@/dao'

export default defineComponent({
  name: 'WelcomeBanner',
  setup(_, { emit }) {
    const showWelcomeLeft = ref(true)
    const topCarousel = ref<Carousel[]>([])

    getTopCarousel().then((res) => {
      topCarousel.value = responseUnwrapper(res) ?? []
    })

    const postDemand = () => {
      emit('openPostDemandDialog')
    }
    return {
      showWelcomeLeft,
      topCarousel,
      postDemand
    }
  }
})
</script>

<style scoped lang="less">
.welcome-box {
  width: 80rem;
  margin: 1.8rem auto;
  display: flex;
  justify-content: space-between;

  .welcome-left {
    position: relative;
    width: 20rem;
    text-align: center;

    .welcome-title {
      font-size: 1.4rem;
      font-weight: bold;
      display: inline-block;
      margin-top: 1.3rem;
    }

    .welcome-message {
      font-size: 1.2rem;
      display: inline-block;
      margin: 1.3rem;
    }

    .welcome-btn {
      width: 6rem;
      margin-top: 1rem;
    }
  }

  .welcome-right {
    width: 54rem;
    height: 15rem;
    min-width: 54rem;
    min-height: 15rem;
  }
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
