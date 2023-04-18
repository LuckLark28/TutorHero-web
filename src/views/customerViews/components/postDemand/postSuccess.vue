<template>
  <div>
    <div style="display: flex; justify-content: space-around">
      <h1>发布成功！快去邀请 tutor 帮助学业吧！</h1>
    </div>
    <el-scrollbar>
      <div style="display: flex">
        <tutorCard
          v-for="(tutor, index) in tutorList"
          :key="index"
          :tutor="tutor"
          style="margin: 10px"
          :action-button-text="'立刻邀请'"
          @actionButtonCallBack="inviteNow"
          :actionButtonDisabled="hasInvitedTutorUuids.indexOf(tutor.id!) !== -1"
        />
      </div>
    </el-scrollbar>
    <div style="display: flex; justify-content: space-around; margin-top: 20px">
      <el-button style="width: 200px" type="primary" size="large" @click="emitClose">
        关闭
      </el-button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, type PropType } from 'vue'
import tutorCard from '../tutorCard.vue'
import { getTutorByCategory, postInviteTutor } from '@/api'
import type { Tutor } from '@/model'
import { responseUnwrapper } from '@/utils'
import type { Demand } from '@/model'
import { ElMessage } from 'element-plus'

export default defineComponent({
  name: 'PostSuccess',
  props: {
    demandObject: {
      type: Object as PropType<Demand>,
      default() {
        return {}
      }
    }
  },
  components: {
    tutorCard
  },
  setup(props, { emit }) {
    const tutorList = ref<Tutor[]>([])

    const hasInvitedTutorUuids = ref<String[]>([])

    getTutorByCategory(
      props.demandObject.category,
      props.demandObject.majorDirection.join(',')
    ).then((res) => {
      console.log(res)

      tutorList.value = res.data
    })

    const inviteNow = (tutorId: string) => {
      postInviteTutor(tutorId, props.demandObject.id!).then((res) => {
        if (res.success) {
          hasInvitedTutorUuids.value.push(tutorId)
          ElMessage.success('成功发送邀请！')
        }
      })
    }

    const emitClose = () => {
      emit('handleCloseDialog')
    }
    return {
      tutorList,
      hasInvitedTutorUuids,
      inviteNow,
      emitClose
    }
  }
})
</script>

<style scoped lang="less"></style>
