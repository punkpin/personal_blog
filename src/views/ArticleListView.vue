<template>
  <el-container class="list-container">
    <el-header class="main-header">
      <HeaderComponent />
    </el-header>

    <el-main class="main-content">
      <el-row :gutter="20">
        <el-col :span="18" :xs="24" :sm="24" :md="18" class="article-list-area">

          <el-card
              v-for="article in articleStore.articles"
              :key="article.id"
              class="article-card"
              shadow="hover"
              @click="goToDetail(article.id)"
          >
            <el-row :gutter="20">
              <el-col :span="6" :xs="24" :sm="6" class="image-col">
                <div class="article-image-wrapper">
                  <el-image :src="article.image" fit="cover" class="article-image" loading="lazy"></el-image>
                </div>
              </el-col>

              <el-col :span="18" :xs="24" :sm="18">
                <h2 class="article-title">{{ article.title }}</h2>

                <p class="article-description">{{ article.description }}</p>

                <div class="article-meta">
                  <span>Create Time: {{ article.createTime }}</span>
                  <el-divider direction="vertical"></el-divider>
                  <span>Word Count: {{ (article.wordCount / 1000).toFixed(1) }}k</span>
                  <el-divider direction="vertical"></el-divider>
                  <el-button type="text" @click.stop="goToDetail(article.id)">阅读更多 &gt;</el-button>
                </div>
              </el-col>
            </el-row>
          </el-card>

          <div class="pagination-wrapper">
            <el-pagination layout="prev, pager, next" :total="articleStore.articles.length" :page-size="5"></el-pagination>
          </div>

        </el-col>

        <el-col :span="6" :xs="24" :sm="24" :md="6" class="sidebar-area">
          <SidebarComponent />
        </el-col>
      </el-row>
    </el-main>
  </el-container>
</template>

<script setup>
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'
import {useArticleStore} from '../stores/articleStore'
import HeaderComponent from '../components/HeaderComponent.vue'
import SidebarComponent from '../components/SidebarComponent.vue'

const router = useRouter()
const articleStore = useArticleStore()

const goToDetail = (id) => {
  router.push(`/article/${id}`)
}

// 模拟加载逻辑
onMounted(() => {
  // 可以在这里模拟数据加载动画或 API 调用
})
</script>

<style scoped>
.list-container {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.main-header {
  height: 60px; /* 假设头部高度 */
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, .08);
  margin-bottom: 20px;
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
}

/* 文章卡片样式 */
.article-card {
  margin-bottom: 20px;
  cursor: pointer;
}

.article-card:hover {
  border-color: var(--el-color-primary);
}

.article-image-wrapper {
  overflow: hidden;
  height: 150px; /* 固定图片高度 */
}

.article-image {
  width: 100%;
  height: 100%;
  transition: transform 0.3s ease;
}

.article-card:hover .article-image {
  transform: scale(1.05); /* 悬停放大效果 */
}

.article-title {
  font-size: 20px;
  font-weight: bold;
  margin-top: 0;
  margin-bottom: 10px;
  color: #303133;
}

.article-description {
  font-size: 14px;
  color: #606266;
  line-height: 1.6;
  /* 限制行数 */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  height: 67px; /* 3行文字大致高度 */
  margin-bottom: 10px;
}

.article-meta span {
  font-size: 12px;
  color: #909399;
}

.pagination-wrapper {
  text-align: center;
  padding: 20px 0;
}

/* 响应式调整 */
@media (max-width: 992px) {
  /* 平板及以下，侧边栏在文章列表下方 */
  .article-list-area {
    order: 2; /* 让文章列表在侧边栏上方 */
  }

  .sidebar-area {
    order: 1; /* 让侧边栏在顶部 */
  }

  .image-col {
    /* 在小屏幕上图片占据全部宽度 */
    max-width: 100%;
    margin-bottom: 10px;
  }

  .article-image-wrapper {
    height: 200px;
  }
}
</style>