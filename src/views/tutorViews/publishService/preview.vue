<template>
  <div>
    <el-result icon="success" title="保存草稿成功！" sub-title="是否要立即上架该商品?">
      <template #extra>
        <el-button size="large" @click="$router.push('/tutor/service-goods')"
          >查看我的商品</el-button
        >
        <el-button size="large" type="primary" @click="publishService">立即上架</el-button>
      </template>
    </el-result>
  </div>
</template>

<script setup lang="ts">
import { useCreateServiceStore } from '@/store'
import { servicePublishGoods } from '@/api'
import { responseUnwrapper } from '@/utils'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const createServiceStore = useCreateServiceStore()
const router = useRouter()

const publishService = () => {
  servicePublishGoods(createServiceStore.serviceGoodsId).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      ElMessage.success('启动上架成功, 等待审核！')
      setTimeout(() => {
        router.push('/tutor/service-goods')
      }, 800)
    }
  })
}
</script>

<style scoped lang="less"></style>
