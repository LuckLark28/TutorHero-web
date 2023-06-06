<template>
  <div>
    <el-card>
      <div class="block-title">我的案例库</div>
      <el-image
        v-for="(item, index) in cases"
        :key="index"
        :src="item.images[0]"
        style="width: 150px; margin: 10px"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ServiceCase } from '@/model'
import { getAssetsFile } from '@/utils'

const cases = ref<ServiceCase[]>([
  {
    id: '1',
    serviceId: '',
    title: '',
    description: '',
    images: [getAssetsFile('home/banner.svg')]
  },
  {
    id: '1',
    serviceId: '',
    title: '',
    description: '',
    images: [getAssetsFile('home/banner.svg')]
  }
])
</script>

<style scoped lang="less">
.block-title {
  font-size: 1.3rem;
  font-weight: bold;
}
</style>
