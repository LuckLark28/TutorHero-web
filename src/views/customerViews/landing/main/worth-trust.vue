<template>
  <div class="worth-trust">
    <!-- <el-row>
      <el-col :span="12">
        <el-scrollbar style="margin-top: 2rem">
          <div style="display: flex">
            <p v-for="item in 50" :key="item" class="scrollbar-demo-item">
              <el-image
                style="width: 13rem"
                :src="'src/assets/home/logo-university-of-manchester.png'"
              />
            </p>
          </div>
        </el-scrollbar>
      </el-col>
      <el-col :span="12">
      </el-col>
    </el-row> -->
    <h1 style="font-size: 2rem; font-weight: bold; margin-top: 4rem; text-align: center;">
      已有 30000+ 位同学被 TutorHero 守护
    </h1>
    <h2 style="text-align: center;">
      只需 3 步，妈妈再也不用担心我的学习！
    </h2>
    <!-- <el-row>
      <el-col :span="10" :offset="1">
        <el-alert title="success alert" type="success" effect="dark" />
      </el-col>
      <el-col :span="10" :offset="2">
        <el-alert title="success alert" type="success" effect="dark" />
      </el-col>
    </el-row> -->

  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'WorthTrust',
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less">
.worth-trust {
  width: 80%;
  height: 10rem;
  margin: auto;
}

.scrollbar-demo-item {
  flex-shrink: 0;
  margin: 10px;
}
</style>
