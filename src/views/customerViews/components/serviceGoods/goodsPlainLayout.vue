<template>
  <div>
    <div style="display: flex; justify-content: space-between">
      <div class="header">
        {{ title }}
      </div>
      <textActionButton
        style="font-size: 1.2rem"
        type="primary"
        :underline="false"
        @click="handleViewMore"
      >
        查看更多
      </textActionButton>
    </div>
    <div
      style="display: flex; justify-content: space-between; flex-wrap: wrap"
      v-if="services.length > 0"
    >
      <serviceGood
        class="service-goods"
        v-for="(item, index) in services"
        :key="index"
        :serviceGood="item"
      />
    </div>
    <el-empty v-else description="暂无数据" />
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import serviceGood from './serviceGood.vue'
import type { ServiceBasicInfo } from '@/model'
import { useRouter } from 'vue-router'
import textActionButton from '@/components/textActionButton.vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  courseCategoryId: {
    type: String,
    required: true
  },
  services: {
    type: Array as PropType<ServiceBasicInfo[]>,
    required: true
  }
})

const router = useRouter()
const handleViewMore = () => {
  router.push(`${router.currentRoute.value.path}/${props.courseCategoryId}`)
}
</script>

<style scoped lang="less">
.header {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 2rem;
  margin-top: 2rem;
}
.service-goods {
  margin-right: 1rem;
}
</style>
