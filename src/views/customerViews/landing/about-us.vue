<template>
  <div>
    <div class="banner">
      <h1>颠覆传统，留学路上无中介</h1>
      <h2>一站式留学申请、学科辅导、作业辅导，直接对话同专业的学长姐Tutor</h2>
      <el-button type="primary" class="banner-btn">挑选服务</el-button>
      <el-button type="primary" class="banner-btn">成为tutor</el-button>
    </div>
    <div class="why-us block-in-main">
      <h1>为什么选择 TutorHero?</h1>
      <div class="why-us-reasons">
        <div v-for="reason in whyTutorHeroReason" :key="reason.title">
          <h1>{{ reason.title }}</h1>
          <h2>{{ reason.subtitle }}</h2>
        </div>
      </div>
      <div class="university-list">
        <el-image
          style="margin: 0 2rem"
          v-for="image in universityList"
          :key="image"
          :src="getOssFile(image)"
        ></el-image>
      </div>
    </div>
    <el-divider></el-divider>
    <div class="feature block-in-main" v-for="(feature, index) in featureList" :key="index">
      <el-image
        class="image"
        :fit="'cover'"
        v-if="index % 2 == 1"
        :src="getOssFile(feature.image)"
      ></el-image>
      <div class="text">
        <h1>{{ feature.title }}</h1>
        <h2 v-for="p in feature.text" :key="p">{{ p }}</h2>
      </div>
      <el-image
        class="image"
        :fit="'cover'"
        v-if="index % 2 == 0"
        :src="getOssFile(feature.image)"
      ></el-image>
    </div>
    <div class="step-to-service block-in-main">
      <h1>仅需 4 步，获得专属 TutorHero 的服务吧！</h1>
      <div class="steps">
        <div v-for="step in fourSteps" :key="step.title">
          <el-image :src="getOssFile(step.image)" style="width: 200px;" />
          <h2>{{ step.title }}</h2>
          <p v-for="item in step.text" :key="item">{{ item }}</p>
        </div>
      </div>
    </div>
    <!-- <div class="q-and-a block-in-main">
      <h1>Q & A</h1>
    </div> -->
    <globalFooter />
  </div>
</template>

<script setup lang="ts">
import { getOssFile } from '@/utils'
import globalFooter from '../components/globalFooter.vue'

const whyTutorHeroReason = [
  {
    title: '200+',
    subtitle: '首月入住Tutors'
  },
  {
    title: '40+',
    subtitle: '高校专业学科'
  },
  {
    title: '83%',
    subtitle: '成功申请 QS 50 院校'
  },
  {
    title: '2w+',
    subtitle: '累计留学生用户'
  },
  {
    title: '100+',
    subtitle: '公开申请指南、学霸笔记'
  }
]

const universityList = [
  'about-us/hku.svg',
  'about-us/stanford.svg',
  'about-us/mit.svg',
  'about-us/eth.svg',
  'about-us/university-of-cambridge.svg',
  'about-us/nus.svg',
  'about-us/university-of-toronto.svg'
]

const featureList = [
  {
    title: '全透明',
    text: [
      '免费且丰富的留学申请和辅导资料库',
      '100% 学历认证，具备留学经验的专业 Tutor 提供服务',
      '与 Tutor 一对一答疑解惑，直接沟通交流'
    ],
    image: 'about-us/feature-1.svg'
  },
  {
    title: '零门槛',
    text: [
      '一站式留学平台，快速获得高价值服务',
      '一系列留学资源，让学生远离信息闭塞',
      '一键对话同专业、同校的Tutor，快速满足学生需求'
    ],
    image: 'about-us/feature-2.svg'
  },
  {
    title: '低成本',
    text: [
      '价格合理，没有中介赚取差价，确保服务质量与费用相匹配。',
      '直接与 tutor 一对一沟通，沟通成本降低至 0'
    ],
    image: 'about-us/feature-3.svg'
  },
  {
    title: '高价值',
    text: [
      '个性化指导：一对一个性化申请方案和学业辅导计划',
      '一站式服务：提供全环节的留学服务和全科目的留学辅导'
    ],
    image: 'about-us/feature-4.svg'
  }
]

const fourSteps = [
  {
    image: 'about-us/搜索&筛选.png',
    title: '搜索 & 筛选',
    text: ['个性化申请方案和学业辅导计划', '一站式全环节的留学服务和全科目的留学辅导']
  },
  {
    image: 'about-us/1v1沟通.png',
    title: '1V1 沟通',
    text: ['与 Tutor 讨论具体的服务需求和预期目标', '定制化申请辅导或学科辅导计划']
  },
  {
    image: 'about-us/开始服务.png',
    title: '开始服务',
    text: ['选择合适的支付方式安全支付', '付款完成，Tutor按照约定完成服务']
  },
  {
    image: 'about-us/交付&评价.png',
    title: '交付 & 评价',
    text: ['Tutor 交付约定的服务，同学确认交付', '分享对 Tutor 服务的评价和反馈']
  }
]
</script>

<style scoped lang="less">
.banner {
  padding: 6rem 0 8rem;
  text-align: center;
  background-color: var(--el-color-primary-light-7);
  .banner-btn {
    margin-top: 1rem;
    width: 8rem;
    height: 2.5rem;
    font-size: 1rem;
  }
  .banner-btn + .banner-btn {
    margin-left: 5rem;
  }
}
.why-us {
  margin-top: 3rem;
  text-align: center;
  .why-us-reasons {
    display: flex;
    justify-content: space-around;
    margin-top: 3rem;
    // h3 {
    //   font-size: 2rem;
    //   margin: 10px 0;
    // }
    // h5 {
    //   font-size: 1.2rem;
    //   margin: 10px 0;
    // }
  }
  .university-list {
    display: flex;
    justify-content: center;
    margin-top: 2rem;
    flex-wrap: wrap;
  }
}
.feature {
  display: flex;
  justify-content: space-between;
  // width: 70%;
  padding: 3rem 0;
  .text {
    text-align: center;
    width: 50%;
    p {
      font-size: 1.2rem;
      margin-top: 2rem;
    }
  }
  .image {
    width: 45%;
    height: 20rem;
  }
}
.step-to-service {
  text-align: center;
  .steps {
    display: flex;
    justify-content: space-between;
  }
}

.q-and-a {
  text-align: center;
}
// h1 {
//   font-size: 2rem;
// }
</style>
