import type { FormItemRule } from "element-plus"
import type { Arrayable } from "element-plus/es/utils"

export const phoneRules: Partial<Record<string, Arrayable<FormItemRule>>> = {
  phone: [
    { required: true, message: '手机号必填', trigger: 'blur' },
    { pattern: /^[0-9]{11}$/, message: '用户名必须是11位数字', trigger: 'blur' }
  ],
  verificationCode: [
    { required: true, message: '验证码必填', trigger: 'blur' },
    { pattern: /^[0-9]{6}$/, message: '验证码必须是6位数字', trigger: 'blur' }
  ]
}

// export const emailRules: Partial<Record<string, Arrayable<FormItemRule>>> = {
//   email: [
//     { required: true, message: '邮箱必填', trigger: 'blur' },
//     { type: 'email', message: '请输入正确的邮箱', trigger: 'blur' }
//   ],
//   verificationCode: [
//     { required: true, message: '验证码必填', trigger: 'blur' },
//     { pattern: /^[0-9]{6}$/, message: '验证码必须是6位数字', trigger: 'blur' }
//   ]
// }

export const emailRules = [
  { required: true, message: '邮箱必填', trigger: 'blur' },
  { type: 'email', message: '请输入正确的邮箱', trigger: 'blur' }
]

export const verificationCodeRules = [
  { required: true, message: '验证码必填', trigger: 'blur' },
  { pattern: /^[0-9]{6}$/, message: '验证码必须是6位数字', trigger: 'blur' }
]
