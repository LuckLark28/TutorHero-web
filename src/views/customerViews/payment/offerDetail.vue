<template>
  <div>
    <el-descriptions direction="vertical" :column="2" size="large" border>
      <el-descriptions-item label="商品" width="60%" :span="2" align="center">
        {{ customOffer.serviceGoodsBasicInfo?.title }}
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
          <el-tag
            v-for="(tag, index) in renderExtraFields(customOffer.extraFields!)"
            :key="index"
            style="margin: 5px"
          >
            {{ tag }}
          </el-tag>
        </div>
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue';
import type { CustomOffer } from '@/model';
import { tsToStr, renderPriceExtraFields } from '@/utils';

const props = defineProps({
  customOffer: {
    type: Object as PropType<CustomOffer>,
    required: true,
  },
})

const renderExtraFields = renderPriceExtraFields(props.customOffer.businessType)


</script>

<style scoped lang="less">

</style>
