export const phoneRules = {
  phone: [
    { required: true, message: '手机号必填', trigger: 'blur' },
    { pattern: /^[0-9]{11}$/, message: '用户名必须是11位数字', trigger: 'blur' }
  ],
  verify_code: [
    { required: true, message: '验证码必填', trigger: 'blur' },
    { pattern: /^[0-9]{6}$/, message: '验证码必须是6位数字', trigger: 'blur' }
  ]
}

export const emailRules = {
  email: [
    { required: true, message: '邮箱必填', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱', trigger: 'blur' }
  ],
  verify_code: [
    { required: true, message: '验证码必填', trigger: 'blur' },
    { pattern: /^[0-9]{6}$/, message: '验证码必须是6位数字', trigger: 'blur' }
  ]
}
