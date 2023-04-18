<template>
  <div>
    <el-result
      icon="success"
      title="保存成功！"
      sub-title="是否要立即上架该商品?"
    >
      <template #extra>
        <el-button size="large" @click="backToHome">返回主页</el-button>
        <el-button size="large" type="primary" @click="publishService">立即上架</el-button>
      </template>
    </el-result>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import { useServiceStore } from '@/store'
import { servicePublishGoods } from '@/api'
import { responseUnwrapper } from '@/utils';
import { ElMessage } from 'element-plus';

const serviceStore = useServiceStore()

const router = useRouter()

const backToHome = () => {
  router.push('/tutor/dashboard')
}

const publishService = () => {
  servicePublishGoods(serviceStore.serviceGoodsId).then(res => {
    const data = responseUnwrapper(res)
    if (data) {
      ElMessage.success('启动上架成功, 等待审核！')
    }
  })
}
</script>

<style scoped lang="less"></style>
