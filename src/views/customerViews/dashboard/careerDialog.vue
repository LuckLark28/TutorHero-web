<template>
  <div>
    <el-dialog
      :model-value="true"
      @close="handleCloseDialog"
      style="border-radius: 10px; height: 800px; overflow: scroll;"
      title="校招/实习/背景提升"
      center
      width="600px"
      top="10vh"
    >
      <div style="display: flex; justify-content: space-around; text-align: center;">
        <div>
          <span style="font-size: 30px;">31</span> 个
          <div style="margin-top: 20px;">
            在招岗位
          </div>
        </div>
      </div>

      <el-divider>可以获得什么结果？</el-divider>
      <ul>
        <li v-for="(item, index) in result" :key="index">{{ item }}</li>
      </ul>

      <el-divider>什么样的同学适合？</el-divider>
      <ul>
        <li>1. 需要做硕士申请的<span style="color: red;">软背景提升</span>（付费实习/科研）</li>
        <li>2. 想要<span style="color: red;">海外当地就业</span>的求职规划，面试指导</li>
        <li>3. 想要去<span style="color: red;">高竞争高净值的岗位</span>，比如 IT计算机、金融、咨询等行业</li>
        <li>4. 对于怎么找实习，公司的要求到底是什么不了解，想要快速提升的同学</li>
      </ul>

      <el-divider>咨询前请须知</el-divider>
      <p style="color: red;">服务是会收费的，但是绝对结果导向，否则无理由全额退，合同担保！</p>
      <p style="color: red;">我们秉持把好的服务给到付费的同学，避免被白嫖内耗，咨询请做好心理准备！</p>

      <el-divider>微信扫码 免费咨询</el-divider>
      <div class="justify-center">
        <el-image src="https://oss.tutorhero.top/static/qr_code/TutorHero%20%E6%A0%A1%E6%8B%9B%E5%AE%9E%E4%B9%A0.png" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">

const emits = defineEmits(['handleCloseDialog'])

const handleCloseDialog = () => {
  emits('handleCloseDialog')
}

const result = ['1. 真实企业级项目经验，导师一对一带教实习项目', '2. 高质量项目报告及产出文件', '3. 走人事，有推荐信，支持背调']

</script>

<style scoped lang="less">
ul {
  line-height: 28px;
  list-style: none;
  li {
    font-size: 18px;
  }
}

p {
  font-size: 16px;
  padding: 0 40px;
}
</style>
