<template>
  <div>
    <el-card>
      <el-timeline style="padding-inline-start: 1rem; height: 600px; overflow-y: scroll">
        <el-timeline-item
          :timestamp="day.date"
          placement="top"
          v-for="(day, index) in orderStore.timelineActivityList"
          :key="index"
        >
          <div v-for="(activity, index2) in day.activities" :key="index2">
            <el-collapse :model-value="'1'" v-if="activity.type === ActivityType.NORMAL_MESSAGE">
              <el-collapse-item name="1">
                <template #title>
                  <div class="icon-wrapper">
                    <el-avatar
                      :src="
                        targetUser.id === activity.messageSenderId
                          ? targetUser.avatar
                          : loginStore.userInfo.avatar
                      "
                    />
                  </div>
                  <span
                    style="color: var(--el-color-primary); margin-right: 0.5rem"
                    v-if="targetUser.id === activity.messageSenderId"
                  >
                    {{ targetUser.nickname }}
                  </span>
                  <span v-else>你</span>
                  发了一条消息
                  <span style="color: var(--el-color-info); margin-left: 2rem">{{
                    tsToFamiliarStr(activity.timeCreated)
                  }}</span>
                </template>
                <span class="activity-content">{{ activity.content }}</span>
              </el-collapse-item>
            </el-collapse>
            <!-- <el-collapse v-else-if="activity.type === ActivityType.VIDEO_CALL" :model-value="'1'">
              <el-collapse-item name="1">
                <template #title>
                  <div class="icon-wrapper">
                    <el-icon class="activity-icon" color="var(--el-color-primary)">
                      <el-icon><VideoCamera /></el-icon>
                    </el-icon>
                  </div>
                  <span
                    style="color: gray; margin-right: 0.5rem"
                    v-if="targetUser.id === activity.messageSenderId"
                  >
                    你收到一个视频会议邀请
                  </span>
                  <span v-else>你发起了一个视频会议邀请</span>
                  <span style="color: var(--el-color-info); margin-left: 2rem">{{
                    tsToFamiliarStr(activity.timeCreated)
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
            </el-collapse> -->
            <el-collapse v-else-if="activity.type === ActivityType.DELIVERY">
              <el-collapse-item name="1">
                <template #title>
                  <div class="icon-wrapper">
                    <el-icon class="activity-icon" color="var(--el-color-primary)">
                      <el-icon><Present /></el-icon>
                    </el-icon>
                  </div>
                  <span
                    style="color: gray; margin-right: 0.5rem"
                    v-if="targetUser.id === activity.messageSenderId"
                  >
                    你收到一次交付
                  </span>
                  <span v-else>你发起了一次交付</span>
                  <span style="color: var(--el-color-info); margin-left: 2rem">{{
                    tsToFamiliarStr(activity.timeCreated)
                  }}</span>
                </template>
                <orderDeliveryCard
                  :delivery="activity"
                  :delivery-index="orderStore.deliveryList.indexOf(activity)"
                />
              </el-collapse-item>
            </el-collapse>
            <el-collapse
              v-else-if="
                activity.type === ActivityType.CREATED || activity.type === ActivityType.PAID
              "
              class="el-collapse-item__header"
            >
              <div class="icon-wrapper">
                <el-icon class="activity-icon" color="var(--el-color-primary)">
                  <Document v-if="activity.type === ActivityType.CREATED" />
                  <Flag v-else-if="activity.type === ActivityType.PAID" />
                </el-icon>
              </div>
              <span
                style="color: var(--el-color-primary); margin-right: 0.5rem"
                v-if="activity.type === ActivityType.CREATED"
              >
                {{ targetUser.nickname }}
              </span>
              <span>{{ activity.type }}</span>
              <span style="color: var(--el-color-info); margin-left: 2rem">{{
                tsToFamiliarStr(activity.timeCreated)
              }}</span>
            </el-collapse>
          </div>
        </el-timeline-item>
      </el-timeline>
      <el-divider />
      <advancedInput
        v-model="inputValue"
        :target-user-id="targetUser.id"
        :allow-video-meeting="false"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import advancedInput from '../../../components/advancedInput.vue'
// import TextActionButton from '@/components/textActionButton.vue'
import { tsToFamiliarStr } from '@/utils'
import { useOrderStore, useLoginStore } from '@/store'
import { ActivityType } from '@/constants/activity'
import orderDeliveryCard from './orderDeliveryCard.vue'

const orderStore = useOrderStore()
const loginStore = useLoginStore()

const targetUser = computed(() => {
  return orderStore.order.customerInfo ?? orderStore.order.tutorInfo!
})

// const watchPlayBack = (playbackUrl: string) => {
//   window.open(playbackUrl)
// }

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
:deep(.el-timeline-item__timestamp) {
  font-size: 1rem;
}
</style>
