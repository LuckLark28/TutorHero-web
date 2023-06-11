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
                    <p
                      v-for="key in businessTypeExtraFieldsMap[businessType]"
                      :key="key"
                      :class="activateExtraFieldClass(item[key as keyof SingleServicePricePackage])"
                    >
                      <template
                        v-if="EXTRA_FIELD_IN_NUMBER.indexOf(key) !== -1 && Number(item[key as keyof SingleServicePricePackage]) > 0"
                      >
                        <el-icon><Check /></el-icon>
                        <span class="extra-field">
                          {{ item[key as keyof SingleServicePricePackage] }}
                          {{ PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) }}
                        </span>
                      </template>
                      <template v-else-if="EXTRA_FIELD_IN_NUMBER.indexOf(key) === -1 && activateExtraFieldClass(item[key as keyof SingleServicePricePackage]) === 'active-extra-field'">
                        <el-icon><Check /></el-icon>
                        <span class="extra-field">
                          {{ PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) }}
                        </span>
                      </template>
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
import {
  PRICE_PACKAGE_EXTRA_FIELD_MAP,
  EXTRA_FIELD_IN_NUMBER,
  APPLICATION_EXTRA_FIELDS,
  TUTORIAL_EXTRA_FIELDS,
  HOMEWORK_EXTRA_FIELDS
} from '@/constants'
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

const businessTypeExtraFieldsMap = {
  留学申请: APPLICATION_EXTRA_FIELDS,
  课程辅导: TUTORIAL_EXTRA_FIELDS,
  作业辅导: HOMEWORK_EXTRA_FIELDS
}

const activateExtraFieldClass = (value: any) => {
  return value && value !== false && value !== 0 ? 'active-extra-field' : 'inactive-extra-field'
}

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
