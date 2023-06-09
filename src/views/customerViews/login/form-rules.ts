export const phoneRules = [
  { required: true, message: '手机号必填', trigger: 'blur' },
  { pattern: /^[0-9]{11}$/, message: '手机号必须是11位数字' }
]

export const emailRules = [
  { required: true, message: '邮箱必填', trigger: 'blur' },
  { type: 'email', message: '请输入正确的邮箱' }
]

export const verificationCodeRules = [
  { required: true, message: '验证码必填', trigger: 'blur' },
  { pattern: /^[0-9]{6}$/, message: '验证码必须是6位数字', trigger: 'blur' }
]
