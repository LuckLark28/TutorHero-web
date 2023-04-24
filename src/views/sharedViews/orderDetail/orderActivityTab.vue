<template>
  <div>
    <el-alert :type="headerMessage.messageType" :closable="false">
      <template #title>
        <span style="font-size: 1rem">{{ headerMessage.messageHeader }}</span>
      </template>
      <span style="font-size: 1rem">
        {{ headerMessage.message }}
      </span>
    </el-alert>
    <el-card style="margin-top: 1rem">
      <el-timeline style="padding-inline-start: 1rem">
        <el-timeline-item
          :timestamp="day.date"
          placement="top"
          v-for="(day, index) in timelineData"
          :key="index"
        >
          <div v-for="(activity, index2) in day.activities" :key="index2">
            <el-collapse :model-value="'1'" v-if="activity.activityMeta === ActivityMeta.MESSAGE">
              <el-collapse-item name="1">
                <template #title>
                  <div class="icon-wrapper">
                    <el-image
                      :src="
                        targetUser.userId === activity.messageSenderUuid
                          ? targetUser.avatar
                          : userInfo.avatar
                      "
                    />
                  </div>
                  <span
                    style="color: var(--el-color-primary); margin-right: 0.5rem"
                    v-if="targetUser.userId === activity.messageSenderUuid"
                  >
                    {{ targetUser.nickname }}
                  </span>
                  <span v-else>你</span>
                  发了一条消息
                  <span style="color: var(--el-color-info); margin-left: 2rem">{{
                    activity.datetime
                  }}</span>
                </template>
                <span class="activity-content">{{ activity.activityContent }}</span>
              </el-collapse-item>
            </el-collapse>
            <el-collapse
              v-else-if="activity.activityMeta === ActivityMeta.VIDEO_CALL"
              :model-value="'1'"
            >
              <el-collapse-item name="1">
                <template #title>
                  <div class="icon-wrapper">
                    <el-icon class="activity-icon" color="var(--el-color-primary)">
                      <el-icon><VideoCamera /></el-icon>
                    </el-icon>
                  </div>
                  <span
                    style="color: gray; margin-right: 0.5rem"
                    v-if="targetUser.userId === activity.messageSenderUuid"
                  >
                    你收到一个视频会议邀请
                  </span>
                  <span v-else>你发起了一个视频会议邀请</span>
                  <span style="color: var(--el-color-info); margin-left: 2rem">{{
                    activity.datetime
                  }}</span>
                </template>
                <el-card>
                  <template #header>
                    <div style="display: flex; justify-content: space-between">
                      <span class="activity-content">
                        视频会议已结束 | 时长: {{ activity.meetingRecord!.duration }}
                      </span>
                      <el-button
                        @click="watchPlayBack(activity.meetingRecord!.playbackUrl)"
                        type="primary"
                        >查看回放</el-button
                      >
                    </div>
                  </template>
                  <div>该回放录屏将会保存 90 天！</div>
                  <span style="color: var(--el-color-info-light-3)"
                    >这次会议进展如何？您是否有什么问题？</span
                  >
                  <TextActionButton>报告问题</TextActionButton>
                </el-card>
              </el-collapse-item>
            </el-collapse>
            <el-collapse v-else-if="activity.activityMeta === ActivityMeta.DELIVERY">
              <el-collapse-item name="1">
                <template #title>
                  <div class="icon-wrapper">
                    <el-icon class="activity-icon" color="var(--el-color-primary)">
                      <el-icon><Present /></el-icon>
                    </el-icon>
                  </div>
                  <span
                    style="color: gray; margin-right: 0.5rem"
                    v-if="targetUser.userId === activity.messageSenderUuid"
                  >
                    你收到一次交付
                  </span>
                  <span v-else>你发起了一次交付</span>
                  <span style="color: var(--el-color-info); margin-left: 2rem">{{
                    activity.datetime
                  }}</span>
                </template>
                <orderDelivery :delivery="delivery" />
              </el-collapse-item>
            </el-collapse>
            <el-collapse
              v-else-if="
                activity.activityMeta === ActivityMeta.ORDER_PLACED ||
                activity.activityMeta === ActivityMeta.ORDER_STARTED
              "
              class="el-collapse-item__header"
            >
              <div class="icon-wrapper">
                <el-icon class="activity-icon" color="var(--el-color-primary)">
                  <Document v-if="activity.activityMeta === ActivityMeta.ORDER_PLACED" />
                  <Flag v-else-if="activity.activityMeta === ActivityMeta.ORDER_STARTED" />
                </el-icon>
              </div>
              <span
                style="color: var(--el-color-primary); margin-right: 0.5rem"
                v-if="activity.activityMeta === ActivityMeta.ORDER_PLACED"
              >
                {{ targetUser.nickname }}
              </span>
              <span>{{ activity.activityTitle }}</span>
              <span style="color: var(--el-color-info); margin-left: 2rem">{{
                activity.datetime
              }}</span>
            </el-collapse>
          </div>
        </el-timeline-item>
      </el-timeline>
      <el-divider />
      <advancedInput
        v-model="inputValue"
        :target-user-uuid="targetUser.userId"
        :current-user-uuid="userInfo.userId"
        :allow-video-meeting="true"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import advancedInput from '../../../components/advancedInput.vue'
import { type OrderTimeLineActivities, type UserDetail, ActivityMeta } from '@/model'
import TextActionButton from '@/components/textActionButton.vue'
import orderDelivery from './orderDelivery.vue'

// TODO-API 根据不同的订单状态，拿到推送不同的信息
const headerMessage = {
  messageHeader: '用户第一次来到 TutorHeroes！',
  message: '交付完美的服务，带来真正的价值，用户下次还会选择你!',
  messageType: 'success'
}

// 看 orderDetail.customerUuid 和 orderDetail.tutorId 和 当前 user 哪个吻合
// TODO-API, 请求 targetUser
const targetUser: UserDetail = {
  id: 'abc',
  nickname: 'wangyg',
  avatar: '/src/assets/home/banner.svg',
  country: '中国',
  isTutor: false
}
const userInfo: UserDetail = {
  id: 'tutor',
  nickname: 'online-tutor',
  avatar: '/src/assets/home/banner.svg',
  country: '中国',
  isTutor: false
}

// TODO-API 当前订单的 activity 记录
const timelineData = ref<OrderTimeLineActivities[]>([
  {
    date: '2018-04-12',
    activities: [
      {
        datetime: '2018-04-12 20:46',
        activityTitle: '成功下单',
        activityMeta: ActivityMeta.ORDER_PLACED
      },
      {
        datetime: '2018-04-12 20:46',
        activityTitle: '订单开始',
        activityMeta: ActivityMeta.ORDER_STARTED
      },
      {
        datetime: '2018-04-12 20:46',
        activityTitle: '你发了一条消息',
        activityContent: '你好，我正在做，预计明天可以给',
        activityMeta: ActivityMeta.MESSAGE,
        messageSenderUuid: 'abc'
      }
    ]
  },
  {
    date: '2018-04-12',
    activities: [
      {
        datetime: '2018-04-12 20:46',
        activityTitle: '成功下单',
        activityMeta: ActivityMeta.ORDER_PLACED
      },
      {
        datetime: '2018-04-12 20:46',
        activityTitle: '订单开始',
        activityMeta: ActivityMeta.ORDER_STARTED
      },
      {
        datetime: '2018-04-12 20:46',
        activityTitle: '你发了一条消息',
        activityContent: '你好，我正在做，预计明天可以给',
        activityMeta: ActivityMeta.MESSAGE
      },
      {
        datetime: '2018-04-12 20:46',
        activityTitle: '你完成一次交付',
        activityContent: '这是完整的交付内容',
        activityMeta: ActivityMeta.VIDEO_CALL,
        meetingRecord: {
          duration: '1h 32min',
          playbackUrl: '/'
        }
      },
      {
        datetime: '2018-04-12 20:46',
        activityTitle: '你完成一次交付',
        activityContent: '这是完整的交付内容',
        activityMeta: ActivityMeta.DELIVERY,
        deliveryUuid: 'abc'
      }
    ]
  }
])

// TODO-API 请求所有的 delivery，然后跟做成 deliveryUuid 为 key 的map
const delivery = ref({
  deliveryIndex: 2,
  deliveryUuid: '123',
  orderId: '123',
  attachments: [
    {
      fileName: 'test1.pdf',
      filePath: '/src/assets/service.jpg'
    },
    {
      fileName: 'test1.pdf',
      filePath:
        'https://shadow.elemecdn.com/app/element/hamburger.9cf7b091-55e9-11e9-a976-7f4d0b07eef6.png'
    }
  ],
  timeDeliveredStr: '2023-04-02 18:32',
  deliveryMessage: 'abc'
})

const watchPlayBack = (playbackUrl: string) => {
  window.open(playbackUrl)
}

const inputValue = ref('')
</script>

<style scoped lang="less">
.activity-content {
  font-size: 1rem;
}

.icon-wrapper {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 2rem;
  background-color: var(--el-color-primary-light-9);
  margin-right: 0.5rem;
}
.activity-icon {
  font-size: 1.5rem;
  width: 2.5rem;
  height: 2.5rem;
  align-self: auto;
}
:deep(.el-collapse-item__header) {
  height: 60px;
}
</style>
