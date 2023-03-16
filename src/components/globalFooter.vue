<template>
  <div class="footer">
    <el-row justify="space-between">
      <el-col :span="4" class="footer-col">
        <el-space direction="vertical" :size="20">
          <div class="footer-col-title">学业帮忙</div>
          <el-link>课程辅导</el-link>
          <el-link>作业辅导</el-link>
          <el-link>写申请文书</el-link>
          <el-link>简历修改/润色</el-link>
          <el-link>艺术作品集</el-link>
        </el-space>
      </el-col>
      <el-col :span="4" class="footer-col">
        <el-space direction="vertical" :size="20">
          <div class="footer-col-title">留学资料库</div>
          <el-link>学霸笔记</el-link>
          <el-link>past paper</el-link>
          <el-link>选课建议</el-link>
          <el-link>论文写作技巧</el-link>
          <el-link>留学申请DIY攻略</el-link>
          <el-link>精品视频课</el-link>
        </el-space>
      </el-col>
      <el-col :span="4" class="footer-col">
        <el-space direction="vertical" :size="20">
          <div class="footer-col-title">官方自营</div>
          <el-link>留学申请全包</el-link>
          <el-link>雅思直通车</el-link>
          <el-link>A level 课程辅导</el-link>
          <el-link>求职规划/内推通道</el-link>
          <el-link>旅游/签证/机票</el-link>
          <el-link>学术科研项目</el-link>
        </el-space>
      </el-col>
      <el-col :span="4" class="footer-col">
        <el-space direction="vertical" :size="20">
          <div class="footer-col-title">帮助 & 支持</div>
          <el-link>帮助中心</el-link>
          <el-link>信任 & 安全</el-link>
          <el-link>售后保障</el-link>
          <el-link>支付方式</el-link>
          <el-link>退款政策</el-link>
        </el-space>
      </el-col>
      <el-col :span="4" class="footer-col">
        <el-space direction="vertical" :size="20">
          <div class="footer-col-title">探索更多</div>
          <el-link>成为 tutor</el-link>
          <el-link>加入我们</el-link>
          <el-link>校园合伙人</el-link>
          <el-link>商务合作</el-link>
        </el-space>
      </el-col>
    </el-row>
    <el-divider></el-divider>
    <div style="padding-bottom: 30px">
      <el-row>
        <el-col :span="2"></el-col>
        <el-col :span="20"> xxx网络科技（xx）有限公司 </el-col>
        <el-col :span="2"></el-col>
      </el-row>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'GlobalFooter',
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less">
.footer {
  padding: 30px 15% 0 15%;
  border-top: 1px solid black;

  .footer-col {
    padding-top: 30px;
    text-align: center;
  }

  .footer-col-title {
    font-weight: bold;
  }
}
</style>
