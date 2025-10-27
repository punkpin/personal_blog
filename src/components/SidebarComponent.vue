<template>
  <el-card class="sidebar-card author-card">
    <div class="author-info">
      <el-avatar :size="80" :src="userStore.userInfo?.avatar || 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'"></el-avatar>

      <h3 class="blog-name">{{ userStore.userInfo?.username || 'Blog Name' }}</h3>

      <p class="description">
        {{ userStore.userInfo?.role === 'manager' ? 'Admin / Author Description' : 'Author Description' }}</p>

      <div v-if="userStore.isLoggedIn" class="user-status">
        <el-tag type="success" size="large">{{ userStore.userInfo.username }}</el-tag>
        <el-button type="text" @click="goToManager" class="manager-link">个人中心</el-button>
        <el-button type="danger" plain size="small" @click="userStore.logout">退出</el-button>
      </div>
      <div v-else class="user-status">
        <el-button type="primary" size="small" @click="goToLogin">Login/Sign up</el-button>
      </div>

    </div>

    <el-divider></el-divider>

    <div class="link-section">
      <el-link icon="el-icon-link" href="#" target="_blank">GitHub</el-link>
      <el-link icon="el-icon-link" href="#" target="_blank">Bilibili</el-link>
    </div>
  </el-card>

  <el-card class="sidebar-card announcement-card">
    <template #header>
      <div class="card-header"><span>Announcement</span></div>
    </template>
    <p class="announcement-content">欢迎来到我的个人博客，所有内容均为原创，持续更新中！</p>
    <div class="release-time">Release Time: 2024.10.27</div>
  </el-card>
</template>

<script setup>
import {useRouter} from 'vue-router'
import {useUserStore} from '../stores/userStore'

const router = useRouter()
const userStore = useUserStore()

const goToLogin = () => {
  router.push('/login')
}
const goToManager = () => {
  router.push('/manager')
}
</script>

<style scoped>
.sidebar-card {
  margin-bottom: 20px;
  text-align: center;
}

.author-info {
  padding: 10px 0;
}

.blog-name {
  margin: 10px 0 5px 0;
  font-size: 18px;
  font-weight: bold;
}

.description {
  color: #909399;
  font-size: 14px;
  margin-bottom: 15px;
}

.user-status {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.manager-link {
  font-size: 12px;
}

.link-section {
  display: flex;
  justify-content: space-around;
  padding-bottom: 5px;
}

.announcement-content {
  font-size: 14px;
  line-height: 1.6;
  color: #606266;
}

.release-time {
  margin-top: 10px;
  font-size: 12px;
  color: #C0C4CC;
}
</style>