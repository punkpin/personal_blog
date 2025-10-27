<template>
  <el-container class="manager-container">
    <el-header class="manager-header">
      <div class="header-content">
        <h2>Content Management / Personal Data</h2>
        <div class="user-info">
          <el-tag type="success" size="large">{{ userStore.userInfo?.username || 'Guest' }}</el-tag>
          <el-button type="danger" size="small" @click="userStore.logout">退出登录</el-button>
          <el-button type="primary" size="small" @click="router.push('/')">返回首页</el-button>
        </div>
      </div>
    </el-header>

    <el-main class="manager-main">
      <el-tabs v-model="activeTab" type="border-card">

        <el-tab-pane v-if="userStore.userInfo?.role === 'manager'" label="Manage Articles" name="list">
          <el-table :data="articleStore.getArticles()" style="width: 100%" max-height="600">
            <el-table-column prop="id" label="ID" width="60"></el-table-column>
            <el-table-column prop="title" label="Title"></el-table-column>
            <el-table-column prop="createTime" label="Create Time" width="120"></el-table-column>
            <el-table-column prop="wordCount" label="Words" width="100"></el-table-column>

            <el-table-column label="Actions" width="180">
              <template #default="scope">
                <el-button size="small" @click="handleEdit(scope.row)">
                  Edit
                </el-button>
                <el-popconfirm
                    title="Are you sure to delete this article?"
                    @confirm="handleDelete(scope.row.id)"
                    confirm-button-text="Yes"
                    cancel-button-text="No"
                >
                  <template #reference>
                    <el-button size="small" type="danger">
                      Delete
                    </el-button>
                  </template>
                </el-popconfirm>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <el-tab-pane v-if="userStore.userInfo?.role === 'manager'" :label="formTitle" name="form">
          <el-form :model="articleForm" ref="articleFormRef" :rules="articleRules" label-width="100px" class="article-form">

            <el-form-item label="Title" prop="title">
              <el-input v-model="articleForm.title" placeholder="Enter article title"></el-input>
            </el-form-item>

            <el-form-item label="Image URL" prop="image">
              <el-input v-model="articleForm.image" placeholder="Enter cover image URL (e.g., https://picsum.photos/...)"></el-input>
            </el-form-item>

            <el-form-item label="Description" prop="description">
              <el-input v-model="articleForm.description" type="textarea" :rows="3" placeholder="Enter article short description/abstract"></el-input>
            </el-form-item>

            <el-form-item label="Content (MD)" prop="content">
              <el-input v-model="articleForm.content" type="textarea" :rows="15" placeholder="Enter article content in Markdown format"></el-input>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="submitForm">
                {{ isEditing ? 'Save Changes' : 'Publish Article' }}
              </el-button>
              <el-button v-if="isEditing" @click="resetForm">
                Cancel Edit
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="Personal Data" name="data">
          <el-form :model="userDataForm" ref="userDataFormRef" :rules="userRules" label-width="120px" class="user-data-form">
            <el-form-item label="Avatar">
              <div style="display:flex; align-items:center; gap:16px;">
                <el-avatar :size="60" :src="avatarPreview || userStore.userInfo?.avatar || 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'"></el-avatar>
                <el-upload
                  class="avatar-uploader"
                  :show-file-list="false"
                  :auto-upload="false"
                  accept="image/*"
                  :on-change="onAvatarChange"
                >
                  <el-button>Choose Image</el-button>
                </el-upload>
                <el-button type="warning" plain @click="clearAvatar" v-if="avatarPreview || userStore.userInfo?.avatar">Clear</el-button>
              </div>
            </el-form-item>

            <el-form-item label="Username" prop="username">
              <el-input v-model="userDataForm.username" placeholder="Enter new username"></el-input>
            </el-form-item>

            <el-form-item label="New Password" prop="password">
              <el-input v-model="userDataForm.password" type="password" placeholder="Leave blank if no change"></el-input>
            </el-form-item>

            <el-form-item label="Role" prop="role">
              <el-input v-model="userDataForm.role" disabled></el-input>
            </el-form-item>

            <el-form-item label="Description" prop="description">
              <el-input v-model="userDataForm.description" type="textarea" :rows="3" placeholder="Enter author description"></el-input>
            </el-form-item>

            <el-form-item>
              <el-button type="success" @click="handleUserUpdate">
                Update Profile
              </el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

      </el-tabs>
    </el-main>
  </el-container>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'

import { useArticleStore } from '../stores/articleStore'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const articleStore = useArticleStore()
const userStore = useUserStore()

const activeTab = ref('list')
const articleFormRef = ref(null)
const userDataFormRef = ref(null)
const isEditing = ref(false)

// ****** 文章管理相关状态和方法 ******

// 假设的初始文章表单状态 (请确保此部分在你自己的文件中是完整且正确的)
const initialArticleForm = {
  id: null,
  title: '',
  image: '',
  description: '',
  content: '',
  createTime: '',
  updateTime: '',
};
const articleForm = reactive({...initialArticleForm});

const formTitle = computed(() => isEditing.value ? 'Edit Article' : 'New Article');

// 简单的文章表单验证规则
const articleRules = reactive({
  title: [{ required: true, message: 'Please enter the title', trigger: 'blur' }],
  content: [{ required: true, message: 'Please enter the content', trigger: 'blur' }],
});

const submitForm = () => {
  if (!articleFormRef.value) return;

  articleFormRef.value.validate((valid) => {
    if (valid) {
      if (isEditing.value) {
        articleStore.updateArticle({...articleForm});
        ElMessage.success('Article updated successfully!');
      } else {
        articleStore.addArticle({...articleForm});
        ElMessage.success('Article published successfully!');
        resetForm();
      }
      activeTab.value = 'list';
    } else {
      ElMessage.warning('Please check the input fields.');
      return false;
    }
  });
};

const handleDelete = (id) => {
  articleStore.deleteArticle(id);
  ElMessage.success(`Article ID ${id} deleted.`);
};

const handleEdit = (article) => {
  // 深拷贝对象以避免直接修改 Store 中的数据
  Object.assign(articleForm, article);
  isEditing.value = true;
  activeTab.value = 'form';
};

const resetForm = () => {
  Object.assign(articleForm, initialArticleForm);
  isEditing.value = false;
  // 如果不在编辑模式，则切换回列表
  if (activeTab.value !== 'list') {
    activeTab.value = 'list';
  }
};

// ****** 个人数据管理相关状态和方法 ******

const userDataForm = reactive({
  username: userStore.userInfo?.username || '',
  password: '',
  role: userStore.userInfo?.role || '',
  description: userStore.userInfo?.description || 'A passionate blogger.',
  avatar: userStore.userInfo?.avatar || ''
})

const avatarPreview = ref(userStore.userInfo?.avatar || '')

const onAvatarChange = (file) => {
  const raw = file.raw || file
  if (!raw) return
  const reader = new FileReader()
  reader.onload = () => {
    avatarPreview.value = reader.result
    userDataForm.avatar = reader.result
  }
  reader.readAsDataURL(raw)
}

const clearAvatar = () => {
  avatarPreview.value = ''
  userDataForm.avatar = ''
}

const userRules = reactive({
  username: [{ required: true, message: 'Username is required', trigger: 'blur' }],
  password: [{ min: 6, message: 'Password must be at least 6 characters', trigger: 'blur' }],
})

watch(() => userStore.userInfo, (newInfo) => {
  if (newInfo) {
    userDataForm.username = newInfo.username
    userDataForm.role = newInfo.role
    userDataForm.description = newInfo.description || 'A passionate blogger.'
    userDataForm.password = ''
  }
}, { immediate: true })

const handleUserUpdate = () => {
  if (!userDataFormRef.value) return

  userDataFormRef.value.validate((valid) => {
    if (valid) {
      userStore.updateUserInfo({
        username: userDataForm.username,
        password: userDataForm.password || undefined,
        description: userDataForm.description,
        role: userDataForm.role,
        avatar: userDataForm.avatar
      })
      ElMessage.success('Profile updated successfully!')
      userDataForm.password = ''
    } else {
      ElMessage.warning('Please check the input fields.')
      return false
    }
  })
}

// ******* 权限检查 *******
onMounted(() => {
  // 仅要求登录；文章管理仅管理员可见
  if (!userStore.isLoggedIn) {
    ElMessageBox.alert('Please login to access your personal data.', 'Login Required', {
      confirmButtonText: 'Go to Login',
      callback: () => {
        router.push('/login')
      },
    })
    return
  }
  if (userStore.userInfo.role !== 'manager') {
    activeTab.value = 'data'
  }
})
</script>

<style scoped>
.manager-container {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.manager-header {
  height: 70px;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, .08);
  padding: 0 20px;
  display: flex;
  align-items: center;
}

.header-content {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-content h2 {
  font-size: 20px;
  color: #303133;
  margin: 0;
}

.user-info .el-button {
  margin-left: 10px;
}

.manager-main {
  max-width: 1200px;
  margin: 20px auto;
  padding: 0;
}

.article-form, .user-data-form {
  max-width: 800px;
  padding: 20px;
}
</style>