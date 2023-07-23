<template>
  <div>
    <!-- <div class="bread-crumb">
      <el-breadcrumb :separator-icon="ArrowRight" style="font-size: 1rem">
        <el-breadcrumb-item
          :to="{ path: item.path }"
          v-for="(item, index) in breadScrumb"
          :key="index"
        >
          {{ item.name }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div> -->
    <h2 style="margin-top: 0">
      {{ serviceGoods.title }}
    </h2>
    <div class="tutor-info">
      <el-space :size="10">
        <el-avatar
          :src="tutor?.avatar"
          fit="fill"
          style="cursor: pointer"
          @click="handleTutorClick"
        />
        <span class="tutor-nickname" style="cursor: pointer" @click="handleTutorClick">{{
          tutor?.nickname
        }}</span>
        <!-- <el-divider direction="vertical" /> -->
        <!-- <div class="tutor-rank">{{ tutor && tutor.level }}</div> -->
        <el-divider direction="vertical" v-if="tutorStatisticsInfo" />
        <div style="height: 100%; vertical-align: middle" v-if="tutorStatisticsInfo">
          <el-rate
            :model-value="tutorStatisticsInfo.averageRate"
            disabled
            text-color="#ff9900"
            :score-template="`{value} (${tutorStatisticsInfo.rateCount})`"
            show-score
            v-if="tutorStatisticsInfo.rateCount > 0"
          />
          <el-tag v-else>暂无评价</el-tag>
        </div>
      </el-space>
    </div>
    <div class="goods-image">
      <el-image
        class="main-image"
        :src="serviceGoods.images[mainImageIndex]"
        :preview-src-list="serviceGoods.images"
      />
      <el-scrollbar class="lazy-container">
        <div style="display: flex">
          <p
            v-for="(url, index) in serviceGoods.images"
            :key="index"
            class="preview-item"
            @mouseenter="changeMainImage(index)"
          >
            <el-image class="image-preview" :src="serviceGoods.images[index]" />
          </p>
        </div>
      </el-scrollbar>
    </div>
    <div class="service-description" id="service-description">
      <h2>关于这个学术服务</h2>
      <el-card shadow="never" style="line-height: 1.4rem;">
        <div v-html="serviceGoods.description"></div>
      </el-card>
    </div>
    <div class="about-tutor">
      <h2>关于这个 tutor</h2>
      <div class="about-tutor__title">
        <el-avatar
          :src="tutor?.avatar"
          style="cursor: pointer"
          :size="90"
          @click="handleTutorClick"
        />
        <div class="about-tutor__title__nickname">
          <div style="margin: 0.7rem 0">
            {{ tutor?.nickname }}
          </div>
          <el-button size="large" type="primary">联系我</el-button>
        </div>
      </div>
      <el-card class="about-tutor__content">
        <el-row>
          <el-col :span="12">
            <span class="tutor-item-label">最高学历: </span>
            <p class="tutor-item-value">
              {{ tutorEducation?.universityBasicInfo.chineseName }} -
              {{ tutorEducation && tutorEducation.degree }} -
              {{ tutorEducation && tutorEducation.endTime * 1000 > Date.now() ? '在读' : '毕业' }}
            </p>
          </el-col>
          <el-col :span="12">
            <span class="tutor-item-label">TutorHero 注册时间: </span>
            <p class="tutor-item-value">
              {{ tutor && tsToStr(tutor.timeCreated).substring(0, 7) }}
            </p>
          </el-col>
          <el-col :span="12">
            <span class="tutor-item-label">可使用语言: </span>
            <p class="tutor-item-value">{{ tutor?.languages!.join(', ') }}</p>
          </el-col>
          <el-col :span="12">
            <span class="tutor-item-label">订单按时交付率: </span>
            <p class="tutor-item-value" v-if="tutorStatisticsInfo?.deliverOnTimeRate">
              {{ tutorStatisticsInfo && tutorStatisticsInfo.deliverOnTimeRate }}
            </p>
            <p v-else>暂无数据</p>
          </el-col>
        </el-row>
        <el-divider style="margin: 0px 0 20px" />
        <p style="white-space: pre-wrap; line-height: 24px">{{ tutor?.biography }}</p>
      </el-card>
    </div>
    <div class="case-gallery" v-if="cases.length > 0">
      <h2>案例 Sample</h2>
      <el-card>
        <div style="display: flex;">
          <caseCard v-for="item in cases" :key="item.id" :item="item" />
        </div>
      </el-card>
    </div>
    <div class="service-reviews" v-if="serviceRateStatistics">
      <h2>{{ serviceRateStatistics.totalRateCount }} 条评论</h2>
      <el-row v-if="serviceRateStatistics.totalRateCount > 0">
        <el-col :span="12">
          <el-form label-width="5rem" label-position="left">
            <el-form-item v-for="(cnt, index) in serviceRateStatistics.rateCountList" :key="index">
              <template #label>
                <span style="font-size: 1.2rem; font-weight: bold"
                  >{{ 5 - index }} {{ index !== 4 ? 'Stars' : 'Star' }}</span
                >
              </template>
              <el-progress
                :text-inside="true"
                :stroke-width="22"
                :percentage="(cnt / serviceRateStatistics.totalRateCount) * 100"
                status="warning"
                style="display: inline-block; width: 15rem"
              >
                {{ cnt }}
              </el-progress>
            </el-form-item>
          </el-form>
        </el-col>
        <el-col :span="12" class="review-breakdown">
          <el-form label-width="150px" label-position="left">
            <el-form-item>
              <template #label>
                <span style="font-size: 1.2rem; font-weight: 600">综合评分</span>
              </template>
              <el-rate
                :model-value="Number(serviceRateStatistics.averageRate)"
                disabled
                show-score
                text-color="#ff9900"
                score-template="{value}"
              />
            </el-form-item>
          </el-form>
          <el-divider style="margin: 10px 0" />
          <div style="font-size: 1.2rem; font-weight: 600; margin: 1rem 0">评分拆解</div>
          <el-form label-width="150px" label-position="left">
            <el-form-item
              v-for="(v, index) in serviceRateStatistics.breakdownRateList"
              :key="index"
            >
              <template #label>
                <span style="font-size: 1rem">{{ generalRateBreakDownMap[index] }}</span>
              </template>
              <el-rate
                :model-value="Number(v)"
                disabled
                show-score
                text-color="#ff9900"
                score-template="{value}"
              />
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
      <div v-for="(review, index) in rates" :key="index">
        <el-divider />
        <el-row class="review-user-info">
          <el-col :span="2">
            <el-avatar
              :size="50"
              :src="
                review.customerInfo.avatar === ''
                  ? getAssetsFile('globalStatic/default-avatar.png')
                  : review.customerInfo.avatar
              "
            />
          </el-col>
          <el-col :span="21">
            <div class="review-user-nickname">
              <span>{{ review.customerInfo.nickname }}</span>
            </div>
            <el-rate
              :model-value="review.rateType === RateTypeEnum.FIRST ? review.score : 5"
              disabled
              show-score
              text-color="#ff9900"
              :score-template="'{value} | ' + tsToStr(review.timeCreated)"
            />
            <!-- <div class="review-user-from">{{ review.customerInfo.country }}</div> -->
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="2"></el-col>
          <el-col :span="21">
            <!-- <el-rate
              v-model="review.score"
              disabled
              show-score
              text-color="#ff9900"
              :score-template="'{value} | ' + tsToStr(review.timeCreated)"
            /> -->
            <div class="review-comment" v-if="review.rateType === RateTypeEnum.FIRST">
              {{ review.content === '' ? '该用户没有填写文字评价' : review.content }}
            </div>
            <div class="review-comment" v-else>用户未按时填写评价，系统默认好评</div>
            <el-image
              style="width: 120px; height: 120px; border: lightgray solid 1px"
              fit="contain"
              v-for="item in review.images"
              :src="item"
              :key="item"
            />
            <div
              style="display: flex; margin-top: 1rem"
              v-if="review.rateType === RateTypeEnum.SECOND"
            >
              <el-avatar
                :size="45"
                :src="
                  review.customerInfo.avatar === ''
                    ? getAssetsFile('globalStatic/default-avatar.png')
                    : review.customerInfo.avatar
                "
              />
              <div style="margin-left: 0.5rem">
                <div>
                  {{ review.customerInfo.nickname }}
                  <el-tag type="danger">买家追评</el-tag>
                </div>
                <el-rate
                  v-model="review.score"
                  disabled
                  show-score
                  text-color="#ff9900"
                  :score-template="'{value} | ' + tsToStr(review.timeUpdated)"
                />
                <div class="review-comment">
                  {{ review.content === '' ? '该用户没有填写文字评价' : review.content }}
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <el-button
        link
        @click="getRatePage"
        v-if="serviceRateStatistics && serviceRateStatistics?.totalRateCount > rates.length"
        >+ 查看更多</el-button
      >
      <div>
        <h2>相关标签</h2>
        <el-tag
          v-for="(tag, index) in serviceGoods.searchTags"
          :key="index"
          class="service-tag"
          size="large"
        >
          {{ tag }}
        </el-tag>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue'
import type {
  Service,
  BreadScrumb,
  CourseCategory,
  Tutor,
  TutorEducation,
  OrderRate,
  ServiceRateStatistics,
  TutorStatisticsInfo,
Case
} from '@/model'
import { SERVICE_TYPE_URL_MAP, RateTypeEnum, SERVICE_TYPE_NUMBER_MAP } from '@/constants'
// import { ArrowRight } from '@element-plus/icons-vue'
import { lowerCase } from 'lodash'
import { getAssetsFile, responseUnwrapper, tsToStr } from '@/utils'
import {
  tutorGetProfile,
  tutorGetTutorHighestEducation,
  serviceGetServiceRateStatistics,
  rateGetRatePage,
  tutorGetTutorStatistics,
  caseGetPageByTutorId,
} from '@/api'
import caseCard from './caseCard.vue'

const props = defineProps({
  serviceGoods: {
    type: Object as PropType<Service>,
    required: true
  }
})

const tutor = ref<Tutor>()
const tutorEducation = ref<TutorEducation>()
// 获取 tutor 的信息
tutorGetProfile(props.serviceGoods.tutorId).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    tutor.value = data
  }
})
tutorGetTutorHighestEducation(props.serviceGoods.tutorId).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorEducation.value = data
  }
})

const breadScrumb = ref<BreadScrumb[]>([
  {
    name: props.serviceGoods.businessType,
    path: SERVICE_TYPE_URL_MAP[props.serviceGoods.businessType]
  }
])
const getCourseCategoryFullPath = (courseCategory: CourseCategory): string => {
  let fullPath = ''
  if (courseCategory.parent) {
    fullPath =
      getCourseCategoryFullPath(courseCategory.parent) +
      '/' +
      lowerCase(courseCategory.englishName).split(' ').join('_')
  } else {
    fullPath = lowerCase(courseCategory.englishName).split(' ').join('_')
  }
  breadScrumb.value.push({
    name: courseCategory.chineseName,
    path: `${SERVICE_TYPE_URL_MAP[props.serviceGoods.businessType]}/${fullPath}`
  })
  return fullPath
}
getCourseCategoryFullPath(props.serviceGoods.courseCategory!)
breadScrumb.value.push({
  name: '当前位置',
  path: ''
})

const mainImageIndex = ref(0)
const changeMainImage = (index: number) => {
  mainImageIndex.value = index
}

const tutorStatisticsInfo = ref<TutorStatisticsInfo>()
tutorGetTutorStatistics(props.serviceGoods.tutorId).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorStatisticsInfo.value = data
  }
})

// 案例相关
const cases = ref<Case[]>([])
caseGetPageByTutorId(1, 4, {
  businessType: SERVICE_TYPE_NUMBER_MAP[props.serviceGoods.businessType],
  tutorId: props.serviceGoods.tutorId,
}).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    cases.value = data.list
  }
})
// const caseManageStore = useCaseManageStore()
// caseManageStore.loadTableData({
//   businessType: SERVICE_TYPE_NUMBER_MAP[props.serviceGoods.businessType],
// })

// 评论相关
const generalRateBreakDownMap = ['tutor 沟通很顺畅', '服务与描述一致', '会推荐给朋友']

const serviceRateStatistics = ref<ServiceRateStatistics>()
serviceGetServiceRateStatistics(props.serviceGoods.id).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    serviceRateStatistics.value = data
  }
})

let ratePage = 1
const rates = ref<OrderRate[]>([])
const getRatePage = () => {
  rateGetRatePage(props.serviceGoods.id, ratePage, 5).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      rates.value.push(...data.list)
    }
  })
  ratePage++
}
getRatePage()

const handleTutorClick = () => {
  window.open(`/account/profile/${tutor.value?.id}`)
}
</script>

<style scoped lang="less">
.tutor-info {
  .avatar {
    width: 2rem;
  }
  .tutor-nickname {
    font-size: 1.2rem;
    font-weight: bold;
  }
  .tutor-rank {
    font-size: 1rem;
    color: orange;
  }
  :deep(.el-rate) {
    --el-rate-icon-size: 1.2rem;
    --el-rate-text-color: #f7ba2a;
    --el-rate-font-size: 1rem;
  }
}
.goods-image {
  margin-top: 1rem;
  .main-image {
    // width: 45rem;
    // height: 25rem;
    border: solid 1px black;
  }

  .lazy-container {
    margin-top: 0.5rem;
    .preview-item {
      margin-block-start: 0;
      margin-block-end: 0;
      cursor: pointer;
    }
    .image-preview {
      width: 8.1rem;
      height: 4.5rem;
      border: solid 1px black;
      margin-right: 0.5rem;
    }
  }
}

.service-description {
  margin: 2rem 0;
}

.service-reviews {
  margin: 2rem 0;
  .review-user-info {
    display: flex;
    .review-user-nickname {
      font-size: 1rem;
      font-weight: bold;
    }
    .review-user-from {
      font-size: 0.9rem;
      padding-top: 0.3rem;
      color: orange;
    }
  }
  .review-breakdown {
    :deep(.el-rate) {
      --el-rate-icon-size: 1.3rem;
      --el-rate-text-color: #f7ba2a;
      --el-rate-font-size: 1.1rem;
    }
  }
  .review-comment {
    margin: 0.5rem 0;
    font-size: 0.9rem;
    line-height: 1rem;
    color: var(--el-color-info-dark-2);
  }
}
.about-tutor {
  .about-tutor__title {
    display: flex;
    .about-tutor__title__nickname {
      font-weight: bold;
      font-size: 1.4rem;
      margin-left: 1rem;
    }
  }
  .about-tutor__content {
    // width: 80%;
    margin-top: 1rem;
    .tutor-item-label {
      color: var(--el-color-info-dark-2);
    }
    .tutor-item-value {
      font-weight: bold;
    }
  }
}
.service-tag {
  margin: 0 3px;
}

/* table 样式 */
:deep(table) {
  border-top: 1px solid #ccc;
  border-left: 1px solid #ccc;
}
:deep(table td),
:deep(table th) {
  border-bottom: 1px solid #ccc;
  border-right: 1px solid #ccc;
  padding: 3px 5px;
}
:deep(table th) {
  border-bottom: 1px solid #ccc;
  text-align: center;
}
/* blockquote 样式 */
:deep(blockquote) {
  display: block;
  border-left: 8px solid #d0e5f2;
  padding: 5px 10px;
  margin: 10px 0;
  line-height: 1.4;
  font-size: 100%;
  background-color: #f1f1f1;
}
/* code 样式 */
:deep(code) {
  display: inline-block;
  *display: inline;
  *zoom: 1;
  background-color: #f1f1f1;
  border-radius: 3px;
  padding: 3px 5px;
  margin: 0 3px;
}
:deep(pre code) {
  display: block;
}
/* ul ol 样式 */
:deep(ul),
:deep(ol) {
  margin: 10px 0 10px 10px;
}
</style>
