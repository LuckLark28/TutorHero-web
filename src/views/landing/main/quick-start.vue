<template>
  <div class="quick-start">
    <div class="quick-start-content">
      <div class="quick-start-shadow"></div>
      <el-row>
        <el-col :span="11" :offset="1">
          <el-space direction="vertical" alignment="start" :size="20">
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
        <el-col :span="12">
          <h1>从 4 个简单步骤开始</h1>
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
  padding-top: 40px;
  box-shadow: 0 2px 5px gray inset;
  background-color: white;
  height: 400px;
  .quick-start-content {
    padding: 20px 20%;
    .quick-start-shadow {
      position: absolute;
      left: 20%;
      top: 40px;
      width: 300px;
      height: 300px;
      background-color: lightgray;
      border-radius: 10px;
    }
    .quick-start-card {
      width: 150px;
      height: 150px;
    }
  }
}
</style>
