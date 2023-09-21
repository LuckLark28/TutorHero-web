<template>
  <div>
    <div ref="roll" class="roll-panel">
      <div v-for="item in listData" :key="item.content">
        <el-alert :title="item.content" effect="dark" :closable="false" class="demand-log-item" :style="{backgroundColor: item.backgroundColor, color: item.color}" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { onBeforeUnmount, onUnmounted } from 'vue'

defineProps({
  listData: {
    type: Array<{
      content: string;
      backgroundColor: string;
      color: string;
    }>,
    default: []
  }
})

// ============== 滚动的消息板块 ===========================
//定时器初始化
let timer: any = ref(null)
//ref绑定初始化
let roll: any = ref(null)

//等同于vue2中的beforeDestroy
onBeforeUnmount(() => {
  //清除定时器
  clearTimeout(timer.value)
})
//等同于vue2中的destroyed
onUnmounted(() => {
  //清除定时器
  clearTimeout(timer.value)
})

//开启定时器方法
function start() {
  //清除定时器
  clearTimeout(timer.value)
  //定时器触发周期
  let speed = ref(50)
  timer.value = setInterval(MarqueeTest, speed.value)
}
function MarqueeTest() {
  let test1 = roll.value
  //判断组件是否渲染完成
  if (test1.offsetHeight == 0) {
    test1 = roll.value
  } else {
    //如果列表数量过少不进行滚动
    if (test1.childNodes.length < 6) {
      clearTimeout(timer.value)
      return;
    }
    //组件进行滚动
    test1.scrollTop += 1
    //判断滚动条是否滚动到底部
    if (test1.scrollTop == (test1.scrollHeight - test1.clientHeight)) {
      //获取组件第一个节点
      let a = test1.childNodes[0]
      //删除节点
      test1.removeChild(a)
      //将该节点拼接到组件最后
      test1.append(a)
    }
  }
}

start()

// ================ end 滚动消息的板块 ========================

</script>

<style scoped lang="less">
.demand-log-item {
  margin-top: 6px;
  height: 50px;
}

.roll-panel {
  height: 320px;
  // width: 48%;
  overflow: hidden;
}
</style>
