<template>
  <div>
    <globalHeader />
    <subheader />
    <div class="wrapper">
      <div style="display: flex; justify-content: space-between; margin-top: 2rem">
        <div class="left">
          <!-- <div class="bread-crumb">
            <el-breadcrumb :separator-icon="ArrowRight" style="font-size: 1rem">
              <el-breadcrumb-item
                :to="{ path: item.path }"
                v-for="(item, index) in breadCrumbs"
                :key="index"
              >
                {{ item.title }}
              </el-breadcrumb-item>
            </el-breadcrumb>
          </div> -->
          <h2>
            {{ service.serviceTitle }}
          </h2>
          <div class="tutor-info">
            <el-space :size="10">
              <el-image class="avatar" :src="tutor.avatar" />
              <div class="tutor-nickname">
                {{ tutor.nickname }}
              </div>
              <el-divider direction="vertical" />
              <div class="tutor-rank">{{ tutor.level }}</div>
              <el-divider direction="vertical" />
              <div style="height: 100%; vertical-align: middle">
                <el-rate
                  :model-value="tutorStatisticsInfo.averageRate"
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
              :src="mainImageUrl"
              :preview-src-list="service.imageUrls"
            />
            <el-scrollbar class="lazy-container">
              <div style="display: flex">
                <p
                  v-for="(url, index) in service.imageUrls"
                  :key="index"
                  class="preview-item"
                  @mouseenter="changeMainImage(url)"
                >
                  <el-image class="image-preview" src="/src/assets/home/banner.svg" />
                </p>
              </div>
            </el-scrollbar>
          </div>
          <div class="service-description">
            <h2>关于这个学术服务</h2>
            <div v-html="service.serviceDescription"></div>
          </div>
          <div class="service-reviews">
            <h2>{{ reviews.allCnt }}条评论</h2>
            <el-row>
              <el-col :span="12">
                <el-form label-width="5rem" label-position="left">
                  <el-form-item v-for="(rateCount, index) in reviews.generalStar" :key="index">
                    <template #label>
                      <span style="font-size: 1.2rem; font-weight: bold"
                        >{{ 5 - index }} {{ index !== 4 ? 'Stars' : 'Star' }}</span
                      >
                    </template>
                    <el-progress
                      :text-inside="true"
                      :stroke-width="22"
                      :percentage="(rateCount / reviews.allCnt) * 100"
                      status="warning"
                      style="display: inline-block; width: 15rem"
                    >
                      {{ rateCount }}
                    </el-progress>
                  </el-form-item>
                </el-form>
              </el-col>
              <el-col :span="12">
                <div style="font-size: 1.2rem; font-weight: 600">评分拆解</div>
                <el-form class="review-breakdown">
                  <el-form-item v-for="(v, k) in reviews.generalBreakDown" :key="k">
                    <template #label>
                      <span style="font-size: 1rem">{{ generalBreakDownMap[k] }}</span>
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
                  <el-image class="review-user-avatar" :src="review.reviewUserAvatar" />
                </el-col>
                <el-col :span="21">
                  <div class="review-user-nickname">
                    <span>{{ review.reviewUserNickname }}</span>
                  </div>
                  <div class="review-user-from">{{ review.reviewUserFrom }}</div>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="2"></el-col>
                <el-col :span="21">
                  <el-rate
                    v-model="review.reviewRate"
                    disabled
                    show-score
                    text-color="#ff9900"
                    :score-template="'{value} | ' + review.createdAt"
                  />
                  <div>{{ review.reviewContent }}</div>
                </el-col>
              </el-row>
            </div>
            <el-divider />
            <el-button type="text">+ 查看更多</el-button>
            <div>
              <h2>相关标签</h2>
              <el-tag v-for="(tag, index) in service.serviceTags" :key="index" class="service-tag">
                {{ tag }}
              </el-tag>
            </div>
          </div>
        </div>
        <div class="right">
          <el-card style="position: sticky; top: 2rem">
            <div class="tutor-info">
              <el-image class="avatar" :src="tutor.avatar" />
              <div style="padding-left: 1rem">
                <div class="tutor-nickname">
                  <span>{{ tutor.nickname }}</span>
                </div>
                <div class="tutor-rank">{{ tutor.level }}</div>
                <el-rate
                  v-model="tutorStatisticsInfo.averageRate"
                  disabled
                  show-score
                  text-color="#ff9900"
                  score-template="{value}"
                />
              </div>
            </div>
            <div class="tutor-detail">
              <div class="tutor-detail-top">
                <el-form label-position="top">
                  <el-row>
                    <el-col :span="12">
                      <el-form-item>
                        <template #label>
                          <span class="top-label">学校</span>
                        </template>
                        <span class="top-value">University of Manchester</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="11" :offset="1">
                      <el-form-item>
                        <template #label>
                          <span class="top-label">学历情况</span>
                        </template>
                        <span class="top-value">本科 - 在读</span>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item>
                        <template #label>
                          <span class="top-label">平均回复时间</span>
                        </template>
                        <span class="top-value"
                          >{{ tutorStatisticsInfo.averageRespondTime }} 小时</span
                        >
                      </el-form-item>
                    </el-col>
                    <el-col :span="11" :offset="1">
                      <el-form-item>
                        <template #label>
                          <span class="top-label">上次在线时间</span>
                        </template>
                        <span class="top-value">{{
                          tsToStr(tutorStatisticsInfo.lastOnlineTime!).substring(0, 16)
                        }}</span>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                      <el-form-item>
                        <template #label>
                          <span class="top-label">语言</span>
                        </template>
                        <span class="top-value">{{ tutor.languages?.join('、') }}</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="11" :offset="1">
                      <el-form-item>
                        <template #label>
                          <span class="top-label">所在国家</span>
                        </template>
                        <span class="top-value">{{ tutor.country }}</span>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-form>
                <el-divider style="margin: 0 0 1rem 0" />
                <span>
                  {{ tutor.biography }}
                </span>
                <el-divider style="margin: 1rem 0" />
                <div class="top-label">能力标签</div>
                <el-tag
                  size="large"
                  v-for="(item, index) in tutor.abilities"
                  :key="index"
                  style="margin: 3px"
                  >{{ item }}</el-tag
                >
              </div>
            </div>
            <div style="display: flex; justify-content: space-around; margin-top: 1rem">
              <el-button type="primary" size="large" style="width: 200px"> 立刻沟通 </el-button>
            </div>
          </el-card>
        </div>
      </div>
    </div>
    <globalFooter />
  </div>
</template>

<script setup lang="ts">
// decprecated
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import globalHeader from '@/views/customerViews/components/globalHeader.vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import { ArrowRight } from '@element-plus/icons-vue'
import { routeToScrumb, tsToStr } from '@/utils'

import type { BreadScrumb, Tutor, TutorStatisticsInfo } from '@/model'

const tutor = ref<Tutor>({
  id: '123',
  nickname: 'online_tutor',
  avatar: '/src/assets/home/banner.svg',
  country: '中国',
  biography:
    '作为用户和产品之间的桥梁，社交分享在产品的发展过程中扮演了重要的角色。尤其是刚上线的产品，很难通过产品的内部体系来实现快速的用户增长，所以会更加依赖于分享来达到广泛的传播，获取目标用户。我们从分享时机、分享形式、分享动机、分享场景4个维度来聊聊「社交分享」的那些事儿。用...',
  level: '金牌tutor',
  languages: ['中文', '英语', '法语'],
  abilities: ['宏观经济', '微观经济', '金融', '管理', '市场营销']
})

const tutorStatisticsInfo = ref<TutorStatisticsInfo>({
  tutorId: '123',
  currentLevel: '金牌tutor',
  averageRate: 4.7,
  rateCount: 123,
  averageRespondTime: 1,
  lastOnlineTime: 1680841260,
  deliveredOnTimeRate: 100,
  orderCompletedRate: 100
})

const breadCrumbs = ref<BreadScrumb[]>([])

const router = useRouter()
const { serviceId, from } = router.currentRoute.value.query

console.log(from!.toString())
breadCrumbs.value = routeToScrumb(router, from!.toString())

const service = ref({
  imageUrls: [
    '/src/assets/home/banner.svg',
    '/src/assets/home/banner.svg',
    '/src/assets/home/banner.svg',
    '/src/assets/home/banner.svg',
    '/src/assets/home/banner.svg'
  ],
  serviceTitle: '我可以辅导经济学相关的课程和作业',
  serviceDescription:
    '<div class="description-content" data-impression-collected="true"><p>Are you looking for a <strong>flat modern minimalist business logo</strong>?&nbsp;</p><p>You are at the Perfect Place.</p><p><br></p><p>Designs_storm is the world of the creative innovative professional flat modern minimalist logo.</p><p><br></p><p><strong>"Design is the silent ambassador of your brand"</strong>&nbsp;That\'s why we are here to give a creative and unique design, that everything gives your business a unique identity, in a creative way.&nbsp;</p><p><br></p><p><strong>Why us:-&nbsp;</strong></p><p><br></p><ul><li>Logo concept from scratch.</li><li>Copyrights Will Be With The Customer.</li><li>UNLIMITED revisions.</li><li>Assured prompt delivery.</li><li>Reliable and Premium support throughout the order and after-sales as well.</li><li>Flexible Source Formats:- <strong>.AI | .EPS | .SVG | .PDF | .PSD | .JPEG | .PNG</strong></li></ul><p><br></p><p>We have an experienced Certified and Award-winning Designers team working over the last 8 years in logo designing and brand identity.</p><p><br></p><p><strong>Check out my live portfolio and be assured.</strong></p><p><u>Portfolio: https://flic.kr/ps/3QYciN</u></p><p><br></p><p><strong>Go ahead and ORDER NOW!</strong></p><p><br></p><p><strong>Our Expertise :</strong></p><p>Minimalist | Minimal | Flat | Modern | Professional | Text | Vintage | Hand drawn | Feminine | Signature | Custom Logo Design | <strong>NFT Logo design</strong></p><p><br></p><p><br></p><p><strong>Note:</strong></p><p>- Our Display/portfolio Logo Falls Under Standard Or Premium Package. Kindly Order An Appropriate Package According To Your Quality Requirements.</p></div>',
  serviceTags: ['微观经济学', '宏观经济学']
})

const generalBreakDownMap = {
  communication: 'tutor 沟通很顺畅',
  serviceAsDescription: '服务与描述一致',
  willRecommendToFriends: '会推荐给朋友'
}

const reviews = ref({
  generalStar: [137, 11, 21, 2, 0],
  generalBreakDown: {
    communication: 4.7,
    serviceAsDescription: 5.0,
    willRecommendToFriends: 4.5
  },
  allCnt: 171,
  reviews: [
    {
      reviewUserAvatar: '/src/assets/home/banner.svg',
      reviewUserNickname: 'Online_tutor',
      reviewUserFrom: 'University of Manchester',
      reviewRate: 5.0,
      reviewContent:
        '这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐',
      createdAt: '2023-03-22'
    },
    {
      reviewUserAvatar: '/src/assets/home/banner.svg',
      reviewUserNickname: 'Online_tutor',
      reviewUserFrom: 'University of Manchester',
      reviewRate: 5.0,
      reviewContent:
        '这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐,这个老师很推荐',
      createdAt: '2023-03-22'
    }
  ]
})

// const imageUrls = ref<String[]>([])

const mainImageUrl = ref<String>(service.value.imageUrls[0])

const changeMainImage = (item: any) => {
  mainImageUrl.value = item
}
</script>

<style scoped lang="less">
.wrapper {
  width: 80%;
  margin: 0 auto;
  margin-bottom: 2rem;
  position: relative;
}

.left {
  width: 45rem;

  .tutor-info {
    .avatar {
      width: 2rem;
    }
    .tutor-nickname {
      font-size: 1.2rem;
      font-weight: bold;
    }
    .tutor-rank {
      font-size: 1.2rem;
      color: orange;
    }
    :deep(.el-rate) {
      --el-rate-icon-size: 1.2rem;
      --el-rate-text-color: #f7ba2a;
      --el-rate-font-size: 1rem;
    }
  }

  .goods-image {
    margin-top: 2rem;
    .main-image {
      width: 45rem;
      height: 20rem;
      border: solid 1px black;
    }

    .lazy-container {
      // white-space:nowrap
      .preview-item {
        margin-block-start: 0;
        margin-block-end: 0;
        cursor: pointer;
      }
      .image-preview {
        width: 8.1rem;
        height: 4.5rem;
        border: solid 1px black;
        // margin: 0 3px;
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
      .review-user-avatar {
        width: 3rem;
      }
      .review-user-nickname {
        font-size: 1rem;
        font-weight: bold;
      }
      .review-user-from {
        padding-top: 0.5rem;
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
  }

  .service-tag {
    margin: 0 3px;
  }
}

.right {
  width: 30rem;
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
