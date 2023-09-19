<template>
  <div>
    <el-dialog
      :model-value="true"
      @close="handleCloseDialog"
      style="border-radius: 10px; height: 800px; overflow: scroll;"
      title="硕士申请直通车"
      center
      width="600px"
      top="10vh"
    >
      <div style="display: flex; justify-content: space-around; text-align: center;">
        <div>
          <span style="font-size: 30px;">731</span> 个
          <div style="margin-top: 20px;">
            累计 offer 数量
          </div>
        </div>
        <div>
          <span style="font-size: 30px;">143</span> 个
          <div style="margin-top: 20px;">
            24fall 申请中
          </div>
        </div>
      </div>

      <el-divider>硕士申请全包</el-divider>
      <div class="flex-around">
        <div v-for="(item, index) in coverAll" :key="index" class="data-item">
          <div style="font-size: 20px;">{{ item.value }}</div>
          <el-tag effect="plain" style="margin-top: 20px; font-size: 16px;">{{ item.label }}</el-tag>
        </div>
      </div>

      <el-divider>硕士 DIY 单项服务</el-divider>
      <div class="flex-around">
        <div v-for="(item, index) in DIYItem" :key="index" class="data-item">
          <div style="font-size: 20px;">{{ item.value }}</div>
          <el-tag effect="plain" type="warning" style="margin-top: 20px; font-size: 16px;">{{ item.label }}</el-tag>
        </div>
      </div>

      <el-divider>选择我们的理由</el-divider>
      <p style="font-size: 18px; padding: 0 10px;">硕士申请<span style="font-weight: bold; color: red;">最重要的就是文书</span>，而我们做文书起家。</p>
      <p style="font-size: 18px; padding: 0 10px; line-height: 24px;">文书绝对定制化，文书老师一定先跟你做<span style="font-weight: bold; color: red;">头脑风暴</span>，深度挖掘你自己，然后才打造属于你自己的文书。</p>

      <el-divider>微信扫码 免费咨询</el-divider>
      <div class="justify-center">
        <el-image src="https://oss.tutorhero.top/static/qr_code/TutorHero%20%E7%A1%95%E5%A3%AB%E7%94%B3%E8%AF%B7.png" />
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">

const emits = defineEmits(['handleCloseDialog'])

const handleCloseDialog = () => {
  emits('handleCloseDialog')
}

const coverAll = [{
  label: '5 个项目（专业）',
  value: '12800 元'
}, {
  label: '额外加申',
  value: '2000 元 / 个'
}]

const DIYItem = [{
  label: '文书评估（语音约1小时）',
  value: '300 元 / 次'
}, {
  label: '原创文书',
  value: '3000 元 / 篇'
}, {
  label: '学术简历（CV）',
  value: '800 元 / 篇'
}, {
  label: '推荐信（RL）',
  value: '800 元 / 篇'
}]

</script>

<style scoped lang="less">
.flex-around {
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
}
.data-item {
  text-align: center; width: 50%; padding: 20px 0;
}
</style>
