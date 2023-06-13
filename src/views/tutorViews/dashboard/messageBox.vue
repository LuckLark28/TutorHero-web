<template>
  <div>
    <el-card style="margin-top: 2rem" :body-style="{ padding: '0' }">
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

:deep(.el-card__header) {
  padding: 10px 10px 10px 20px;
}
:deep(.el-card-body)  {
  padding: 0;
}
</style>
