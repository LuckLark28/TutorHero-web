<template>
  <div style="border-top: 1px solid black">
    <div class="footer">
      <el-row justify="space-between">
        <el-col :span="4" class="footer-col">
          <el-space direction="vertical" :size="20">
            <div class="footer-col-title">留学申请</div>
            <el-link class="footer-col-item" href="/application?country=英国">英国</el-link>
            <el-link class="footer-col-item">美国</el-link>
            <el-link class="footer-col-item">澳洲</el-link>
            <el-link class="footer-col-item">加拿大</el-link>
            <el-link class="footer-col-item">香港</el-link>
            <el-link class="footer-col-item">其他更多</el-link>
            <!-- <div class="footer-col-title">学业帮忙</div>
            <el-link class="footer-col-item">课程辅导</el-link>
            <el-link class="footer-col-item">作业辅导</el-link>
            <el-link class="footer-col-item">写申请文书</el-link>
            <el-link class="footer-col-item">简历修改/润色</el-link>
            <el-link class="footer-col-item">艺术作品集</el-link> -->
          </el-space>
        </el-col>
        <el-col :span="4" class="footer-col">
          <el-space direction="vertical" :size="20">
            <div class="footer-col-title">课程/作业辅导</div>
            <el-link class="footer-col-item">数学/统计</el-link>
            <el-link class="footer-col-item">计算机</el-link>
            <el-link class="footer-col-item">商科/管理</el-link>
            <el-link class="footer-col-item">人文/社科</el-link>
            <el-link class="footer-col-item">理工科</el-link>
            <el-link class="footer-col-item">艺术作品集</el-link>
            <!-- <div class="footer-col-title">留学资料库</div>
            <el-link class="footer-col-item">学霸笔记</el-link>
            <el-link class="footer-col-item">past paper</el-link>
            <el-link class="footer-col-item">选课建议</el-link>
            <el-link class="footer-col-item">论文写作技巧</el-link>
            <el-link class="footer-col-item">留学申请DIY攻略</el-link>
            <el-link class="footer-col-item">精品视频课</el-link> -->
          </el-space>
        </el-col>
        <!-- <el-col :span="4" class="footer-col">
          <el-space direction="vertical" :size="20">
            <div class="footer-col-title">官方自营</div>
            <el-link class="footer-col-item">留学申请全包</el-link>
            <el-link class="footer-col-item">语言考试直通车</el-link>
            <el-link class="footer-col-item">A level 课程辅导</el-link>
            <el-link class="footer-col-item">实习/求职/内推通道</el-link>
            <el-link class="footer-col-item">旅游/签证/机票</el-link>
            <el-link class="footer-col-item">背景提升/学术科研</el-link>
          </el-space>
        </el-col> -->
        <el-col :span="4" class="footer-col">
          <el-space direction="vertical" :size="20">
            <div class="footer-col-title">帮助 & 支持</div>
            <el-link class="footer-col-item">帮助中心</el-link>
            <el-link class="footer-col-item">信任 & 安全</el-link>
            <el-link class="footer-col-item">买家指南</el-link>
            <el-link class="footer-col-item">卖家指南</el-link>
            <el-link class="footer-col-item">客服中心</el-link>
          </el-space>
        </el-col>
        <el-col :span="4" class="footer-col">
          <el-space direction="vertical" :size="20">
            <div class="footer-col-title">探索更多</div>
            <el-link class="footer-col-item" href="/become-tutor">成为 tutor</el-link>
            <el-link class="footer-col-item">加入我们</el-link>
            <el-link class="footer-col-item">校园合伙人</el-link>
            <el-link class="footer-col-item">商务合作</el-link>
          </el-space>
        </el-col>
      </el-row>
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
  </div>
</template>

<script setup lang="ts"></script>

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
