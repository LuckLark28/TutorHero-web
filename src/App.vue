<template>
  <el-config-provider :locale="zhCn">
    <RouterView />
  </el-config-provider>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import { onMounted } from 'vue';
import { RouterView } from 'vue-router'

export default defineComponent({
  name: 'App',
  setup() {
    onMounted(() => {
      const width = document.body.clientWidth;

      if (width >= 2560){
        document.documentElement.style.fontSize = '20px';
      } else if (width >= 1440) {
        document.documentElement.style.fontSize = '16px';
      }

      window.onresize = () => {
        return (() => {
          const width = document.body.clientWidth;

          if (width >= 2560){
            document.documentElement.style.fontSize = '20px';
          } else if (width >= 1440) {
            document.documentElement.style.fontSize = '16px';
          }
        })()
      }
    })
    return {
      zhCn,
      RouterView
    }
  }
})
</script>

<style scoped></style>
