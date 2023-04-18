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
              <span class="tutor-university">{{ tutor.highest_education.university }}</span>
            </div>
            <div>
              <span class="tutor-degree">
                {{ tutor.highest_education.degree }} in {{ tutor.highest_education.major }}
              </span>
            </div>
            <span class="tutor-authenticated">已认证</span>
          </el-main>
        </el-container>
      </div>
    </template>
    <div>
      <span class="biography">{{ tutor.biography }}</span>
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
        @click="actionButtonCallBack(tutor.tutorId)"
        :disabled="actionButtonDisabled"
      >
        {{ actionButtonText }}
      </el-button>
    </div>
  </el-card>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { Tutor } from '@/model'

export default defineComponent({
  name: 'TutorCard',
  props: {
    tutor: {
      type: Object as PropType<Tutor>,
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
  width: 18rem;
  min-width: 18rem;
  // height: 24rem;
  // min-height: 24rem;
  cursor: pointer;
  .tutor-nickname {
    font-size: 1.3rem;
    font-weight: bold;
  }
  .tutor-university,
  .tutor-degree {
    font-size: 1rem;
  }
  .tutor-authenticated {
    font-size: 0.9rem;
    color: orange;
  }
}

.biography {
  line-height: 1.2rem;
  font-size: 0.9rem;
  color: #606266;
}

.rank-wrapper {
  display: flex;
  justify-content: space-between;
  .star-filled {
    width: 1.5rem;
    vertical-align: middle;
    color: orange;
  }
  .tutor-rate {
    font-size: 1rem;
    color: orange;
    margin-left: 2px;
  }
  .tutor-rank {
    font-size: 1rem;
    color: orange;
    padding-top: 3px;
  }
}
.card-footer {
  display: flex;
  justify-content: space-between;
}
</style>
