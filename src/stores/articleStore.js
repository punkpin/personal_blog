// src/stores/articleStore.js

import { defineStore } from 'pinia'
import { ref, computed } from 'vue' // 引入 computed

const initialArticles = [
    // 初始文章数据：移除固定的 wordCount 和 likeCount
    {
        id: 1,
        title: 'Vue 3 Composition API 初探与实践',
        description: '深入理解 Vue 3 的 Composition API，学习如何使用 setup 函数、ref 和 reactive 构建可复用、高内聚的组件逻辑。',
        content: "# Vue 3 Composition API 初探与实践\n\n## 什么是 Composition API?\n\nComposition API 是 Vue 3 引入的一套新的 API，旨在解决 Vue 2 中 Options API 在大型应用中遇到的可维护性问题，特别是**逻辑复用**和**类型推导**的挑战。它允许开发者将组件的逻辑代码按照**功能**进行组织，而不是按照选项（data, methods, computed）进行组织。\n\n### 核心概念\n\n1.  **`setup()` 函数**：组件创建之初执行的函数，用于初始化响应式状态、计算属性和方法，并返回给模板使用。\n2.  **`ref` 和 `reactive`**：用于声明响应式状态。\n3.  **生命周期钩子**：如 `onMounted`, `onUpdated` 等，它们被导入并在 `setup` 内部调用。\n\n## 实践：计数器组件\n\n```javascript\nimport { ref, onMounted } from 'vue'\n\nexport default {\n  setup() {\n    const count = ref(0)\n\n    function increment() {\n      count.value++\n    }\n\n    onMounted(() => {\n      console.log('Component mounted!')\n    })\n\n    return {\n      count,\n      increment\n    }\n  }\n}\n```\n\n这就是 Composition API 的魅力所在，它让逻辑更清晰、更易于提取和测试。",
        image: 'https://picsum.photos/400/200?random=1',
        createTime: '2024.03.15',
        updateTime: '2024.03.15',
        isLiked: false,
        comments: [],
    },
    {
        id: 2,
        title: '使用 Element Plus 构建响应式布局',
        description: '本文介绍了如何利用 Element Plus 的 Grid 系统和内置样式，快速实现符合移动端和桌面端需求的响应式布局。',
        content: "# Element Plus 响应式布局指南\n\n## Grid 网格系统\n\nElement Plus 的网格系统基于 24 列，可以轻松实现页面布局。我们使用 `<el-row>` 和 `<el-col>` 组件来实现。\n\n### 基础用法\n\n一行可以包含 24 列，通过设置 `span` 属性来分配宽度。\n\n```html\n<el-row>\n  <el-col :span=\"12\">12 列</el-col>\n  <el-col :span=\"12\">12 列</el-col>\n</el-row>\n```\n\n## 响应式设计\n\nElement Plus 提供了 `xs` (超小屏幕)、`sm` (小屏幕)、`md` (中屏幕)、`lg` (大屏幕) 和 `xl` (超大屏幕) 属性，允许你为不同屏幕尺寸设置不同的列宽。\n\n### 示例\n\n```html\n<el-row>\n  \n  <el-col :xs=\"24\" :md=\"12\">Responsive Column</el-col>\n  <el-col :xs=\"24\" :md=\"12\">Responsive Column</el-col>\n</el-row>\n```\n\n使用这些属性，我们可以轻松构建一个既适应手机屏幕又适应桌面屏幕的优雅博客页面。",
        image: 'https://picsum.photos/400/200?random=2',
        createTime: '2024.03.01',
        updateTime: '2024.03.05',
        isLiked: true,
        comments: [],
    },
]

export const useArticleStore = defineStore('article', () => {
    const articles = ref(initialArticles)

    // 1. 模拟点赞数据 (使用 Map 确保响应性)
    const likesMap = ref(new Map([
        [1, 120], // ID 1 初始有 120 赞
        [2, 85],  // ID 2 初始有 85 赞
    ]))

    // 2. 核心 Getter：计算 wordCount 并合并 likeCount
    const processedArticles = computed(() => {
        return articles.value.map(article => {
            // 动态计算 wordCount: 移除 Markdown 标记，然后计算剩余字符数 (简化计算)
            const wordCount = article.content
                .replace(/#+\s*/g, '')
                .replace(/`{3}[\s\S]*?`{3}/g, '')
                .replace(/\s+/g, ' ')
                .trim().length

            // 获取当前的点赞数 (如果不存在则为 0)
            const likeCount = likesMap.value.get(article.id) || 0

            return {
                ...article,
                wordCount,  // 动态计算的值
                likeCount,  // 动态获取的值
            }
        })
    })


    // 3. 修正 Getter：获取文章列表 (现在返回计算后的列表)
    const getArticles = () => {
        return processedArticles.value
    }

    // 4. 修正 Getter：根据 ID 获取单篇文章 (从计算后的列表中查找)
    const getArticleById = (id) => {
        const articleId = parseInt(id)
        return processedArticles.value.find(article => article.id === articleId)
    }

    // 5. 修正 Action：切换点赞状态 (同时更新 isLiked 和 likesMap)
    const toggleLike = (id) => {
        const articleId = parseInt(id)
        const index = articles.value.findIndex(a => a.id === articleId)

        if (index !== -1) {
            const article = articles.value[index]

            // 切换 isLiked 状态 (直接修改 articles 数组中的对象)
            article.isLiked = !article.isLiked

            // 更新 likesMap 中的计数 (触发 processedArticles 重新计算)
            const currentLikes = likesMap.value.get(articleId) || 0
            const newLikes = article.isLiked ? currentLikes + 1 : currentLikes - 1
            likesMap.value.set(articleId, newLikes)
        }
    }

    // ... (其他管理方法，如 addArticle, deleteArticle)
    const addComment = (id, comment) => {
        const articleId = parseInt(id)
        const index = articles.value.findIndex(a => a.id === articleId)
        if (index !== -1) {
            const withId = { id: Date.now(), ...comment }
            if (!Array.isArray(articles.value[index].comments)) {
                articles.value[index].comments = []
            }
            articles.value[index].comments.push(withId)
            return true
        }
        return false
    }

    return {
        // 暴露 articles 原始状态 (用于 ManagerView) 和 Getters/Actions
        articles,
        getArticles,
        getArticleById,
        toggleLike,
        addComment,
        // ...
    }
})