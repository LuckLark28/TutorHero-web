<template>
  <div style="min-width: 1080px; border-top: 1px solid black">
    <div class="block-in-main">
      <div style="display: flex; justify-content: space-around">
        <el-space direction="vertical" :size="20">
          <div class="footer-col-title">留学申请</div>
          <el-link class="footer-col-item" href="/application?applicationCountry=英国"
            >英国</el-link
          >
          <el-link class="footer-col-item" href="/application?applicationCountry=美国"
            >美国</el-link
          >
          <el-link class="footer-col-item" href="/application?applicationCountry=澳大利亚"
            >澳大利亚</el-link
          >
          <el-link class="footer-col-item" href="/application?applicationCountry=加拿大"
            >加拿大</el-link
          >
          <el-link class="footer-col-item" href="/application?applicationCountry=中国香港"
            >中国香港</el-link
          >
          <el-link class="footer-col-item" href="/application">其他更多</el-link>
          <!-- <div class="footer-col-title">学业帮忙</div>
          <el-link class="footer-col-item">课程辅导</el-link>
          <el-link class="footer-col-item">作业辅导</el-link>
          <el-link class="footer-col-item">写申请文书</el-link>
          <el-link class="footer-col-item">简历修改/润色</el-link>
          <el-link class="footer-col-item">艺术作品集</el-link> -->
        </el-space>
        <el-space direction="vertical" :size="20">
          <div class="footer-col-title">作业/课程辅导</div>
          <el-link class="footer-col-item" href="/homework">理科大类</el-link>
          <el-link class="footer-col-item" href="/homework">工科大类</el-link>
          <el-link class="footer-col-item" href="/homework">商科大类</el-link>
          <el-link class="footer-col-item" href="/homework">人文&社科</el-link>
          <el-link class="footer-col-item" href="/homework">艺术大类</el-link>
          <!-- <div class="footer-col-title">留学资料库</div>
          <el-link class="footer-col-item">学霸笔记</el-link>
          <el-link class="footer-col-item">past paper</el-link>
          <el-link class="footer-col-item">选课建议</el-link>
          <el-link class="footer-col-item">论文写作技巧</el-link>
          <el-link class="footer-col-item">留学申请DIY攻略</el-link>
          <el-link class="footer-col-item">精品视频课</el-link> -->
        </el-space>
        <el-space direction="vertical" :size="20">
          <div class="footer-col-title">帮助 & 支持</div>
          <el-link
            class="footer-col-item"
            @click="newWindowTo('https://tutorhero.feishu.cn/wiki/ZvOgwVLzbiiQ9pkOQbRcmR1mnNe')"
            >帮助中心</el-link
          >
          <el-link
            class="footer-col-item"
            @click="newWindowTo('https://tutorhero.feishu.cn/wiki/Gy1xwQHwVioR5iklAkfcq0i2nlg')"
            >信任 & 安全</el-link
          >
          <el-link
            class="footer-col-item"
            @click="newWindowTo('https://tutorhero.feishu.cn/wiki/C6L0wR9i9iECzYk1IcycwuB7nSh')"
            >买家指南</el-link
          >
          <el-link
            class="footer-col-item"
            @click="newWindowTo('https://tutorhero.feishu.cn/wiki/E3yGwc5mmiyOU6k2H69cyzZPnke')"
            >卖家指南</el-link
          >
          <el-link class="footer-col-item" @click="customerServiceDialogVisable = true"
            >联系客服</el-link
          >
        </el-space>
        <el-space direction="vertical" :size="20">
          <div class="footer-col-title">探索更多</div>
          <el-link class="footer-col-item" href="/become-tutor">成为 tutor</el-link>
          <el-link
            class="footer-col-item"
            @click="newWindowTo('https://tutorhero.feishu.cn/wiki/KeyTwMt6PiSXrDkSyDhcYFrxnTg')"
            >加入我们</el-link
          >
          <el-link class="footer-col-item" @click="uniPaternerDialogVisible = true"
            >校园合伙人</el-link
          >
          <el-link
            class="footer-col-item"
            @click="
              newWindowTo('https://tutorhero.feishu.cn/share/base/form/shrcnBdfhLlqGFo8vz3r8NobBXe')
            "
            >商务合作</el-link
          >
        </el-space>
      </div>
    </div>
    <el-divider></el-divider>
    <div
      style="
        padding-bottom: 30px;
        display: flex;
        justify-content: center;
        font-size: 14px;
        color: gray;
      "
      class="block-in-main"
    >
      <span> 沪ICP备2023011320号-2 </span>
      <el-divider direction="vertical" />
      <span> Copyright 2023 © 海学升网络科技（上海）有限公司 </span>
    </div>
    <staticQrCodeDialog
      @close-dialog="customerServiceDialogVisable = false"
      v-if="customerServiceDialogVisable"
      :image-path="getOssFile('PC-%E5%AE%A2%E6%88%B7%E6%94%AF%E6%8C%81.png')"
    >
      <template #title>
        <h1>添加客服，问题随时问～</h1>
        <h2>还有各种留学社群和精彩活动，等你来加入～</h2>
      </template>
    </staticQrCodeDialog>
    <staticQrCodeDialog
      @close-dialog="uniPaternerDialogVisible = false"
      v-if="uniPaternerDialogVisible"
      :image-path="
        getOssFile('PC-%E6%A0%A1%E5%9B%AD%E5%90%88%E4%BC%99%E4%BA%BA%E7%94%B3%E8%AF%B7.png')
      "
    >
      <template #title>
        <h1>隐藏在校园里的 TutorHero</h1>
        <h2>是你嘛！扫码添加客服，进一步了解吧～</h2>
      </template>
    </staticQrCodeDialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { getOssFile, newWindowTo } from '@/utils'
import staticQrCodeDialog from '@/views/sharedViews/qrcodeDialog/staticQrCodeDialog.vue'

const customerServiceDialogVisable = ref(false)
const uniPaternerDialogVisible = ref(false)
</script>

<style scoped lang="less">
.footer {
  width: 80%;
  margin: 1rem auto;

  .footer-col {
    padding-top: 1.5rem;
    text-align: center;
  }

  .footer-col-title {
    font-weight: bold;
    font-size: 1.1rem;
  }

  .footer-col-item {
    font-size: 1rem;
  }
}
</style>
