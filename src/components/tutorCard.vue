<template>
  <el-card class="tutor-card" shadow="hover">
    <template #header>
      <div>
        <el-container>
          <el-aside width="35%">
            <el-image :src="tutor.avatar" />
          </el-aside>
          <el-main style="padding: 0 0 0 10px">
            <div>
              <span class="tutor-nickname">{{ tutor.nickname }}</span>
            </div>
            <div style="margin-top: 5px">
              <span style="font-size: 14px">{{ tutor.highest_education.university }}</span>
            </div>
            <div>
              <span style="font-size: 14px">
                {{ tutor.highest_education.degree }} in {{ tutor.highest_education.major }}
              </span>
            </div>
            <span class="tutor-authenticated">已认证</span>
          </el-main>
        </el-container>
      </div>
    </template>
    <div>
      <span>{{ tutor.biography }}</span>
    </div>
    <br />
    <div class="rank-wrapper">
      <div>
        <StarFilled class="star-filled" />
        <span class="tutor-rate">{{
          tutor.rate.average_rate + '(' + tutor.rate.rate_cnt + ')'
        }}</span>
      </div>
      <div class="tutor-rank">{{ tutor.tutor_rank }}</div>
    </div>

    <el-divider style="margin: 5px 0 10px 0" />
    <div class="card-footer">
      <div></div>
      <el-button
        type="primary"
        size="large"
        @click="actionButtonCallBack(tutor.tutorUuid)"
        :disabled="actionButtonDisabled"
      >
        {{ actionButtonText }}
      </el-button>
    </div>
  </el-card>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { TutorObject } from '@/dao'

export default defineComponent({
  name: 'TutorCard',
  props: {
    tutor: {
      type: Object as PropType<TutorObject>,
      default() {
        return {}
      }
    },
    actionButtonText: {
      type: String,
      default() {
        return '立即沟通'
      }
    },
    actionButtonDisabled: {
      type: Boolean,
      default() {
        return false
      }
    }
  },
  setup(_, { emit }) {
    const actionButtonCallBack = (tutor_uuid: string) => {
      emit('actionButtonCallBack', tutor_uuid)
    }

    return {
      actionButtonCallBack
    }
  }
})
</script>

<style scoped lang="less">
.tutor-card {
  width: 270px;
  min-width: 270px;
  height: 370px;
  min-height: 370px;
  cursor: pointer;
  font-size: 16px;
  .tutor-nickname {
    font-size: 20px;
    font-weight: bold;
  }
  .tutor-authenticated {
    font-size: 12px;
    color: orange;
  }
}

.rank-wrapper {
  display: flex;
  justify-content: space-between;
  .star-filled {
    width: 24px;
    vertical-align: middle;
    color: orange;
  }
  .tutor-rate {
    margin-left: 2px;
    color: orange;
    font-size: 15px;
    line-height: 20px;
  }
  .tutor-rank {
    font-size: 14px;
    color: orange;
    padding-top: 3px;
  }
}
.card-footer {
  display: flex;
  justify-content: space-between;
}
</style>
