<template>
  <div>
    <div style="display: flex; justify-content: space-around">
      <h1>发布成功！快去邀请 tutor 帮助学业吧！</h1>
    </div>
    <el-scrollbar>
      <div style="display: flex">
        <tutorCard
          v-for="(item, index) in tutorList"
          :key="index"
          :tutor="item"
          style="margin: 10px"
          :action-button-text="'立刻邀请'"
          @actionButtonCallBack="inviteNow"
          :actionButtonDisabled="hasInvitedTutorUuids.indexOf(item.tutorUuid) !== -1"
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
import { getTutorByCategory, postInviteTutor } from '@/service'
import type { TutorObject } from '@/dao'
import { responseUnwrapper } from '@/utils/utils'
import type { Demand } from './model'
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
    const tutorList = ref<TutorObject[]>([])

    const hasInvitedTutorUuids = ref<String[]>([])

    getTutorByCategory(
      props.demandObject.primaryCategory,
      props.demandObject.majorDirection.join(',')
    ).then((res) => {
      tutorList.value = responseUnwrapper(res) ?? []
    })

    const inviteNow = (tutorUuid: string) => {
      postInviteTutor(tutorUuid, props.demandObject.demandUuid!).then((res) => {
        if (res.rc === 0) {
          hasInvitedTutorUuids.value.push(tutorUuid)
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
