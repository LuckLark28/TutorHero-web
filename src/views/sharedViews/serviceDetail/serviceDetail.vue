<template>
  <div>
    <div class="bread-crumb">
      <el-breadcrumb :separator-icon="ArrowRight" style="font-size: 1rem">
        <el-breadcrumb-item
          :to="{ path: item.path }"
          v-for="(item, index) in breadScrumb"
          :key="index"
        >
          {{ item.name }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <h2>
      {{ serviceGoods.title }}
    </h2>
    <div class="tutor-info">
      <el-space :size="10">
        <el-avatar :src="tutor?.avatar" fit="fill" />
        <div class="tutor-nickname">
          {{ tutor?.nickname }}
        </div>
        <el-divider direction="vertical" />
        <div class="tutor-rank">{{ tutor && TUTOR_LEVEL[tutor.level] }}</div>
        <el-divider direction="vertical" />
        <div style="height: 100%; vertical-align: middle">
          <el-rate
            v-model="tutorStatisticsInfo.averageRate"
            disabled
            text-color="#ff9900"
            :score-template="'{value} (' + tutorStatisticsInfo.rateCount + ')'"
            show-score
          />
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
      <div v-html="serviceGoods.description"></div>
    </div>
    <div class="about-tutor">
      <h2>关于这个 tutor</h2>
      <div class="about-tutor__title">
        <el-avatar :src="tutor?.avatar" :size="100" />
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
              {{ tutorEducation && DEGREE_MAP[tutorEducation.degree] }} -
              {{ tutorEducation && tutorEducation.endTime * 1000 > Date.now() ? '在读' : '毕业' }}
            </p>
          </el-col>
          <el-col :span="12">
            <span class="tutor-item-label">所在国家: </span>
            <p class="tutor-item-value">{{ tutor?.country }}</p>
          </el-col>
          <el-col :span="12">
            <span class="tutor-item-label">tutor注册时间: </span>
            <p class="tutor-item-value">
              {{ tutor && tsToStr(tutor.timeCreated).substring(0, 7) }}
            </p>
          </el-col>
          <el-col :span="12">
            <span class="tutor-item-label">可使用语言: </span>
            <p class="tutor-item-value">{{ tutor?.languages!.join(', ') }}</p>
          </el-col>
          <el-col :span="12">
            <span class="tutor-item-label">平均回复时间: </span>
            <p class="tutor-item-value">中国</p>
          </el-col>
          <el-col :span="12">
            <span class="tutor-item-label">上次交付时间: </span>
            <p class="tutor-item-value">中国</p>
          </el-col>
        </el-row>
        <el-divider />
        <p>{{ tutor?.biography }}</p>
      </el-card>
    </div>
    <div class="service-reviews" v-if="serviceGoods.rateCount! > 0">
      <h2>{{ serviceGoods.rateCount }}条评论</h2>
      <el-row>
        <el-col :span="12">
          <el-form label-width="5rem" label-position="left">
            <el-form-item v-for="(cnt, index) in reviews.generalStarCount" :key="index">
              <template #label>
                <span style="font-size: 1.2rem; font-weight: bold"
                  >{{ 5 - index }} {{ index !== 4 ? 'Stars' : 'Star' }}</span
                >
              </template>
              <el-progress
                :text-inside="true"
                :stroke-width="22"
                :percentage="(cnt / reviews.reviewCount) * 100"
                status="warning"
                style="display: inline-block; width: 15rem"
              >
                {{ cnt }}
              </el-progress>
            </el-form-item>
          </el-form>
        </el-col>
        <el-col :span="12">
          <div style="font-size: 1.2rem; font-weight: 600">评分拆解</div>
          <el-form class="review-breakdown">
            <el-form-item v-for="(v, k) in reviews.generalRateBreakDown" :key="k">
              <template #label>
                <span style="font-size: 1rem">{{ generalRateBreakDownMap[k] }}</span>
              </template>
              <el-rate
                :model-value="v"
                disabled
                show-score
                text-color="#ff9900"
                score-template="{value}"
              />
            </el-form-item>
          </el-form>
        </el-col>
      </el-row>
      <div v-for="(review, index) in reviews.reviews" :key="index">
        <el-divider />
        <el-row class="review-user-info">
          <el-col :span="2">
            <el-avatar :src="review.user.avatar" />
          </el-col>
          <el-col :span="21">
            <div class="review-user-nickname">
              <span>{{ review.user.nickname }}</span>
            </div>
            <div class="review-user-from">{{ review.user.country }}</div>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="2"></el-col>
          <el-col :span="21">
            <el-rate
              v-model="review.rate"
              disabled
              show-score
              text-color="#ff9900"
              :score-template="'{value} | ' + tsToStr(review.timeCreated)"
            />
            <div class="review-comment">{{ review.comment }}</div>
          </el-col>
        </el-row>
      </div>
      <el-divider />
      <el-button link>+ 查看更多</el-button>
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
  ServiceGoodsReview,
  Tutor,
  TutorEducation
} from '@/model'
import { TUTOR_LEVEL, DEGREE_MAP } from '@/constants'
import { ArrowRight } from '@element-plus/icons-vue'
import { lowerCase } from 'lodash'
import { responseUnwrapper, tsToStr } from '@/utils'
import { tutorGetProfile, tutorGetTutorHighestEducation } from '@/api'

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
    console.log(data)
    tutor.value = data
  }
})
tutorGetTutorHighestEducation(props.serviceGoods.tutorId).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    console.log(data)
    tutorEducation.value = data
  }
})

const breadScrumb = ref<BreadScrumb[]>([
  {
    name: props.serviceGoods.businessType,
    path: 'application'
  }
])
const getCourseCategoryFullPath = (courseCategory: CourseCategory): string => {
  if (courseCategory.parent) {
    const fullPath =
      getCourseCategoryFullPath(courseCategory.parent) +
      '/' +
      lowerCase(courseCategory.englishName).split(' ').join('_')
    breadScrumb.value.push({
      name: courseCategory.chineseName,
      path: fullPath
    })
    return fullPath
  } else {
    const fullPath = lowerCase(courseCategory.englishName).split(' ').join('_')
    breadScrumb.value.push({
      name: courseCategory.chineseName,
      path: fullPath
    })
    return fullPath
  }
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

const tutorStatisticsInfo = ref({
  averageRate: 4.7,
  rateCount: 171
})

const generalRateBreakDownMap = {
  communication: 'tutor 沟通很顺畅',
  serviceAsDescription: '服务与描述一致',
  willRecommendToFriends: '会推荐给朋友'
}
const reviews = ref<ServiceGoodsReview>({
  generalStarCount: [137, 11, 21, 2, 0],
  generalRateBreakDown: {
    communication: 4.7,
    serviceAsDescription: 5.0,
    willRecommendToFriends: 4.5
  },
  reviewCount: 171,
  reviews: [
    {
      user: {
        id: '1',
        avatar: '/src/assets/home/banner.svg',
        nickname: 'Online_tutor',
        country: '中国'
      },
      rate: 5.0,
      comment:
        '这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐',
      timeCreated: 1681909781
    },
    {
      user: {
        id: '1',
        avatar: '/src/assets/home/banner.svg',
        nickname: 'Online_tutor',
        country: '中国'
      },
      rate: 5.0,
      comment:
        '这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐',
      timeCreated: 1681909781
    }
  ]
})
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
    width: 40.5rem;
    height: 18rem;
    border: solid 1px black;
  }

  .lazy-container {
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
    margin-top: 0.5rem;
    font-size: 1rem;
    line-height: 1.5rem;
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
</style>
