<template>
  <div @click="handleTutorClick" class="user-info">
    <el-avatar
      :src="avatar"
      fit="fill"
      class="avatar"
    />
    <div class="user-nickname" style="cursor: pointer">
      {{ nickname }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps({
  avatar: {
    type: String,
    required: true,
  },
  nickname: {
    type: String,
    required: true,
  },
  userId: {
    type: String,
  },
  handleTutorClick: {
    type: Function,
    default: () => {
      return () => { }
    }
  },
})

</script>

<style scoped lang="less">
.user-info {
  display: flex;
  .avatar {
    cursor: pointer;
    min-width: 1.5rem;
  }
  .user-nickname {
    font-size: 1.2rem;
    line-height: 1.5rem;
    margin-left: .5rem;
  }
}
</style>
