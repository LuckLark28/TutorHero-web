<template>
  <div>
    <el-popover class="order-detail-value" trigger="click">
      <template #reference>
        <div style="display: flex;">
          <el-image style="width: 1.8rem; cursor: pointer;" :src="user?.avatar" />
          <el-button link type="primary" style="font-size: .9rem;">{{ user?.nickname }}</el-button>
        </div>
        <slot name="popover-content"></slot>
      </template>
    </el-popover>
  </div>
</template>

<script setup lang="ts">
import { ref, defineProps } from 'vue';
import type { User } from '@/dao'

const props = defineProps({
  userUuid: {
    type: String,
    required: true,
  }
})


// TODO - 通过 userUuid 去拿到用户数据
const user = ref<User>()

user.value = {
  userUuid: 'abc',
  nickname: 'online_user',
  avatar: '/src/assets/home/banner.svg',
  isTutor: false,
  biography: ''
}



</script>

<style scoped lang="less">

</style>
