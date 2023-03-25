<template>
  <div>
    <div class="input-box">
      <el-input
        type="textarea"
        placeholder="输入你的消息"
        :maxlength="maxLength"
        :rows="8"
        resize="none"
        ref="inputRef"
        v-model="inputValue"
      />
      <div style="display: flex; justify-content: space-between;" @click="focusInput">
        <div></div>
        <div>
          <span class="word-count">{{ inputValue.length }}/{{ maxLength }}</span>
          <el-button text round>
            <el-icon><Paperclip /></el-icon>
          </el-button>
          <el-button text round class="video-button">
            <el-icon style="margin-right: 3px;"><VideoCamera /></el-icon>
            发起视频会议
          </el-button>
        </div>
      </div>
    </div>
    <div style="display: flex; justify-content: space-between; margin-top: 1rem;">
      <div></div>
      <el-button style="width: 5rem;">发送</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const inputValue = ref('')
const inputRef = ref()
const focusInput = () => {
  inputRef.value.ref.focus()
}
const maxLength = 1000

</script>

<style scoped lang="less">
.input-box {
  cursor: text;
  box-shadow: 0 0 0 1px var(--el-input-border-color,var(--el-border-color));
  border-radius: var(--el-input-border-radius,var(--el-border-radius-base));
  transition: var(--el-transition-box-shadow);
  padding: 5px 11px;

  .word-count {
    color: var(--el-color-info);
    background: var(--el-fill-color-blank);
    font-size: .8rem;
    line-height: .8rem;
    margin-right: 12px;
  }

  .video-button {
    margin-left: 0;
    background-color: var(--el-color-info-light-9);
    color: var(--el-color-info);
  }
  .video-button:hover {
    background-color: var(--el-color-primary-light-9);
    color: var(--el-button-text-color);;
  }
}

:deep(.el-textarea__inner) {
  box-shadow: none;
  padding: 0;
}
</style>
