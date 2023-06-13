<template>
  <div>
    <el-descriptions direction="vertical" :column="2" size="large" border>
      <el-descriptions-item label="商品" width="60%" :span="2" align="center">
        {{ customOffer.serviceGoodsName }}
      </el-descriptions-item>
      <el-descriptions-item label="交付日期" align="center">
        <span>{{ tsToStr(customOffer.timeToDeliver) }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="修改次数" align="center">
        <span v-if="customOffer.extraFields?.revisionTimes">
          {{ customOffer.extraFields?.revisionTimes }} 次
        </span>
      </el-descriptions-item>
      <el-descriptions-item label="申请国家" align="center">
        <span v-if="customOffer.extraFields?.country">
          {{ customOffer.extraFields.country }}
        </span>
      </el-descriptions-item>
      <el-descriptions-item label="专业方向" align="center">
        <span v-if="customOffer.extraFields?.degree">
          {{ customOffer.extraFields.degree }}
        </span>
      </el-descriptions-item>
      <el-descriptions-item label="服务包括" align="center">
        <div style="display: flex; flex-wrap: wrap">
          <el-tag v-for="(tag, index) in renderExtraFields(customOffer.extraFields!)" :key="index">
            {{ tag }}
          </el-tag>
          <!-- <div v-for="(value, key) in customOffer.extraFields" :key="key">
            <el-tag
              v-if="PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) && value != 0"
              style="margin: 0.25rem 0.5rem 0.25rem 0"
            >
              <div
                style="margin-left: 0.3rem"
                v-if="EXTRA_FIELD_IN_NUMBER.indexOf(key as unknown as string) !== -1"
              >
                {{ value + ' ' + PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) }}
              </div>
              <div style="margin-left: 0.3rem" v-else>
                {{ PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) }}
              </div>
            </el-tag>
          </div> -->
        </div>
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import type { CustomOffer } from '@/model'
import { tsToStr, renderPriceExtraFields } from '@/utils'

const props = defineProps({
  customOffer: {
    type: Object as PropType<CustomOffer>,
    required: true
  }
})

const renderExtraFields = renderPriceExtraFields(props.customOffer.businessType)
</script>

<style scoped lang="less"></style>
