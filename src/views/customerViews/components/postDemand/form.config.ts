export const businessTypeOptions = ['留学申请', '作业辅导', '课程辅导']

export const requestRules = {
  businessType: [{ required: true, message: '请选择需求类型', trigger: 'blur' }],
  courseCategoryId: [
    { required: true, message: '请选择专业方向，这样配对老师更容易噢！', trigger: 'blur' }
  ],
  description: [
    {
      required: true,
      min: 50,
      message: '请详细描述学业需求噢！最少不低于 50 字！',
      trigger: 'blur'
    }
  ],
  universityId: [
    { required: true, message: '请选择学校，这样可以帮您更好地配对合适 tutor!', trigger: 'blur' }
  ],
  courseCode: [{ min: 5, max: 15, message: '课程编号在 5-10 个字母之间！', trigger: 'blur' }]
}

export const primaryCategoryDescriptionMap = {
  课程辅导:
    '请详细描述一下需要的课程辅导的学习需求，比如:\n我是计算机大二的学生，有一门算法的课我听不懂，具体的课件内容在附件里，需要老师跟着课件给我讲一下，然后可能还有几个题，也需要讲解一下，也一起上传了。',
  作业辅导:
    '请详细描述一下作业辅导的要求，比如：\n我是计算机大二的学生，我有一门算法的作业不会做，具体的作业要求在文件里，需要用到 C++，然后希望老师多写一些注释，不然的话就麻烦老师做完以后给我讲解一下思路。',
  留学申请:
    '请详细描述一下申请文书的要求以及您的个人情况：比如：\n我本科在国内某所211读计算机，现在想申请美国的硕士，方向往 data 方向走，我有两段实习经历，一段项目经验但是感觉很水，希望有大佬可以帮忙看一下，然后搞一下文书。'
}

export const businessTypeAttachmentTipMap = {
  课程辅导:
    '请上传需要讲解的课件资料, 最多上传 5 个文件，如果文件多建议打包成压缩包，建议上传 pdf 噢～避免因为格式问题耽误事儿',
  作业辅导:
    '请上传作业相关的文档, 最多上传 5 个文件，如果文件多建议打包成压缩包，建议上传 pdf 噢～避免因为格式问题耽误事儿',
  留学申请:
    '别忘记上传相关文档噢，最多上传 5 个文件，如果文件多建议打包成压缩包，建议上传 pdf 噢～避免因为格式问题耽误事儿'
}

// Step 2

export const datePickershortcuts = [
  {
    text: '今天',
    value: new Date()
  },
  {
    text: '明天',
    value: () => {
      const date = new Date()
      date.setTime(date.getTime() + 3600 * 1000 * 24)
      return date
    }
  },
  {
    text: '一周以后',
    value: () => {
      const date = new Date()
      date.setTime(date.getTime() + 3600 * 1000 * 24 * 7)
      return date
    }
  }
]

export const budgetOptions = [
  {
    label: '500元以内',
    value: 499
  },
  {
    label: '500 - 1000元',
    value: 999
  },
  {
    label: '1000 - 2000元',
    value: 1999
  },
  {
    value: '2000 - 5000元',
    label: 4999
  },
  {
    value: '5000元以上',
    label: 5001
  }
]
