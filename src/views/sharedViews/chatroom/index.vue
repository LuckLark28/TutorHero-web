<template>
  <div>
    <tutorGlobalHeader v-if="userInfo.isTutor" />
    <customerGlobalHeader v-else />
    <el-card class="chatroom-card">
      <div class="chatroom-card__main">
        <el-row>
          <el-col style="height: 100%" :span="5">
            <div class="chatroom-card__title-height" style="border-right: 1px solid #ccc"></div>
            <div class="chatroom-card__left_list">
              <el-scrollbar :noresize="true">
                <div class="chatroom-card-item" v-for="item in chatroomItems" :key="item.nickname">
                  <el-image :src="item.avatar" :size="40" class="chatroom-card-item__avatar" />
                  <div class="chatroom-card-item__info">
                    <div style="display: flex; justify-content: space-between">
                      <span class="chatroom-card-item__nickname">{{ item.nickname }}</span>
                      <span class="chatroom-card-item__time">{{ item.time }}</span>
                    </div>
                    <div class="chatroom-card-item__message">
                      <span>
                        {{ stringEllipsis(item.message, 25) }}
                      </span>
                    </div>
                  </div>
                </div>
              </el-scrollbar>
            </div>
          </el-col>
          <el-col :span="14">
            <div class="chatroom-card__title chatroom-card__title-height">
              <div class="current-user-nickname">{{ currentUserInfo.nickname }}</div>
              <span class="current-user-last-login">上次登录: {{ currentUserInfo.lastLogin }}</span>
              <el-divider direction="vertical" />
              <span class="current-user-last-login">当地时间: {{ currentUserInfo.localTime }}</span>
            </div>
            <div class="chatroom-main__content">
              <div class="message-area"></div>
              <advancedInput
                class="sending-area"
                :input-rows="3"
                current-user-uuid="123"
                target-user-uuid="123"
                :allow-customer-offer="true"
              />
            </div>
          </el-col>
          <el-col :span="5">
            <div class="chatroom-card__title-height" style="border-bottom: 1px solid #ccc"></div>
            <div class="chatroom-card-right">
              <div v-if="!currentUserInfo.isTutor">
                <div class="about-customer">
                  <div class="chatroom-card-title">关于苏雪</div>
                  <p>所在国家: {{ currentUserInfo.country }}</p>
                </div>
                <div class="history-order">
                  <div class="chatroom-card-title">与 ta 成交过的订单</div>
                </div>
              </div>
              <div v-else>
                <div class="about-tutor">
                  <div class="chatroom-card-title">关于苏雪</div>
                  <p>学历: {{ currentUserInfo.eductionBackgroud }}</p>
                  <p>tutor 等级: {{ currentUserInfo.level }}</p>
                  <p>平均回复时间: {{ currentUserInfo.averageRepondTime }}</p>
                  <p>综合评价: {{ currentUserInfo.rate }}</p>
                </div>

                <div class="recommend">
                  <div class="recommend__title">你可能感兴趣</div>
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

import customerGlobalHeader from '@/views/customerViews/components/globalHeader.vue'
import tutorGlobalHeader from '@/views/tutorViews/components/globalHeader.vue'
import { useLoginStore } from '@/store'
import { getAssetsFile, stringEllipsis } from '@/utils'
import advancedInput from '../../../components/advancedInput.vue'

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

// TODO-API
const currentUserInfo = ref({
  nickname: '苏雪',
  lastLogin: '11小时前',
  localTime: '2021-04-23 11:00:00',
  eductionBackgroud: '本科',
  level: 1,
  averageRepondTime: '1小时',
  rate: 4.5,
  isTutor: false,
  country: '中国'
})

// TODO-API
const chatroomItems = ref<
  {
    avatar: string
    nickname: string
    time: number
    message: string
  }[]
>([])

for (let i = 0; i < 20; i++) {
  chatroomItems.value.push({
    avatar: getAssetsFile('home/banner.svg'),
    nickname: 'Nickname',
    time: 1682243654346,
    message: '这是一条消息，请注意查收, 这是一条系统通知，请注意查收'
  })
}
</script>

<style scoped lang="less">
.chatroom-card {
  width: 80%;
  margin: 1rem auto;
  .chatroom-card__title {
    padding-left: 1rem;
    background-color: #f2f2f2;
    border-bottom: 1px solid #ccc;
    border-left: 1px solid #ccc inset;
    .current-user-nickname {
      font-size: 1.2rem;
      font-weight: bold;
      padding: 0.5rem 0;
    }
    .current-user-last-login {
      font-size: 0.8rem;
      color: var(--el-text-color-primary);
    }
  }
  .chatroom-card__title-height {
    height: 4rem;
  }
}

.chatroom-card__main {
  width: 100%;
  border: 1px solid #ccc;
  background-color: #f2f2f2;
  .chatroom-card__left_list {
    border-right: 1px solid #ccc;
    height: 48rem;
    .chatroom-card-item {
      display: flex;
      width: 100%;
      height: 4rem;
      border-top: 1px solid #ccc;
      border-bottom: 1px solid #ccc;
      background-color: #fff;

      .chatroom-card-item__avatar {
        width: 3rem;
        height: 3rem;
        margin: auto 10px;
      }
      .chatroom-card-item__info {
        width: 70%;
        height: 3rem;
        margin: auto 0;
        margin-right: 1rem;
        .chatroom-card-item__nickname {
          font-size: 1rem;
          font-weight: bold;
        }
        .chatroom-card-item__time {
          line-height: 1rem;
          font-size: 0.8rem;
          color: var(--el-color-info);
          justify-self: right;
        }
        .chatroom-card-item__message {
          word-wrap: break-word;
          line-height: 1rem;
          font-size: 0.8rem;
          color: var(--el-color-info-dark-2);
        }
      }
    }
  }
  .chatroom-main__content {
    position: relative;
    border-right: 1px solid #ccc;
    height: 48rem;
    .message-area {
      width: 100%;
    }
    .sending-area {
      width: 100%;
      position: absolute;
      bottom: 0;
    }
  }

  .chatroom-card-right {
    height: 48rem;
    border-left: 1px solid #ccc;
    .chatroom-card-title {
      font-size: 1rem;
      font-weight: bold;
      padding: 1rem 0;
    }
    .about-customer {
      padding-left: 1rem;
      border-bottom: 1px solid #ccc;
    }
    .history-order {
      padding-left: 1rem;
    }
    .about-tutor {
      padding-left: 1rem;
      height: 16rem;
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
}
</style>
