<template>
  <div class="student-feedback">
    <div class="student-feedback-content">
      <h1 class="title">学生的评价</h1>
      <el-row>
        <el-col :span="10" :offset="1">
          <el-card>
            <el-container>
              <el-header height="180px">
                <el-image style="width: 160px" :src="'src/assets/home/banner.svg'"></el-image>
              </el-header>
              <el-main>
                <span
                  >使用Lorem
                  Ipsum的意义在于，它或多或少具有字母的正态分布，而不是使用“这里的内容，这里的内容”，使其看起来像可读的英语。使用Lorem
                  Ipsum的意义在于，它或多或少具有字母的正态分布，而不是使用“这里的内容，这里的内容”，使其看起来像可读的英语。</span
                >
              </el-main>
              <el-footer height="100px">
                <h1>Carrie</h1>
                <h3>曼彻斯特大学</h3>
              </el-footer>
            </el-container>
          </el-card>
        </el-col>
        <el-col :span="10" :offset="2">
          <el-card>
            <el-container>
              <el-header height="100px">
                <el-image style="width: 100px" :src="'src/assets/home/banner.svg'"></el-image>
              </el-header>
              <el-main>
                <span
                  >使用Lorem
                  Ipsum的意义在于，它或多或少具有字母的正态分布，而不是使用“这里的内容，这里的内容”，使其看起来像可读的英语。使用Lorem
                  Ipsum的意义在于，它或多或少具有字母的正态分布，而不是使用“这里的内容，这里的内容”，使其看起来像可读的英语。</span
                >
              </el-main>
              <el-footer height="80px">
                <h2>Carrie</h2>
                <h4>曼彻斯特大学</h4>
              </el-footer>
            </el-container>
          </el-card>
          <el-card style="margin-top: 20px">
            <el-container>
              <el-header height="100px">
                <el-image style="width: 100px" :src="'src/assets/home/banner.svg'"></el-image>
              </el-header>
              <el-main>
                <span
                  >使用Lorem
                  Ipsum的意义在于，它或多或少具有字母的正态分布，而不是使用“这里的内容，这里的内容”，使其看起来像可读的英语。使用Lorem
                  Ipsum的意义在于，它或多或少具有字母的正态分布，而不是使用“这里的内容，这里的内容”，使其看起来像可读的英语。</span
                >
              </el-main>
              <el-footer height="80px">
                <h2>Carrie</h2>
                <h4>曼彻斯特大学</h4>
              </el-footer>
            </el-container>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'StudentFeedback',
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less">
.student-feedback {
  background-color: white;
  padding: 50px 0 50px 0;
  .student-feedback-content {
    padding: 0 15%;
    .title {
      text-align: center;
      margin-bottom: 50px;
    }
  }
}
</style>
