<template>
  <div class="worth-trust">
    <div class="worth-trust-content">
      <el-row style="padding-top: 10px">
        <el-col :span="8">
          <div style="font-size: 28px; font-weight: bold; padding-top: 20px">
            30000+ 信任且满意的学生
          </div>
        </el-col>
        <el-col :span="16">
          <el-scrollbar>
            <div class="scrollbar-flex-content" style="display: flex">
              <p v-for="item in 50" :key="item" class="scrollbar-demo-item">
                <el-image :src="'src/assets/home/logo-university-of-manchester.png'" />
              </p>
            </div>
          </el-scrollbar>
        </el-col>
      </el-row>
    </div>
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
  background-color: white;
  height: 150px;
  padding-top: 20px;
  .worth-trust-content {
    padding: 0 15%;
    height: 100%;
    vertical-align: middle;
  }
}

.scrollbar-demo-item {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 10px;
  text-align: center;
  border-radius: 4px;
}
</style>
