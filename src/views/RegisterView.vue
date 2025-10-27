<template>
  <el-container class="register-container">
    <el-card class="register-card">
      <div class="card-header">
        <h1>Sign Up</h1>
        <router-link to="/" class="back-home-link">Back to the Home</router-link>
      </div>

      <el-form :model="registerForm" ref="registerFormRef" :rules="rules" class="register-form">

        <el-form-item prop="username">
          <label>Username</label>
          <el-input
              v-model="registerForm.username"
              placeholder="6-20 letters or digits"
              prefix-icon="el-icon-user"
              size="large"
              autocomplete="username"
          ></el-input>
        </el-form-item>

        <el-form-item prop="password">
          <label>Password</label>
          <el-input
              v-model="registerForm.password"
              placeholder="6-20 digits or letters"
              prefix-icon="el-icon-lock"
              type="password"
              size="large"
              show-password
              autocomplete="new-password"
          ></el-input>
        </el-form-item>

        <el-form-item prop="confirmPassword">
          <label>Confirm Password</label>
          <el-input
              v-model="registerForm.confirmPassword"
              placeholder="Re-enter password"
              prefix-icon="el-icon-lock"
              type="password"
              size="large"
              show-password
              autocomplete="new-password"
          ></el-input>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" class="register-button" @click="submitRegister">
            Sign Up
          </el-button>
        </el-form-item>
      </el-form>

      <div class="login-area">
        Already have an account? <router-link to="/login" class="login-link">Sign In</router-link>
      </div>
    </el-card>
  </el-container>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

import { useUserStore } from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()
const registerFormRef = ref(null)

// 注册表单数据
const registerForm = reactive({
  username: '',
  password: '',
  confirmPassword: ''
})

// 密码校验规则与 Store 中的正则保持一致 (6-20位数字或字母的组合)
const passwordValidator = (rule, value, callback) => {
  const regex = /^[a-zA-Z0-9]{6,20}$/;
  if (!value) {
    callback(new Error('Password is required'));
  } else if (!regex.test(value)) {
    callback(new Error('Password must be 6-20 characters (letters and numbers only)'));
  } else {
    callback();
  }
};

// 确认密码校验
const confirmPasswordValidator = (rule, value, callback) => {
  if (!value) {
    callback(new Error('Please confirm your password'));
  } else if (value !== registerForm.password) {
    callback(new Error('The two passwords do not match!'));
  } else {
    callback();
  }
};

// 表单验证规则
const rules = reactive({
  username: [
    { required: true, message: 'Username is required', trigger: 'blur' },
    { min: 3, message: 'Username length should be at least 3', trigger: 'blur' },
  ],
  password: [
    { required: true, validator: passwordValidator, trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, validator: confirmPasswordValidator, trigger: 'blur' }
  ]
})

// 提交注册表单
const submitRegister = () => {
  if (!registerFormRef.value) return

  registerFormRef.value.validate((valid) => {
    if (valid) {
      // 调用 Store 中的注册方法
      const success = userStore.register(registerForm.username, registerForm.password)

      if (success) {
        // 注册成功后跳转到首页 (Store 中已自动登录)
        router.push('/')
      }
      // 失败信息已在 userStore 中通过 ElMessage 提示
    } else {
      ElMessage.warning('Please complete the form correctly.')
      return false
    }
  })
}

// 如果用户已经登录，则直接跳转到首页
onMounted(() => {
  if (userStore.isLoggedIn) {
    router.push('/')
  }
})
</script>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f7fa;
}
.register-card {
  width: 380px;
  padding: 30px;
  text-align: center;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}
.card-header h1 {
  margin: 0;
  font-size: 28px;
  color: #303133;
}
.back-home-link {
  color: var(--el-color-primary);
  text-decoration: none;
  font-size: 14px;
}
.back-home-link:hover {
  text-decoration: underline;
}
.register-form {
  text-align: left;
}
.register-button {
  width: 100%;
  height: 40px;
  margin-top: 15px;
}
.el-form-item label {
  font-weight: bold;
  display: block;
  margin-bottom: 5px;
}
.login-area {
  margin-top: 20px;
  font-size: 14px;
  color: #606266;
}
.login-link {
  color: var(--el-color-primary);
  text-decoration: none;
}
</style>