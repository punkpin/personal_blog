import { createRouter, createWebHashHistory } from 'vue-router'

// 导入视图组件
const ArticleListView = () => import('../views/ArticleListView.vue')
const LoginView = () => import('../views/LoginView.vue')
const RegisterView = () => import('../views/RegisterView.vue')
const ArticleDetailView = () => import('../views/ArticleDetailView.vue')
const ManagerView = () => import('../views/ManagerView.vue')

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ArticleListView
    },
    // 登录路由
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    // 注册路由
    {
      path: '/signup',
      name: 'signup',
      component: RegisterView
    },
    // 文章详情页路由
    {
      path: '/article/:id',
      name: 'detail',
      component: ArticleDetailView
    },
      //内容管理页路由
    {
      path: '/manager',
      name: 'manager',
      component: ManagerView
    },
    {
    path:'/:pathMatch(.*)*',
      redirect:'/'
    }
  ]
})

export default router