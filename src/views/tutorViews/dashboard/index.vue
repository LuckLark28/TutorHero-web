<template>
  <div>
    <globalHeader />
    <el-container style="width: 80rem; margin: 0 auto">
      <el-aside width="20rem">
        <el-card :body-style="{ padding: '1rem' }" style="margin-top: 2rem;">
          <div class="tutor-info">
            <el-image class="avatar" :src="account.avatar" />
            <div style="padding-left: 1rem">
              <div class="tutor-nickname">
                <span>{{ account.nickname }}</span>
              </div>
              <div class="tutor-rank">{{ account.email }}</div>
            </div>
          </div>
          <el-divider style="margin: 1rem 0;" />
          <el-form label-width="130px" label-position="left">
            <el-form-item label="当前 tutor 等级">
              <el-tag>
                金牌 Tutor
              </el-tag>
            </el-form-item>
            <el-form-item label="整体用户评分">
              <el-rate
                :model-value="4.7"
                disabled
                show-score
                text-color="#ff9900"
                score-template="{value}"
              />
            </el-form-item>
            <el-form-item label="消息平均回复时间">
              2h
            </el-form-item>
            <el-form-item label="按时交付率">
              <el-progress
                :text-inside="true"
                :stroke-width="22"
                :percentage="100"
                status="warning"
                style="display: inline-block; width: 15rem;"
              >
                {{ 100 }}%
              </el-progress>
            </el-form-item>
            <el-form-item label="订单完成率">
              <el-progress
                :text-inside="true"
                :stroke-width="22"
                :percentage="100"
                status="warning"
                style="display: inline-block; width: 15rem;"
              >
                {{ 100 }}%
              </el-progress>
            </el-form-item>
            <el-divider style="margin: 1rem 0;" />
            <el-form-item label="本月预期收益">
              ¥2,000
            </el-form-item>
            <el-form-item label="本月到账收益">
              ¥2,000
            </el-form-item>
          </el-form>
        </el-card>
        <el-card style="margin-top: 2rem;" :body-style="{ padding: '0' }">
          <template #header>
            <div class="chat-card-header">
              <span>聊天消息</span>
              <el-button type="primary" text>查看全部</el-button>
            </div>
          </template>
          <div
            class="chat-room"
            v-for="(chat, index) in chatMessages.slice(0, 4)"
            :key="index"
            @click="toChatRoom()"
          >
            <el-image class="chat-avatar" :src="chat.avatar" />
            <div style="padding-left: 1rem">
              <div class="chat-nickname">
                <span>{{ chat.nickname }}</span>
                <span style="font-size: .8rem; color: lightgray; margin-left: 2rem;">{{ chat.chatTime }}</span>
              </div>
              <div class="chat-message">{{ stringEllipsis(chat.message, 30) }}</div>
            </div>
          </div>
        </el-card>
      </el-aside>
      <el-main width="50rem" style="padding: 0; margin: 2rem 0 0 1rem;">
        <el-card>
          <template #header>
            <div class="chat-card-header">
              <span style="font-weight: bold; font-size: 1.2rem;">{{ orderSelectorOptions[orderSelector as keyof typeof orderSelectorOptions] }}({{ dataTotalCount }})</span>
              <el-select size="large" v-model="orderSelector">
                <el-option v-for="(label, value) in orderSelectorOptions" :key="label" :label="label" :value="value" />
              </el-select>
            </div>
          </template>
          <el-table :data="tableData" :row-class-name="tableRowClassName">
            <el-table-column type="index" :index="tableIndexMethod" />
            <el-table-column prop="customerNickname" label="客户昵称">
              <template #default="scope">
              <div style="display: flex; align-items: center">
                <userPopover :user-uuid="scope.row.userUuid" />
              </div>
            </template>
            </el-table-column>
            <el-table-column prop="orderTitle" label="订单" />
            <el-table-column prop="dueDate" label="交付日期" />
            <el-table-column prop="fee" label="成交金额" />
            <el-table-column label="操作">
              <template #default="scope">
                <el-button type="primary" size="small" @click="showOrderDetailDrawer(scope.row.orderUuid)">查看详情</el-button>
              </template>
            </el-table-column>
          </el-table>
          <el-row style="margin-top: 1rem;">
            <el-col :span="12" :offset="16">
              <el-pagination
                small
                background
                layout="total, prev, pager, next"
                :total="dataTotalCount"
                :page-size="10"
                v-model:current-page="currentPage"
              />
            </el-col>
          </el-row>
        </el-card>
      </el-main>
    </el-container>
    <el-drawer
      v-model="drawerVisble"
      direction="ltr"
      size="70%"
      :with-header="false"
    >
      <orderDetail />
    </el-drawer>

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import globalHeader from '../components/globalHeader.vue';
import { stringEllipsis } from '@/utils'
import orderDetail from '@/components/orderDetail/index.vue';
import userPopover from '@/components/userPopover.vue';

const account = ref({
  avatar: '/src/assets/home/banner.svg',
  nickname: 'online_tutor',
  email: 'debug@debug.com',
  phone: '180xxxxxxx'
})

const chatMessages = ref([{
  avatar: '/src/assets/home/banner.svg',
  userUuid: '',
  nickname: 'online_tutor',
  message: '你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。',
  chatTime: '2023-03-22 20:48',
}, {
  avatar: '/src/assets/home/banner.svg',
  nickname: 'online_tutor',
  message: '你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。',
  chatTime: '2023-03-22 20:48',
}, {
  avatar: '/src/assets/home/banner.svg',
  nickname: 'online_tutor',
  message: '你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。',
  chatTime: '2023-03-22 20:48',
}, {
  avatar: '/src/assets/home/banner.svg',
  nickname: 'online_tutor',
  message: '你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。你好，这个单我可以做。',
  chatTime: '2023-03-22 20:48',
}])

const tableData = ref([{
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-31',
  fee: 2000,
}, {
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-31',
  fee: 2000,
}, {
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-22',
  fee: 2000,
}, {
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-31',
  fee: 2000,
}, {
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-31',
  fee: 2000,
}, {
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-31',
  fee: 2000,
}, {
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-22',
  fee: 2000,
}, {
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-31',
  fee: 2000,
}, {
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-31',
  fee: 2000,
}, {
  orderUuid: '123',
  userUuid: 'abc',
  customerAvatar: '/src/assets/home/banner.svg',
  customerNickname: '张三',
  orderTitle: '我可以做xxx',
  dueDate: '2023-03-31',
  fee: 2000,
}])

const dataTotalCount = 50
const currentPage = ref(1)
const pageSize = 10
const tableIndexMethod = (index: number) => {
  return (currentPage.value - 1) * pageSize + index + 1
}

const toChatRoom = () => {
  console.log("=========");
}

const orderSelector = ref<String>('processing')
const orderSelectorOptions = {
  waitingBid: '等待中标',
  voidBid: '投标失败',
  processing: '进行中订单',
  completed: '已完成订单',
  cancelled: '已退订单'
}

const tableRowClassName = ({
  row,
}: {
  row: any
  rowIndex: number
}) => {
  const dueTs = Date.parse(row.dueDate)
  if (dueTs - Date.now() <= 86400) {
    return 'danger-row'
  } else if (dueTs - Date.now() <= 86400 * 3) {
    return 'warning-row'
  }
  return ''
}

const drawerVisble = ref(true)
const showOrderDetailDrawer = (orderUuid: String) => {
  drawerVisble.value = true
}

</script>

<style scoped lang="less">
.tutor-info {
  display: flex;
  // padding: .7rem 1.4rem;
  .avatar {
    width: 3rem;
  }
  .tutor-nickname {
    font-size: 1rem;
    font-weight: bold;
  }
  .tutor-rank {
    font-size: 1rem;
    color: orange;
  }
}

.chat-room {
  display: flex;
  border-bottom: solid 1px var(--el-border-color-light);
  padding: .7rem 0.5rem;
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
    font-size: .8rem;
  }
}

.chat-room:hover {
  background-color: var(--el-fill-color);
}

:deep(.el-form-item) {
  margin-bottom: 0;
}

.chat-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

:deep(.el-table .danger-row) {
  --el-table-tr-bg-color: var(--el-color-danger-light-9);
}
:deep(.el-table .warning-row) {
  --el-table-tr-bg-color: var(--el-color-warning-light-9);
}
:deep(.el-table .success-row) {
  --el-table-tr-bg-color: var(--el-color-success-light-9);
}
</style>
