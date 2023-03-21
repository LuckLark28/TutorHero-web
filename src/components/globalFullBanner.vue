<template>
  <div style="width: 80rem; margin: 1.8rem auto;">
      <el-carousel trigger="click" style="margin: 3rem 0">
        <el-carousel-item v-for="item in 4" :key="item">
          <el-image
            style="width: 80rem; height: 20rem;"
            src="/src/assets/home/banner.svg"
          />
        </el-carousel-item>
      </el-carousel>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'globalFullBanner',
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less">

</style>
