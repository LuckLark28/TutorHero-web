<template>
  <div>
    <el-container>
      <el-header class="header" height="65px">
        <naviBar @toggleLoginDialog="toggleLoginDialog" />
      </el-header>
      <el-main style="padding: 0">
        <mainBanner @toggleLoginDialog="toggleLoginDialog" />

        <worthTrust />

        <quickStart />

        <tutorGallery />

        <studentFeedback />
      </el-main>
      <el-footer style="padding: 0">
        <globalFooter style="background-color: #e4f5eb; border-top: 0px" />
      </el-footer>
    </el-container>
    <login @handleCloseDialog="handleLoginDialogClosed" v-if="showLoginDialog" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import naviBar from './naviBar.vue'
import mainBanner from './main/main-banner.vue'
import worthTrust from './main/worth-trust.vue'
import quickStart from './main/quick-start.vue'
import tutorGallery from './main/tutor-gallery.vue'
import studentFeedback from './main/student-feedback.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import login from '@/views/customerViews/login/index.vue'

export default defineComponent({
  name: 'LandingIndex',
  components: {
    naviBar,
    mainBanner,
    worthTrust,
    quickStart,
    tutorGallery,
    studentFeedback,
    globalFooter,
    login
  },
  setup() {
    const showLoginDialog = ref(false)
    const toggleLoginDialog = () => {
      showLoginDialog.value = true
    }
    const handleLoginDialogClosed = () => {
      showLoginDialog.value = false
    }
    return {
      toggleLoginDialog,
      showLoginDialog,
      handleLoginDialogClosed
    }
  }
})
</script>

<style scoped lang="less">
.header {
  position: sticky;
  top: 0;
  z-index: 999;
  padding: 0;
}
</style>
