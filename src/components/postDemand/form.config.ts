// export const categoryOptions = [{
//   label: '课程辅导',
//   value: 'couse_tutorial',
//   children: [{
//     label: '商科',
//     value: 'business',
//   }]
// }, {
//   label: '作业辅导',
//   value: 'homework_tutorial'
// }, {
//   label: '考前复习',
//   value: 'exam_tutorial'
// }, {
//   label: '申请文书',
//   value: 'statement_tutorial'
// }, {
//   label: '修改简历',
//   value: 'resume_tutorial'
// }, ]

// Step 1
export const majorDirectionOptions = [
  {
    label: '商科',
    value: 'business',
    children: [
      {
        label: '经济',
        value: 'economics'
      },
      {
        label: '金融',
        value: 'finance'
      },
      {
        label: '会计',
        value: 'accounting'
      },
      {
        label: '市场营销',
        value: 'marketing'
      },
      {
        label: '项目管理',
        value: 'project management'
      },
      {
        label: '税务筹划',
        value: 'tax preparation'
      }
    ]
  }
]

export const primaryCategoryOptions = [
  {
    label: '课程辅导',
    value: 'course_tutorial'
  },
  {
    label: '作业辅导',
    value: 'homework_tutorial'
  },
  {
    label: '考前复习',
    value: 'exam_tutorial'
  },
  {
    label: '申请文书',
    value: 'statement_tutorial'
  },
  {
    label: '修改简历',
    value: 'resume_tutorial'
  }
]

export const requestRules = {
  primaryCategory: [{ required: true, message: '请选择需求类型', trigger: 'change' }],
  majorDirection: [
    { required: true, message: '请选择专业方向，这样配对老师更容易噢！', trigger: 'change' }
  ],
  demandDetail: [
    {
      required: true,
      min: 50,
      message: '请详细描述学业需求噢！最少不低于 50 字！',
      trigger: 'blur'
    }
  ],
  universityUuid: [
    { required: true, message: '请选择学校，这样可以帮您更好地配对合适 tutor!', trigger: 'blur' }
  ],
  courseCode: [{ min: 5, max: 15, message: '课程编号在 5-15 个字母之间！', trigger: 'blur' }]
}

export const primaryCategoryDescriptionMap = {
  couse_tutorial:
    '请详细描述一下需要的课程辅导的学习需求，比如:\n我是计算机大二的学生，有一门算法的课我听不懂，具体的课件内容在附件里，需要老师跟着课件给我讲一下，然后可能还有几个题，也需要讲解一下，也一起上传了。',
  homework_tutorial:
    '请详细描述一下作业辅导的要求，比如：\n我是计算机大二的学生，我有一门算法的作业不会做，具体的作业要求在文件里，需要用到 C++，然后希望老师多写一些注释，不然的话就麻烦老师做完以后给我讲解一下思路。',
  exam_tutorial:
    '请详细描述一下考试辅导的要求：比如：\n我是计算机大二的学生，我有一门算法的考试需要复习，但是平常学的不是很好，听不太懂，然后 past paper 现在也看不懂，希望老师讲解一下 past paper',
  statement_tutorial:
    '请详细描述一下申请文书的要求以及您的个人情况，比如：\n我本科在曼彻斯特大学读计算机，现在想申请美国的硕士，方向向往 data 方向走，然后我有2段实习经验，一段项目经验但是感觉很水，求大佬帮忙搞一下文书。',
  resume_tutorial: '请详细描述一下简历修改的要求以及您的个人情况，比如：\n'
}

export const primaryCategoryAttachmentTipMap = {
  couse_tutorial:
    '请上传需要讲解的课件资料, 最多上传 10 个文件，如果文件多建议打包成压缩包，建议上传 pdf 噢～避免因为格式问题耽误事儿',
  homework_tutorial:
    '请上传作业相关的文档, 最多上传 10 个文件，如果文件多建议打包成压缩包，建议上传 pdf 噢～避免因为格式问题耽误事儿',
  exam_tutorial:
    '请上传考试相关的复习文档或者 pastpaper ，最多上传 10 个文件，如果文件多建议打包成压缩包，建议上传 pdf 噢～避免因为格式问题耽误事儿',
  statement_tutorial:
    '别忘记上传相关文档噢，最多上传 10 个文件，如果文件多建议打包成压缩包，建议上传 pdf 噢～',
  resume_tutorial: '记得上传你原有的简历噢！'
}

// Step 2

export const supportCurrency = [
  {
    label: '人民币',
    value: 'CNY'
  },
  {
    label: '美元',
    value: 'USD'
  },
  {
    label: '英镑',
    value: 'GBP'
  },
  {
    label: '澳币',
    value: 'AUD'
  },
  {
    label: '加元',
    value: 'CAD'
  },
  {
    label: '港币',
    value: 'HKD'
  }
]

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
