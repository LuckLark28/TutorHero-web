<template>
  <div>
    <tutorGlobalHeader v-if="userInfo.isTutor" />
    <customerGlobalHeader v-else />
    <div class="wrapper">
      <div style="display: flex; justify-content: space-between; margin-top: 2rem">
        <div class="left">
          <serviceDetail v-if="serviceGoods.title" :service-goods="serviceGoods" />
        </div>
        <div class="right">
          <pricePackage
            v-if="serviceGoods.pricePackages.basic.name"
            :price-pakcages="serviceGoods.pricePackages"
            style="position: sticky; top: 2rem;"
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
serviceGetServiceGoods(serviceGoodsId).then((res) => {
  const data = res.data
  if (data) {
    serviceGoods.value = data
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
