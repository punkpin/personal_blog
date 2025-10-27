<template>
  <el-container class="login-container">
    <el-card class="login-card">
      <div class="card-header">
        <h1>Sign In</h1>
        <router-link to="/" class="back-home-link">Back to the Home</router-link>
      </div>

      <el-form :model="loginForm" ref="loginFormRef" :rules="rules" class="login-form">

        <el-form-item prop="username">
          <label>Username</label>
          <el-input
              v-model="loginForm.username"
              placeholder="6-20 letters or digits"
              prefix-icon="el-icon-user"
              size="large"
              autocomplete="username"
          ></el-input>
        </el-form-item>

        <el-form-item prop="password">
          <label>Password</label>
          <el-input
              v-model="loginForm.password"
              placeholder="6-20 digits or letters"
              prefix-icon="el-icon-lock"
              type="password"
              size="large"
              show-password
              autocomplete="current-password"
          ></el-input>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" class="login-button" @click="submitLogin">
            Login
          </el-button>
        </el-form-item>
      </el-form>

      <div class="sign-up-area">
        Don't have an account? <router-link to="/signup" class="sign-up-link">Sign Up</router-link>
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
const loginFormRef = ref(null)

// 登录表单数据
const loginForm = reactive({
  username: '',
  password: ''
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

// 表单验证规则
const rules = reactive({
  username: [
    { required: true, message: 'Username is required', trigger: 'blur' },
    { min: 3, message: 'Username length should be at least 3', trigger: 'blur' },
  ],
  password: [
    { required: true, validator: passwordValidator, trigger: 'blur' }
  ]
})

// 提交登录表单
const submitLogin = () => {
  if (!loginFormRef.value) return

  loginFormRef.value.validate((valid) => {
    if (valid) {
      // 调用 Store 中的登录方法
      const success = userStore.login(loginForm.username, loginForm.password)

      if (success) {
        // 登录成功后跳转到首页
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
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f7fa;
}
.login-card {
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
.login-form {
  text-align: left;
}
.login-button {
  width: 100%;
  height: 40px;
  margin-top: 15px;
}
.el-form-item label {
  font-weight: bold;
  display: block;
  margin-bottom: 5px;
}
.sign-up-area {
  margin-top: 20px;
  font-size: 14px;
  color: #606266;
}
.sign-up-link {
  color: var(--el-color-primary);
  text-decoration: none;
}
</style>