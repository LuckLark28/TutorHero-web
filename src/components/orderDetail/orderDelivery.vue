<template>
  <div>
    <el-card v-for="(delivery, index) in deliveries" :key="index" class="deliver-card">
      <div style="display: flex; justify-content: space-between; height: 1.4rem; line-height: 1.4rem;">
        <span style="font-size: 1.4rem; font-weight: bold;">交付 #{{ deliveries.length - index }}</span>
        <span style="font-size: 1rem; color: var(--el-color-info);">{{ delivery.timeDeliveredStr }}</span>
      </div>
      <el-divider />
      <div class="deliver-message">
        <h4>交付信息:</h4>
        {{ delivery.deliveryMessage }}
      </div>
      <div class="deliver-attachments">
        <h4>相关附件:</h4>
        <el-space>
          <el-card :body-style="{ padding: '0px' }" v-for="(attachment, index) in delivery.attachments" :key="index">
            <img
              :src="attachment.src"
              class="image"
              style="width: 12rem; height: 10rem;"
            />
            <div style="display: flex; justify-content: space-between; margin: 0 2rem;">
              <span >{{ attachment.fileName }}</span>
              <el-icon><Download /></el-icon>
            </div>
          </el-card>
        </el-space>
      </div>
      <div class="deliver-videos">
        <h4>会议回放:</h4>
      </div>
      <el-divider />
      <div>
        <el-alert
          type="success"
          show-icon
          :closable="false"
        >
          <template #title>
            <span style="font-size: 1rem;">您已成功收到 tutor 的交付!</span>
          </template>
          <template #default>
            <span style="font-size: 1rem;">
              您自交付起有 14 天的时间提出疑问或修改意见。<br />
              如果没有, 订单将于 {{ formatDate(new Date(Date.parse(delivery.timeDeliveredStr) + 86400 * 14)) }} 自动完成并关闭。
            </span>
          </template>
        </el-alert>
        <div style="display: flex; justify-content: space-around; margin: 1rem 2rem;">
          <div></div>
          <div>
            <el-button type="success" size="large">我很满意, 确定完成!</el-button>
            <el-button size="large">再等等</el-button>
          </div>
        </div>
      </div>
    </el-card>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { formatDate } from '@/utils';

const deliveries = ref([{
  deliveryUuid: 'abc',
  deliveryMessage: '已经完成',
  attachments: [{
    fileName: 'test1.pdf',
    src: '/src/assets/service.jpg'
  }, {
    fileName: 'test1.pdf',
    src: 'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png'
  }],
  timeDeliveredStr: '2023-04-02 18:32'
}, {
  deliveryUuid: 'abd',
  deliveryMessage: '已经完成',
  attachments: [{
    fileName: 'test1.pdf',
    src: 'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png'
  }, {
    fileName: 'test1.pdf',
    src: 'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png'
  }],
  timeDeliveredStr: '2023-04-02 18:32'
}, ])

</script>

<style scoped lang="less">
.deliver-card {
  margin-bottom: 2rem;
}
.deliver-message {
  margin: 2rem 0 4rem 0;
}

</style>
