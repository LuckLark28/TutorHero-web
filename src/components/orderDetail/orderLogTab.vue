<template>
  <div>
    <el-card>
      <div>
        {{ headerMessage.messageHeader }}
      </div>
      {{ headerMessage.message }}
    </el-card>
    <el-card style="margin-top: 1rem;">
      <el-timeline style="padding-inline-start: 1rem;">
        <el-timeline-item :timestamp="day.date" placement="top" v-for="(day, index) in timelineData" :key="index">
          <div v-for="(activity, index2) in day.activities" :key="index2">
            <el-collapse v-if="activity.activityContent">
              <el-collapse-item>
                <template #title>
                  <el-icon class="activity-icon" color="green">
                    <Message v-if="activity.meta === 'message'" />
                    <Flag v-else-if="activity.meta === 'orderStarted'" />
                  </el-icon>
                  {{ activity.activityTitle }}
                </template>
                {{ activity.activityContent }}
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-else class="el-collapse-item__header">
              <el-icon class="activity-icon" color="green">
                <Document v-if="activity.meta === 'orderPlaced'" />
                <Flag v-else-if="activity.meta === 'orderStarted'" />
              </el-icon>
              <span>{{ activity.activityTitle }}</span>
            </el-collapse>
          </div>
        </el-timeline-item>
      </el-timeline>
      <el-divider />
      <advancedInput v-model="inputValue" />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import advancedInput from './advancedInput.vue'

const headerMessage = {
  messageHeader: '用户第一次来到 TutorHeroes！',
  message: '交付完美的服务，带来真正的价值，用户下次还会选择你!'
}

const timelineData = ref([
  {
    date: '2018-04-12',
    activities: [{
      time: '2018-04-12 20:46',
      activityTitle: 'wangyg 成功下单',
      meta: 'orderPlaced'
    }, {
      time: '2018-04-12 20:46',
      activityTitle: '订单开始',
      meta: 'orderStarted'
    }, {
      time: '2018-04-12 20:46',
      activityTitle: 'wangyg 是第一次来到 TutorHeroes, 请确定你们同频噢',
      activityContent: '有一个好印象往往可以得到高评分和更多的复购订单。快去和同学确定好辅导需求，了解完备再开始噢！',
      meta: 'offcial'
    }, {
      time: '2018-04-12 20:46',
      activityTitle: '你发了一条消息',
      activityContent: '你好，我正在做，预计明天可以给',
      meta: 'message'
    }]
  }, {
    date: '2018-04-14',
    activities: [{
      time: '2018-04-12 20:46',
      activityTitle: 'wangyg 发了一条消息',
      activityContent: '你好，我正在做，预计明天可以给',
      meta: 'message'
    }, {
      time: '2018-04-12 20:46',
      activityTitle: 'wangyg 是第一次来到 TutorHeroes, 请确定你们同频噢',
      activityContent: '有一个好印象往往可以得到高评分和更多的复购订单。快去和同学确定好辅导需求，了解完备再开始噢！',
      meta: 'offcial'
    }, {
      time: '2018-04-12 20:46',
      activityTitle: '你发了一条消息',
      activityContent: '你好，我正在做，预计明天可以给',
      meta: 'message'
    }]
  }

])

const inputValue = ref('')

</script>

<style scoped lang="less">

</style>
