import type { RouteRecordRaw } from 'vue-router'

const chatRoomRoutes: RouteRecordRaw[] = [
  {
    path: '/chatroom',
    name: 'chatroom',
    component: () => import('@/views/sharedViews/chatroom/index.vue'),
    meta: {
      title: '聊天消息',
      needAuth: false
    }
  }
]

export default chatRoomRoutes
