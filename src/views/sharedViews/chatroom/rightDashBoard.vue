<template>
  <div>
    <div class="for-customer">
      <div
        class="about-tutor"
        v-if="currentConversationUserInfo.id && currentConversationUserInfo.isTutor"
      >
        <div class="chatroom-card-title">
          关于
          <span class="tutor-nickname" @click="handleUserClick(currentConversationUserInfo.id)">{{
            currentConversationUserInfo.nickname
          }}</span>
        </div>
        <el-form label-width="80px" label-position="left">
          <el-form-item>
            <template #label>
              <span> 最高学历 </span>
            </template>
            <el-tooltip
              :content="`${highestEducation?.degree}-${highestEducation?.universityBasicInfo.chineseName}`"
            >
              <el-tag>
                {{
                  stringEllipsis(
                    `${highestEducation?.degree}-${highestEducation?.universityBasicInfo.chineseName}`,
                    10
                  )
                }}
              </el-tag>
            </el-tooltip>
          </el-form-item>
          <el-form-item label="所学专业">
            <el-tag>
              {{ highestEducation?.major }}
            </el-tag>
          </el-form-item>
          <el-form-item label="学历认证">
            <el-tag :type="highestEducation?.verified ? 'warning' : 'info'">
              {{ highestEducation?.verified ? '已认证' : '未认证' }}
            </el-tag>
          </el-form-item>
          <!-- <el-form-item label="Tutor 等级">
            <el-tag>{{ tutorInfo?.level }}</el-tag>
          </el-form-item> -->
          <el-form-item label="综合评价">
            <el-rate
              size="small"
              disabled
              :model-value="tutorStatisticsInfo.averageRate"
              show-score
              :score-template="'{value}'"
              v-if="tutorStatisticsInfo?.averageRate"
            />
            <el-tag v-else type="info">暂无数据</el-tag>
          </el-form-item>
        </el-form>
      </div>
      <!-- <div class="recommend">
        <div class="recommend__title">你可能感兴趣</div>
        <el-empty></el-empty>
      </div> -->
      <div class="history-order">
        <div class="chatroom-card-title">与 ta 成交过的订单</div>
        <template v-if="historyOrders.length > 0">
          <el-card
            v-for="item in historyOrders"
            :key="item.id"
            class="order-card"
            shadow="never"
            @click="handleClickOrderCard(item)"
          >
            <div style="display: flex">
              <el-image class="order-card__image" :src="item.serviceGoods?.image" />
              <div style="font-size: 15px">
                {{ stringEllipsis(item.customOffer.description, 15) }}
              </div>
            </div>
            <div class="order-card__footer">
              <el-tag>{{ item.status }}</el-tag>
              <span>{{ currencyStrFormat(item.price) }}</span>
            </div>
          </el-card>
        </template>
        <el-empty v-else></el-empty>
      </div>
    </div>
    <el-drawer
      v-if="orderDrawerVisible"
      v-model="orderDrawerVisible"
      direction="ltr"
      size="70%"
      :with-header="false"
    >
      <orderDetail />
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useIMStore } from '@/store'
import { storeToRefs } from 'pinia'
import {
  tutorGetTutorHighestEducation,
  orderGetOrderWithAsTutor,
  tutorGetTutorStatistics,
  tutorGetProfile
} from '@/api'
import type { Order, TutorEducation, TutorStatisticsInfo, Tutor } from '@/model'
import { currencyStrFormat, responseUnwrapper, stringEllipsis } from '@/utils'
import { useLoginStore, useOrderStore } from '@/store'
import orderDetail from '@/views/sharedViews/orderDetail/index.vue'

const imStore = useIMStore()
const currentConversationUserInfo = storeToRefs(imStore).currentUser

const loginStore = useLoginStore()

const highestEducation = ref<TutorEducation>()
const tutorStatisticsInfo = ref<TutorStatisticsInfo>()
const tutorInfo = ref<Tutor>()

const reloadTutorInfo = () => {
  tutorGetTutorStatistics(currentConversationUserInfo.value.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      tutorStatisticsInfo.value = data
    }
  })
  tutorGetProfile(currentConversationUserInfo.value.id).then((res) => {
    const data = responseUnwrapper(res)
    tutorInfo.value = data
  })
  tutorGetTutorHighestEducation(currentConversationUserInfo.value.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      highestEducation.value = data
    }
  })
}

const reloadHistoryOrders = () => {
  orderGetOrderWithAsTutor(currentConversationUserInfo.value.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      historyOrders.value = data
    }
  })
}

if (currentConversationUserInfo.value.isTutor) {
  reloadTutorInfo()
}

watch(currentConversationUserInfo, () => {
  if (currentConversationUserInfo.value.isTutor) {
    reloadTutorInfo()
  } else {
    highestEducation.value = undefined
    tutorStatisticsInfo.value = undefined
    tutorInfo.value = undefined
  }
  if (loginStore.currentRole === 'tutor') {
    reloadHistoryOrders()
  }
})

const historyOrders = ref<Order[]>([])
if (loginStore.currentRole === 'tutor') {
  reloadHistoryOrders()
}

const handleUserClick = (userId: string) => {
  window.open(`/account/profile/${userId}`, '_blank')
}

const orderStore = useOrderStore()
const orderDrawerVisible = ref(false)
const handleClickOrderCard = (order: Order) => {
  orderStore.setOrder(order)
  orderDrawerVisible.value = true
}
</script>

<style scoped lang="less">
.chatroom-card-title {
  font-size: 1rem;
  font-weight: bold;
  padding: 1rem 0;
  .tutor-nickname {
    text-decoration: underline;
    cursor: pointer;
  }
}
.for-customer {
  .about-tutor {
    padding-left: 1rem;
    border-bottom: 1px solid #ccc;
  }
  .recommend {
    padding-left: 1rem;
    .recommend__title {
      font-size: 1rem;
      font-weight: bold;
      padding: 1rem 0;
    }
  }
}

.history-order {
  padding-left: 1rem;
  .order-card {
    width: 95%;
    margin-bottom: 10px;
    cursor: pointer;
    .order-card__image {
      min-width: 90px;
      height: 50px;
    }
    .order-card__footer {
      margin-top: 10px;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>
