<template>
  <div class="worth-trust">
    <el-row>
      <el-col :span="8">
        <div style="font-size: 2rem; font-weight: bold; margin-top: 4rem;">
          30000+ 信任且满意的学生
        </div>
      </el-col>
      <el-col :span="16">
        <el-scrollbar style="margin-top: 2rem;">
          <div style="display: flex">
            <p v-for="item in 50" :key="item" class="scrollbar-demo-item">
              <el-image
                style="width: 13rem;"
                :src="'src/assets/home/logo-university-of-manchester.png'"
              />
            </p>
          </div>
        </el-scrollbar>
      </el-col>
    </el-row>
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
  width: 80rem;
  height: 10rem;
  margin: auto;
}

.scrollbar-demo-item {
  flex-shrink: 0;
  margin: 10px;
}
</style>
