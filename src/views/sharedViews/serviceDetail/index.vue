<template>
  <div>
    <tutorGlobalHeader v-if="userInfo.isTutor" />
    <customerGlobalHeader v-else />
    <!-- <navigator /> -->
    <div class="wrapper">
      <el-skeleton v-if="loading" :rows="10" animated style="margin-top: 2rem">
        <template #template>
          <div style="display: flex; justify-content: space-between; margin-top: 2rem">
            <div class="left">
              <el-skeleton-item variant="image" style="width: 40.5rem; height: 18rem" />
              <div style="padding: 1rem 0 0" v-for="item in 5" :key="item">
                <el-skeleton-item variant="h1" />
              </div>
            </div>
            <div class="right">
              <el-skeleton-item variant="rect" style="width: 100%; height: 20rem" />
              <div style="padding: 1rem 0 0" v-for="item in 1" :key="item">
                <el-skeleton-item variant="h1" style="height: 5rem" />
              </div>
            </div>
          </div>
        </template>
      </el-skeleton>
      <div v-else style="display: flex; justify-content: space-between; margin-top: 2rem">
        <div class="left">
          <serviceDetail v-if="serviceGoods.title" :service-goods="serviceGoods" />
        </div>
        <div class="right">
          <pricePackage
            v-if="serviceGoods.pricePackages.basic.name"
            :price-pakcages="serviceGoods.pricePackages"
            style="position: sticky; top: 2rem"
          />
        </div>
      </div>
    </div>
    <globalFooter />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useLoginStore } from '@/store'
import customerGlobalHeader from '@/views/customerViews/components/globalHeader.vue'
import tutorGlobalHeader from '@/views/tutorViews/components/globalHeader.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import type { Service } from '@/model'
import { useRouter } from 'vue-router'
import { serviceGetServiceGoods } from '@/api'
import serviceDetail from './serviceDetail.vue'
import pricePackage from './pricePackage.vue'
// import navigator from './navigator.vue'

const router = useRouter()

const serviceGoodsId = router.currentRoute.value.params.id as string

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo

const serviceGoods = ref<Service>({
  id: '',
  title: '',
  description: '',
  pricePackages: {
    basic: {
      name: '',
      price: '',
      detail: '',
      deliveryTime: ''
    }
  },
  images: [],
  averageRate: 0,
  rateCount: 0,
  businessType: '',
  tutorBasicInfo: {
    id: '',
    avatar: '',
    nickname: '',
    level: 0,
    country: ''
  },
  searchTags: []
})

const loading = ref(true)
serviceGetServiceGoods(serviceGoodsId).then((res) => {
  const data = res.data
  if (data) {
    serviceGoods.value = data
    loading.value = false
    console.log(data)
  }
})
</script>

<style scoped lang="less">
.wrapper {
  width: 70%;
  margin: 0 auto;
  margin-bottom: 2rem;
  position: relative;
}
.left {
  width: 60%;
}
.right {
  width: 35%;
  .tutor-info {
    display: flex;
    padding: 0.7rem 1.4rem;
    .avatar {
      width: 5rem;
    }
    .tutor-nickname {
      font-size: 1.5rem;
      font-weight: bold;
    }
    .tutor-rank {
      font-size: 1.2rem;
      color: orange;
    }
  }
  .tutor-detail {
    height: 30rem;
    border-radius: 10px;
    border: solid 1px black;
    padding: 5%;

    .top-label {
      font-size: 1rem;
      color: gray;
    }
    .top-value {
      font-size: 1rem;
      font-weight: bold;
    }
  }
}
</style>
