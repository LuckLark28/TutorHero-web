<template>
  <div>
    <div style="display: flex; justify-content: space-between" v-if="!onlyView">
      <span class="title">服务套餐 & 价格</span>
      <div style="height: 32px; line-height: 32px">
        <span style="font-weight: bold; margin-right: 1rem">更多套餐</span>
        <el-switch v-model="isMorePackage" />
      </div>
    </div>
    <el-divider v-if="!onlyView" />
    <div>
      <div style="width: 100%; position: relative">
        <el-row :gutter="10">
          <el-col :span="6">
            <div class="row-title"></div>
            <!-- <div class="row-title">套餐名称</div> -->
            <div class="row-title" style="height: 73px">套餐介绍</div>
            <div class="row-title">交付时间</div>
            <div v-if="basicInfo.businessType === '课程辅导'">
              <div class="row-title">课时数</div>
              <div class="row-title">是否包括回放</div>
              <div class="row-title">小问题免费答疑</div>
              <div class="row-title">定制化备课</div>
              <div class="row-title">可讲解习题</div>
            </div>
            <div v-else-if="basicInfo.businessType === '留学申请'">
              <div class="row-title">
                PS
                <el-tooltip
                  class="box-item"
                  effect="dark"
                  content="PS: Personal Statement"
                  placement="top-start"
                >
                  <el-icon><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="row-title">
                CV/Resume
                <el-tooltip
                  class="box-item"
                  effect="dark"
                  content="CV: curriculum vitae"
                  placement="top-start"
                >
                  <el-icon><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="row-title">
                RL
                <el-tooltip
                  class="box-item"
                  effect="dark"
                  content="RL: Recommendation Letter"
                  placement="top-start"
                >
                  <el-icon><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="row-title">
                RP
                <el-tooltip
                  class="box-item"
                  effect="dark"
                  content="RP: Research Proposal"
                  placement="top-start"
                >
                  <el-icon><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="row-title">提供初稿</div>
              <div class="row-title">修改次数</div>
              <div class="row-title">申请国家</div>
              <div class="row-title">申请学历</div>
            </div>
            <div v-else-if="basicInfo.businessType === '作业辅导'">
              <div class="row-title">提供原稿</div>
              <div class="row-title">
                提供讲解
                <el-tooltip
                  class="box-item"
                  effect="dark"
                  content="必须可以提供讲解噢～"
                  placement="bottom"
                >
                  <el-icon><QuestionFilled /></el-icon>
                </el-tooltip>
              </div>
              <div class="row-title">作业数量</div>
              <div class="row-title">修改次数</div>
            </div>
            <div class="row-title">价格</div>
          </el-col>
          <el-col :span="6">
            <div class="simple-package">
              <priceColumn
                ref="basicRef"
                @has-changed="handleHasChanged"
                :data="onlyView ? propPricePackages?.basic : pricePackage.basic"
                :title="'基础套餐'"
                :business-type="onlyView ? propBusinessType : basicInfo.businessType"
                :only-view="onlyView"
              />
            </div>
          </el-col>
          <el-col :span="6">
            <div class="simple-package">
              <priceColumn
                @has-changed="handleHasChanged"
                :data="onlyView ? propPricePackages?.standard : pricePackage.standard"
                ref="standardRef"
                :title="'标准套餐'"
                :business-type="onlyView ? propBusinessType : basicInfo.businessType"
                :only-view="onlyView"
              />
            </div>
          </el-col>
          <el-col :span="6">
            <div class="simple-package">
              <priceColumn
                @has-changed="handleHasChanged"
                :data="onlyView ? propPricePackages?.premium : pricePackage.premium"
                ref="premiumRef"
                :title="'高级套餐'"
                :business-type="onlyView ? propBusinessType : basicInfo.businessType"
                :only-view="onlyView"
              />
            </div>
          </el-col>
        </el-row>
        <div class="cover-up" v-if="!isMorePackage">
          <div class="cover-up__inner">
            <el-button type="primary" size="large" @click="isMorePackage = true"
              >解锁更多套餐</el-button
            >
          </div>
        </div>
      </div>
      <div style="display: flex; justify-content: space-between; margin-top: 1rem">
        <el-button size="large" @click="handleLastStep">上一步</el-button>
        <el-button size="large" type="primary" @click="saveAndNextStep">下一步</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue'
import { useCreateServiceStore } from '@/store'
import { storeToRefs } from 'pinia'
import type { ServicePricePakcages } from '@/model/service'
import priceColumn from './components/priceColumn.vue'

const props = defineProps({
  // 当有 onlyView 的时候，price 报价的数据是从 props 传入的
  // 同时所有的数据都不可修改, 只可以选择对应的 package
  onlyView: {
    type: Boolean,
    default: false
  },
  propBusinessType: {
    type: String,
    default: ''
  },
  propPricePackages: {
    type: Object as PropType<ServicePricePakcages>
  }
})

const emits = defineEmits(['handleNextStep', 'hasChanged'])

const createsServiceStore = useCreateServiceStore()
const { basicInfo, pricePackage } = storeToRefs(createsServiceStore)

const isMorePackage = ref(props.onlyView)
if (pricePackage.value.standard != undefined) {
  isMorePackage.value = true
}

const basicRef = ref()
const standardRef = ref()
const premiumRef = ref()

const saveAndNextStep = () => {
  if (isMorePackage.value) {
    Promise.all([
      basicRef.value.validateForm(),
      standardRef.value.validateForm(),
      premiumRef.value.validateForm()
    ]).then((valid) => {
      if (valid[0] && valid[1] && valid[2]) {
        const payload = {
          basic: basicRef.value.form,
          standard: standardRef.value.form,
          premium: premiumRef.value.form
        }
        console.log(payload);
        createsServiceStore.setPricePackage(payload)
        emits('hasChanged', false)
        emits('handleNextStep', 2)
      }
    })
  } else {
    basicRef.value
      .validateForm()
      .then((valid: boolean) => {
        if (valid) {
          const payload = { basic: basicRef.value.form }
          console.log(payload);
          createsServiceStore.setPricePackage(payload)
          emits('hasChanged', false)
          emits('handleNextStep', 2)
        }
      })
      .catch(() => {})
  }
}

const handleHasChanged = (hasChanged: boolean) => {
  emits('hasChanged', hasChanged)
}

const handleLastStep = () => {
  emits('handleNextStep', 0)
}
</script>

<style scoped lang="less">
.title {
  font-size: 1.3rem;
  font-weight: bold;
  margin-right: 1rem;
}
.row-title {
  text-align: center;
  height: 40px;
  // line-height: 40px;
  margin-bottom: 18px;
}
.col-title {
  height: 3rem;
  line-height: 3rem;
  text-align: center;
  font-size: 1.2rem;
  font-weight: bold;
}

.col-field {
  width: 100%;
}

.cover-up {
  position: absolute;
  right: 0;
  top: 0;
  width: 50%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
  border-radius: 1rem;
  .cover-up__inner {
    width: 100%;
    display: flex;
    justify-content: space-around;
    margin-top: 50%;
  }
}
</style>
