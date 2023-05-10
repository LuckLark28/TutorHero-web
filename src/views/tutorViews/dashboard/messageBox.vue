<template>
  <div>
    <el-card style="margin-top: 2rem" :body-style="{ padding: '0 0 0 10px' }">
      <template #header>
        <div class="chat-card-header">
          <span>聊天消息</span>
          <el-button type="primary" link @click="$router.push('/chatroom')">查看全部</el-button>
        </div>
      </template>
      <chatBoxPreviewList :show-more="false" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import chatBoxPreviewList from '@/components/globalChatBox/chatBoxPreviewList.vue'
</script>

<style scoped lang="less">
.chat-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 800;
}
.chat-room {
  display: flex;
  border-bottom: solid 1px var(--el-border-color-light);
  padding: 0.7rem 0.5rem;
  cursor: pointer;
  .chat-avatar {
    width: 3rem;
  }
  .chat-nickname {
    font-size: 1rem;
    font-weight: bold;
  }
  .chat-message {
    margin-top: 2px;
    font-size: 0.8rem;
  }
}
.chat-room:hover {
  background-color: var(--el-fill-color);
}

:deep(.el-card__header) {
  padding: 10px 10px 10px 20px;
}
</style>
