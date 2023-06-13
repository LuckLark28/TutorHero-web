<template>
  <div>
    <el-card style="position: sticky; top: 2rem">
      <div>
        <el-tabs type="border-card">
          <el-tab-pane
            :label="['基础套餐', '标准套餐', '高级套餐'][index]"
            v-for="(item, index) in packages"
            :key="index"
          >
            <div class="package-wrapper">
              <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                <span class="title">{{ item.detail }}</span>
                <span class="price">{{ currencyStrFormat(item.price) }}</span>
              </div>
              <div style="display: flex">
                <span class="field-with-icon">
                  <el-icon style="margin-right: 0.3rem"><Clock /></el-icon
                  >{{ item.deliveryTime }} 天交付
                </span>
                <span class="field-with-icon" v-if="item.revisionTimes">
                  <el-icon style="margin-right: 0.3rem"><Refresh /></el-icon
                  >{{ item.revisionTimes }} 次修改
                </span>
                <!-- <span class="field-with-icon" v-if="item.revisionTimes">
                  <el-icon style="margin-right: 0.3rem"><RefreshRight /></el-icon>无限次回放
                </span> -->
              </div>
              <div>
                <el-collapse v-model="activeCollapse">
                  <el-collapse-item apse-item title="服务包括" name="1">
                    <p v-for="key in renderPricePackageExtraFields(item)" :key="key" class="active-extra-field">
                      <el-icon><Check /></el-icon>
                      <span class="extra-field">
                        {{ key }}
                      </span>
                    </p>
                  </el-collapse-item>
                </el-collapse>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
      <div style="display: flex; justify-content: center; margin-top: 1rem">
        <el-button
          :type="isMyService ? 'warning' : 'primary'"
          size="large"
          style="width: 200px"
          @click="handleContact"
        >
          {{ isMyService ? '修改商品' : '立即联系' }}
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { PropType } from 'vue'
import type {
  ServicePricePakcages,
  SingleServicePricePackage,
  PricePackageExtraFields
} from '@/model'
import { currencyStrFormat } from '@/utils'
import { useLoginStore } from '@/store'
import { useRouter } from 'vue-router'

const router = useRouter()
const serviceGoodsId = router.currentRoute.value.params.id as string

const props = defineProps({
  pricePakcages: {
    type: Object as PropType<ServicePricePakcages>,
    required: true
  },
  businessType: {
    type: String as PropType<'课程辅导' | '留学申请' | '作业辅导'>,
    required: true
  },
  tutorId: {
    tyepe: String,
    required: true
  }
})

const activeCollapse = ref<string[]>(['1'])

const packages = ref<(SingleServicePricePackage & PricePackageExtraFields)[]>([
  props.pricePakcages.basic
])
if (props.pricePakcages.standard) {
  packages.value.push(props.pricePakcages.standard!)
  packages.value.push(props.pricePakcages.premium!)
}

const loginStore = useLoginStore()

const isMyService = computed(() => {
  return loginStore.userInfo.id === props.tutorId
})

const handleContact = () => {
  if (isMyService.value) {
    window.open('/tutor/publish-service?id=' + serviceGoodsId, '_blank')
  } else {
    if (loginStore.userInfo.id) {
      window.open(`/chatroom?with=${props.tutorId}`, '_blank')
    } else {
      loginStore.setShowLoginDialog(true)
    }
  }
}

// 右侧 price package 的渲染 extra fields
let renderPricePackageExtraFields: (item: SingleServicePricePackage) => string[]
switch (props.businessType) {
  case '留学申请':
    renderPricePackageExtraFields = (item: SingleServicePricePackage & PricePackageExtraFields) => {
      const res = []
      if (item.country?.length ?? 0 > 0) {
        res.push('可申请国家: ' + item.country!.join(', '))
      }
      if (item.degree?.length ?? 0 > 0) {
        res.push('可申请学位: ' + item.degree!.join(', '))
      }
      if (item.includingDraft) {
        res.push('提供初稿')
      }
      if (item.personalStatementCount ?? 0 > 0) {
        res.push(`${item.personalStatementCount!} 篇 Personal Statement`)
      }
      if (item.recommendLetterCount ?? 0 > 0) {
        res.push(`${item.recommendLetterCount!} 封推荐信`)
      }
      if (item.researchProposalCount ?? 0 > 0) {
        res.push(`${item.researchProposalCount!} 篇 Research Proposal`)
      }
      if (item.resumeCount ?? 0 > 0) {
        res.push(`${item.resumeCount!} 份 CV/Resume`)
      }
      return res
    }
    break
  case '课程辅导':
    renderPricePackageExtraFields = (item: SingleServicePricePackage & PricePackageExtraFields) => {
      const res = []
      if (item.lessonCount ?? 0 > 0) {
        res.push(`${item.lessonCount!} 小时课程辅导`)
      }
      if (item.includingPlayback) {
        res.push('提供课程回放')
      }
      if (item.isFreeAnswer) {
        res.push(`免费答疑`)
      }
      if (item.isCustomize) {
        res.push('定制化备课')
      }
      if (item.isExplainQuestion) {
        res.push('可以讲解习题')
      }
      return res
    }
    break
  case '作业辅导':
  renderPricePackageExtraFields = (item: SingleServicePricePackage & PricePackageExtraFields) => {
    const res = []
    if (item.homeworkCount ?? 0 > 0) {
      res.push(`${item.homeworkCount!} 份作业辅导`)
    }
    if (item.includingOriginal) {
      res.push('提供原稿')
    }
    if (item.includingTutorial) {
      res.push('提供讲解')
    }
    return res
  }
}
</script>

<style scoped lang="less">
.package-wrapper {
  padding: 1rem 1rem 0;
  .title {
    font-weight: bold;
    font-size: 1.2rem;
  }
  .price {
    font-weight: bold;
    font-size: 1.2rem;
    line-height: 1.2rem;
  }
  .detail {
    color: var(--el-text-color-regular);
  }
  .field-with-icon {
    display: flex;
    margin-right: 1rem;
  }
  .extra-field {
    margin-left: 0.3rem;
  }
  .active-extra-field {
    color: var(--el-color-primary);
  }
  .inactive-extra-field {
    color: var(--el-color-info);
  }
}

:deep(.el-tabs__nav) {
  width: 100%;
}
:deep(.el-tabs__item) {
  width: 33.4%;
  text-align: center;
}
:deep(.el-collapse) {
  margin-top: 1rem;
  border-top: none;
}
:deep(.el-collapse-item__header) {
  height: 36px;
  font-weight: bold;
  border-bottom: none;
}
:deep(.el-collapse-item__wrap) {
  border-bottom: none;
}
</style>
