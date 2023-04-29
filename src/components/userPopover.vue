<template>
  <div>
    <el-popover class="order-detail-value" trigger="click">
      <template #reference>
        <div style="display: flex">
          <el-image style="width: 1.8rem; cursor: pointer" :src="user?.avatar" />
          <el-button link type="primary" style="font-size: 0.9rem">{{ user?.nickname }}</el-button>
        </div>
        <slot name="popover-content"></slot>
      </template>
    </el-popover>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { UserDetail } from '@/model'
import { getAssetsFile } from '@/utils'

const props = defineProps({
  userId: {
    type: String,
    required: true
  }
})

// TODO - 通过 userId 去拿到用户数据
const user = ref<UserDetail>()

user.value = {
  id: '123',
  nickname: 'online_user',
  avatar: getAssetsFile('home/banner.svg'),
  isTutor: false,
  country: '中国'
}
</script>

<style scoped lang="less"></style>
