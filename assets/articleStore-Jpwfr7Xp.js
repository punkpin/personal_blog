import{x as a,j as c,l as m}from"./index-Be3ts641.js";const d=[{id:1,title:"Vue 3 Composition API 初探与实践",description:"深入理解 Vue 3 的 Composition API，学习如何使用 setup 函数、ref 和 reactive 构建可复用、高内聚的组件逻辑。",content:`# Vue 3 Composition API 初探与实践

## 什么是 Composition API?

Composition API 是 Vue 3 引入的一套新的 API，旨在解决 Vue 2 中 Options API 在大型应用中遇到的可维护性问题，特别是**逻辑复用**和**类型推导**的挑战。它允许开发者将组件的逻辑代码按照**功能**进行组织，而不是按照选项（data, methods, computed）进行组织。

### 核心概念

1.  **\`setup()\` 函数**：组件创建之初执行的函数，用于初始化响应式状态、计算属性和方法，并返回给模板使用。
2.  **\`ref\` 和 \`reactive\`**：用于声明响应式状态。
3.  **生命周期钩子**：如 \`onMounted\`, \`onUpdated\` 等，它们被导入并在 \`setup\` 内部调用。

## 实践：计数器组件

\`\`\`javascript
import { ref, onMounted } from 'vue'

export default {
  setup() {
    const count = ref(0)

    function increment() {
      count.value++
    }

    onMounted(() => {
      console.log('Component mounted!')
    })

    return {
      count,
      increment
    }
  }
}
\`\`\`

这就是 Composition API 的魅力所在，它让逻辑更清晰、更易于提取和测试。`,image:"https://picsum.photos/400/200?random=1",createTime:"2024.03.15",updateTime:"2024.03.15",isLiked:!1,comments:[]},{id:2,title:"使用 Element Plus 构建响应式布局",description:"本文介绍了如何利用 Element Plus 的 Grid 系统和内置样式，快速实现符合移动端和桌面端需求的响应式布局。",content:`# Element Plus 响应式布局指南

## Grid 网格系统

Element Plus 的网格系统基于 24 列，可以轻松实现页面布局。我们使用 \`<el-row>\` 和 \`<el-col>\` 组件来实现。

### 基础用法

一行可以包含 24 列，通过设置 \`span\` 属性来分配宽度。

\`\`\`html
<el-row>
  <el-col :span="12">12 列</el-col>
  <el-col :span="12">12 列</el-col>
</el-row>
\`\`\`

## 响应式设计

Element Plus 提供了 \`xs\` (超小屏幕)、\`sm\` (小屏幕)、\`md\` (中屏幕)、\`lg\` (大屏幕) 和 \`xl\` (超大屏幕) 属性，允许你为不同屏幕尺寸设置不同的列宽。

### 示例

\`\`\`html
<el-row>
  
  <el-col :xs="24" :md="12">Responsive Column</el-col>
  <el-col :xs="24" :md="12">Responsive Column</el-col>
</el-row>
\`\`\`

使用这些属性，我们可以轻松构建一个既适应手机屏幕又适应桌面屏幕的优雅博客页面。`,image:"https://picsum.photos/400/200?random=2",createTime:"2024.03.01",updateTime:"2024.03.05",isLiked:!0,comments:[]}],A=a("article",()=>{const o=c(d),l=c(new Map([[1,120],[2,85]])),r=m(()=>o.value.map(e=>{const t=e.content.replace(/#+\s*/g,"").replace(/`{3}[\s\S]*?`{3}/g,"").replace(/\s+/g," ").trim().length,s=l.value.get(e.id)||0;return{...e,wordCount:t,likeCount:s}}));return{articles:o,getArticles:()=>r.value,getArticleById:e=>{const t=parseInt(e);return r.value.find(s=>s.id===t)},toggleLike:e=>{const t=parseInt(e),s=o.value.findIndex(n=>n.id===t);if(s!==-1){const n=o.value[s];n.isLiked=!n.isLiked;const i=l.value.get(t)||0,u=n.isLiked?i+1:i-1;l.value.set(t,u)}},addComment:(e,t)=>{const s=parseInt(e),n=o.value.findIndex(i=>i.id===s);if(n!==-1){const i={id:Date.now(),...t};return Array.isArray(o.value[n].comments)||(o.value[n].comments=[]),o.value[n].comments.push(i),!0}return!1}}});export{A as u};
