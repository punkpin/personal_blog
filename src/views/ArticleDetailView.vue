<template>
  <el-container class="detail-container">
    <el-header class="main-header">
      <HeaderComponent />
    </el-header>

    <el-main class="main-content">
      <el-row :gutter="20">
        <el-col :span="18" :xs="24" :sm="24" :md="18" class="article-area">
          <el-card v-if="article" class="article-card">

            <h1 class="article-title">{{ article.title }}</h1>

            <div class="article-meta">
              <span>Create Time: {{ article.createTime }}</span>
              <el-divider direction="vertical" />
              <span>Update Time: {{ article.updateTime }}</span>
              <el-divider direction="vertical" />
              <span>Word Count: {{ (article.wordCount / 1000).toFixed(1) }}k</span>
              <el-divider direction="vertical" />
              <span>Read Time: {{ Math.ceil(article.wordCount / 500) }}min</span>
            </div>

            <el-divider />

            <div class="article-details" v-html="renderedContent"></div>

            <div class="article-footer">
              <el-button type="primary" icon="el-icon-thumb" plain @click="handleLike">Like</el-button>
              <el-button icon="el-icon-chat-dot-round" plain @click="handleComment">Comment ({{ commentCount }})</el-button>
            </div>

            <el-divider></el-divider>

            <div id="comments-section">
              <h3>Comments ({{ commentCount }})</h3>
              <div v-if="article.comments && article.comments.length">
                <el-card v-for="c in article.comments" :key="c.id" style="margin-bottom:10px;">
                  <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                    <el-avatar :size="32">{{ c.author?.[0] || 'G' }}</el-avatar>
                    <strong>{{ c.author }}</strong>
                    <span style="color:#909399; font-size:12px;">{{ new Date(c.time).toLocaleString() }}</span>
                  </div>
                  <div>{{ c.content }}</div>
                </el-card>
              </div>
              <p v-else style="color:#909399;">No comments yet. Be the first to comment!</p>

              <el-form @submit.prevent>
                <el-form-item>
                  <el-input
                    type="textarea"
                    v-model="newComment"
                    :rows="3"
                    placeholder="Share your thoughts..."
                  />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="postComment">Post Comment</el-button>
                  <span style="margin-left:10px; color:#909399; font-size:12px;">
                    {{ userStore.isLoggedIn ? 'Posting as ' + (userStore.userInfo?.username || 'User') : 'Posting as Guest' }}
                  </span>
                </el-form-item>
              </el-form>
            </div>

          </el-card>

          <el-alert
              v-else
              :title="'文章未找到 (ID: ' + articleId + ')'"
              type="warning"
              description="您访问的文章可能已被删除或路径错误。"
              show-icon
              :closable="false"
              style="margin-top: 20px;"
          ></el-alert>

        </el-col>

        <el-col :span="6" :xs="24" :sm="24" :md="6" class="sidebar-area hidden-sm-and-down">
          <el-card class="sidebar-card">
            <template #header>
              <div class="card-header"><span>Catalog</span></div>
            </template>
            <div class="catalog-list">
              <div
                  v-for="heading in catalog"
                  :key="heading.id"
                  :class="['catalog-item', `level-${heading.level}`]"
                  @click="scrollTo(heading.id)"
              >
                <el-link :underline="false">{{ heading.text }}</el-link>
              </div>
              <p v-if="!catalog.length" class="no-toc-tip">No Table of Content generated.</p>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </el-main>
  </el-container>
</template>

<script setup>
import { ref, onMounted, computed, nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'

// 修正后的相对路径
import { useArticleStore } from '../stores/articleStore'
import { useUserStore } from '../stores/userStore'
import HeaderComponent from '../components/HeaderComponent.vue'
import { marked } from 'marked' // 确保已安装：npm install marked

const route = useRoute()
const articleStore = useArticleStore()
const userStore = useUserStore()

const article = ref(null)
const articleId = ref(null)
const catalog = ref([])
const newComment = ref('')
const commentCount = computed(() => (article.value?.comments?.length) || 0)

// 计算属性：将文章的 Markdown 内容渲染为 HTML
const renderedContent = computed(() => {
  if (article.value && article.value.content) {
    // 使用 marked 库将 Markdown 字符串转换为 HTML
    return marked(article.value.content)
  }
  return ''
})

// 生成目录的函数
const generateCatalog = () => {
  if (!article.value) return

  catalog.value = []

  // 确保 DOM 渲染完成
  nextTick(() => {
    const contentContainer = document.querySelector('.article-details')
    if (!contentContainer) return

    // 查找所有 H1 和 H2 标签
    const headings = contentContainer.querySelectorAll('h1, h2')

    headings.forEach((heading, index) => {
      // 为每个标题生成唯一的 ID (用于锚点跳转)
      const id = `heading-${index}`
      heading.setAttribute('id', id)

      catalog.value.push({
        id: id,
        level: parseInt(heading.tagName.replace('H', '')), // 获取级别 (1 或 2)
        text: heading.innerText,
      })
    })
  })
}

// 滚动到指定 ID 锚点
const scrollTo = (id) => {
  const element = document.getElementById(id)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// 底部按钮交互
const handleLike = () => {
  ElMessage.success('Thank you for your like!')
}
const handleComment = () => {
  const el = document.getElementById('comments-section')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const postComment = () => {
  const content = newComment.value.trim()
  if (!content) {
    ElMessage.warning('Please enter a comment.')
    return
  }
  const author = userStore.isLoggedIn ? (userStore.userInfo?.username || 'User') : 'Guest'
  const success = articleStore.addComment(articleId.value, {
    author,
    content,
    time: new Date().toISOString(),
  })
  if (success) {
    newComment.value = ''
    // 刷新文章数据以反映最新的评论
    const refreshed = articleStore.getArticleById(articleId.value)
    if (refreshed) {
      article.value = refreshed
    }
    ElMessage.success('Comment posted!')
  } else {
    ElMessage.error('Failed to post comment.')
  }
}

// 监听页面加载或文章数据变化时生成目录
watch(article, (newArticle) => {
  if (newArticle) {
    generateCatalog()
  }
}, { immediate: true })

onMounted(() => {
  articleId.value = route.params.id

  // 查找文章，此处依赖 articleStore.js 中 getArticleById 的 parseInt(id) 修正
  const foundArticle = articleStore.getArticleById(articleId.value)

  if (foundArticle) {
    article.value = foundArticle
  }
})
</script>

<style scoped>
.detail-container {
  min-height: 100vh;
  background-color: #f5f7fa;
}
.main-header {
  height: 60px;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0,0,0,.08);
  margin-bottom: 20px;
}
.main-content {
  max-width: 1200px;
  margin: 0 auto;
}
.article-card {
  padding: 20px;
}
.article-title {
  font-size: 32px;
  font-weight: bold;
  color: #303133;
  margin-top: 0;
  margin-bottom: 10px;
}
.article-meta span {
  font-size: 14px;
  color: #909399;
}
/* 渲染的 Markdown 内容样式：使用 :deep() 穿透作用域样式 */
.article-details :deep(p) {
  line-height: 1.8;
  color: #606266;
  font-size: 16px;
}
.article-details :deep(h1), .article-details :deep(h2) {
  border-bottom: 1px solid #EBEEF5;
  padding-bottom: 5px;
  margin-top: 25px;
}
.article-details :deep(img) {
  max-width: 100%;
  height: auto;
  border-radius: 4px;
  margin: 10px 0;
}

/* 目录样式 */
.catalog-list {
  padding: 0 10px;
  text-align: left;
}
.catalog-item {
  cursor: pointer;
  line-height: 1.5;
  margin-bottom: 5px;
  transition: color 0.2s;
  font-size: 14px;
}
.catalog-item:hover .el-link {
  color: var(--el-color-primary);
}
.level-1 {
  font-weight: bold;
  margin-top: 10px;
}
.level-2 {
  padding-left: 15px;
  font-size: 13px;
  color: #606266;
}
.no-toc-tip {
  font-size: 12px;
  color: #909399;
}

/* 底部交互按钮 */
.article-footer {
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px dashed #DCDFE6;
  text-align: center;
}
</style>