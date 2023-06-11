<template>
  <div>
    <div v-if="serviceGoodsList.length > 0">
      <div class="title">
        {{ currentProfileUserId === loginStore.userInfo.id ? '我' : 'ta ' }}的服务商品
      </div>
      <serviceGood
        class="service-card"
        v-for="item in serviceGoodsList"
        :key="item.id"
        :service-good="item"
      />
    </div>
    <el-empty v-else>
      <el-button
        type="primary"
        size="large"
        v-if="currentProfileUserId === loginStore.userInfo.id && !loginStore.userInfo.isTutor"
        @click="$router.push('/become-tutor')"
        >成为 TutorHero</el-button
      >
      <el-button
        type="primary"
        size="large"
        v-if="currentProfileUserId === loginStore.userInfo.id && loginStore.userInfo.isTutor"
        @click="$router.push('/tutor/service-goods')"
      >
        查看我的商品
      </el-button>
      <el-button
        type="warning"
        size="large"
        v-if="currentProfileUserId === loginStore.userInfo.id && loginStore.userInfo.isTutor"
        @click="$router.push('/tutor/publish-service')"
      >
        发布服务商品
      </el-button>
    </el-empty>
  </div>
</template>

<script setup lang="ts">
import type { ServiceBasicInfo } from '@/model'
import serviceGood from '@/views/customerViews/components/serviceGoods/serviceGood.vue'
import { useLoginStore } from '@/store'

const loginStore = useLoginStore()

defineProps({
  serviceGoodsList: {
    type: Array<ServiceBasicInfo>,
    required: true
  },
  currentProfileUserId: {
    type: String,
    required: true
  }
})
</script>

<style scoped lang="less">
.title {
  font-weight: bold;
  font-size: 1.5rem;
}
.service-card {
  display: inline-block;
  margin-top: 1rem;
  margin-right: 0.4rem;
}
</style>
