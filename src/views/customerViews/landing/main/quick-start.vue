<template>
  <div class="quick-start">
    <div class="quick-start-content">
      <!-- <el-row style="height: 100%">
        <el-col :span="11" :offset="3">
          <div class="quick-start-shadow"></div>
          <el-space
            direction="vertical"
            alignment="start"
            :size="20"
            style="margin-top: 2rem; margin-left: 2rem"
          >
            <el-space wrap :size="20">
              <el-card class="quick-start-card">
                <div>1</div>
                输入需求
              </el-card>
              <el-card class="quick-start-card">
                <div>2</div>
                检索tutor
              </el-card>
            </el-space>
            <el-space wrap :size="20">
              <el-card class="quick-start-card">
                <div>3</div>
                免费沟通
              </el-card>
              <el-card class="quick-start-card">
                <div>4</div>
                开始辅导
              </el-card>
            </el-space>
          </el-space>
        </el-col>
        <el-col :span="9" style="height: 100%; vertical-align: middle">
          <div class="right-title">从 4 个简单步骤开始</div>
          <div class="right-content">2 分钟就可以收到回复！</div>
        </el-col>
      </el-row> -->
      <el-row class="quick-start-step" ref="step1">
        <transition name="left-to-right">
          <el-col :span="12" style="text-align: center;" v-show="step1Visible">
            <el-image
              style="border-radius: 10px; width: 60%; box-shadow: 0 0 0 1px var(--el-input-border-color, var(--el-border-color));"
              :src="getAssetsFile('home/publishDemand.png')"
              fit="cover"
            />
          </el-col>
        </transition>
        <transition name="right-to-left">
          <el-col :span="10" v-show="step1Visible">
            <div>
              <div class="right-title" style="margin-top: 8rem;">第一步，发布你的学业需求</div>
              <div class="right-content">2 分钟发布你的需求，让有能力的 tutor 主动来找你！</div>
            </div>
          </el-col>
        </transition>
      </el-row>
      <el-row class="quick-start-step" ref="step2">
        <transition name="left-to-right">
          <el-col :span="9" :offset="3" v-show="step2Visible">
            <div class="right-title" style="margin-top: 8rem;">第二步，等待 tutor 竞价</div>
            <div class="right-content">30 分钟内找到能够帮你解决需求的人！竞价逻辑，只选对的，不选贵的！</div>
          </el-col>
        </transition>
        <transition name="right-to-left">
          <el-col :span="12" style="text-align: center;" v-show="step2Visible">
            <el-image
              style="border-radius: 10px; width: 60%; box-shadow: 0 0 0 1px var(--el-input-border-color, var(--el-border-color));"
              :src="getAssetsFile('home/demand-quote.png')"
            />
          </el-col>
        </transition>
      </el-row>
      <el-row class="quick-start-step" ref="step3">
        <transition name="left-to-right" v-show="step3Visible">
          <el-col :span="12" style="text-align: center;">
            <el-image
              style="border-radius: 10px; width: 60%; box-shadow: 0 0 0 1px var(--el-input-border-color, var(--el-border-color));"
              :src="getAssetsFile('home/chatroom.png')"
            />
          </el-col>
        </transition>
        <transition name="right-to-left">
          <el-col :span="9" v-show="step3Visible">
            <div class="right-title" style="margin-top: 5rem;">第三步，直接跟 tutor 沟通</div>
            <div class="right-content">杜绝中间商，tutor 数据透明，沟通效率倍增，选择权在自己，辅导价格自己谈！</div>
          </el-col>
        </transition>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { currencyStrFormat, getAssetsFile } from '@/utils';
import { useElementVisibility } from '@vueuse/core'

const step1 = ref()
const step1Visible = useElementVisibility(step1)
const step2 = ref()
const step2Visible = useElementVisibility(step2)
const step3 = ref()
const step3Visible = useElementVisibility(step3)
// const step1Visible = ref(false)
console.log(step1Visible.value);
// setTimeout(() => {
//   step1Visible.value = true
// }, 1000)


</script>

<style scoped lang="less">
.quick-start {
  position: relative;
  // padding-top: 3rem;
  // box-shadow: 0 2px 5px gray inset;
  background-color: white;
  // height: 25rem;
  .quick-start-content {
    width: 80%;
    margin: 0 auto;
    // .quick-start-shadow {
    //   position: absolute;
    //   width: 20rem;
    //   height: 20rem;
    //   background-color: lightgray;
    //   border-radius: 10px;
    // }
    // .quick-start-card {
    //   width: 10rem;
    //   height: 10rem;
    //   border-radius: 10px;
    //   z-index: 9;
    //   font-size: 1.4rem;
    // }
    .quick-start-step {
      position: relative;
      margin: 2rem 0;
      height: 387.36px;
    }
  }
}
.right-title {
  font-size: 2rem;
  font-weight: bold;
  margin: 2rem 0;
}
.right-content {
  font-size: 1.4rem;
  margin-top: 1rem;
}

.left-to-right-enter-from,
.left-to-right-leave-to {
  transform: translateX(-100%);
}

.left-to-right-enter-to,
.left-to-right-leave-from {
  transform: translateX(0);
}

.left-to-right-enter-active,
.left-to-right-leave-active {
  transition: all .5s;
}

.right-to-left-enter-from,
.right-to-left-leave-to {
  transform: translateX(100%);
}

.right-to-left-enter-to,
.right-to-left-leave-from {
  transform: translateX(0);
}

.right-to-left-enter-active,
.right-to-left-leave-active {
  transition: all .5s;
}

</style>
