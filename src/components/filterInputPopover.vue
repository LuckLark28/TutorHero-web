<template>
  <div class="wrapper">
    <el-popover
      trigger="click"
      :title="popoverTitle"
      placement="bottom-start"
      @before-enter="toggleClick"
      @before-leave="toggleClick"
    >
      <template #reference>
        <el-button
          size="large"
          class="search-bar-item"
          ref="buttonRef"
        >
          {{ buttonTitle }}
          <el-icon class="el-icon--right">
            <ArrowDownBold :class="{  'arrowTransform' : status, 'arrowTransformReturn': !status }" />
          </el-icon>
        </el-button>
      </template>
      <slot name="popover-content"></slot>
    </el-popover>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'filterInputPopover',
  props: {
    popoverTitle: {
      type: String,
      required: true,
    },
    buttonTitle: {
      type: String,
      required: true,
    },
  },
  setup() {
    const buttonRef = ref()

    const status = ref(false)


    const toggleClick = () => {
      status.value = !status.value

      if (!status.value) {
        buttonRef.value.ref.blur()
        buttonRef.value.ref.style.setProperty('--hover-background', '#FFF')
      } else {
        buttonRef.value.ref.style.setProperty('--hover-background', '#ecf5ff')
      }
    }
    return {
      buttonRef,
      status,
      toggleClick,
    }
  }
})
</script>

<style scoped lang="less">
.wrapper {
  .search-bar-item {
    font-size: 1.1rem;
    width: 8rem;
  }

  :deep(.el-button:hover) {
    background-color: var(--hover-background);
  }

  .arrowTransform {
    transition: 0.2s;
    transform-origin: center;
    transform: rotateZ(-180deg);
  }
  .arrowTransformReturn {
    transition: 0.2s;
    transform-origin: center;
    transform: rotateZ(0deg);
  }
}
</style>
