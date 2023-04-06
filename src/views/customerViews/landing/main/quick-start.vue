<template>
  <div class="quick-start">
    <div class="quick-start-content">
      <el-row style="height: 100%">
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
                直接沟通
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
      </el-row>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'QuickStart',
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less">
.quick-start {
  position: relative;
  padding-top: 3rem;
  box-shadow: 0 2px 5px gray inset;
  background-color: white;
  height: 25rem;
  .quick-start-content {
    width: 80rem;
    margin: 0 auto;
    .quick-start-shadow {
      position: absolute;
      width: 20rem;
      height: 20rem;
      background-color: lightgray;
      border-radius: 10px;
    }
    .quick-start-card {
      width: 10rem;
      height: 10rem;
      border-radius: 10px;
      z-index: 9;
      font-size: 1.4rem;
    }
  }
}
.right-title {
  font-size: 2rem;
  font-weight: bold;
  margin-top: 4rem;
}
.right-content {
  font-size: 1.5rem;
  margin-top: 1rem;
}
</style>
