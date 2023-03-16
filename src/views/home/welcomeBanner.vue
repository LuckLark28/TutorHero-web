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
      <el-carousel trigger="click" height="250px" style="width: 100%">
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

    onMounted(() => {
      window.onresize = () => {
        return (() => {
          if (document.body.clientWidth < 1400) {
            showWelcomeLeft.value = false
          } else {
            showWelcomeLeft.value = true
          }
        })()
      }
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
  max-height: 250px;
  display: flex;
  justify-content: space-between;
  padding: 30px 15%;

  .welcome-left {
    position: relative;
    min-width: 250px;
    width: 250px;
    min-height: 250px;
    height: 250px;
    text-align: center;

    .welcome-title {
      font-size: 22px;
      font-weight: bold;
      display: inline-block;
      margin-top: 20px;
    }

    .welcome-message {
      font-size: 18px;
      display: inline-block;
      margin: 20px;
    }

    .welcome-btn {
      margin-top: 10px;
    }
  }

  .welcome-right {
    width: 900px;
    min-width: 900px;
    // margin-left: 40px;
  }
}

.el-carousel__item:nth-child(2n) {
  background-color: #99a9bf;
}

.el-carousel__item:nth-child(2n + 1) {
  background-color: #d3dce6;
}
</style>
