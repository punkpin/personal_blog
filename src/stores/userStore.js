// src/stores/userStore.js

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'

// --- 模拟数据持久化键 ---
const USERS_KEY = 'blog_users'
const LOGGED_USER_KEY = 'blog_logged_user'

// --- 密码校验规则 ---
// 6-20位数字或字母的组合
const PASSWORD_REGEX = /^[a-zA-Z0-9]{6,20}$/;

// --- 模拟初始用户列表 ---
const initialUserList = [
    {
        id: 101,
        username: 'Manager',
        // 修正：初始密码必须符合新规则 (admin123 符合 6-20位数字或字母的组合)
        password: 'admin123',
        role: 'manager',
        description: 'The primary administrator of this blog.',
        avatar: ''
    }
];

// --- 密码校验函数 ---
const validatePassword = (password) => {
    if (!PASSWORD_REGEX.test(password)) {
        ElMessage.error('Password must be 6-20 characters and contain only letters and numbers.');
        return false;
    }
    return true;
}

// --- 获取持久化数据或使用初始数据 ---
const getInitialUsers = () => {
    const storedUsers = localStorage.getItem(USERS_KEY)
    if (storedUsers) {
        return JSON.parse(storedUsers);
    }
    return initialUserList;
}

// --- 定义 Store ---
export const useUserStore = defineStore('user', () => {
    const userList = ref(getInitialUsers());

    const storedUser = localStorage.getItem(LOGGED_USER_KEY)
    const userInfo = ref(storedUser ? JSON.parse(storedUser) : null)

    const isLoggedIn = computed(() => !!userInfo.value)

    // ------------------------- 辅助函数 -------------------------

    const saveUsers = () => {
        localStorage.setItem(USERS_KEY, JSON.stringify(userList.value));
    }

    const setLoggedInUser = (user) => {
        userInfo.value = user;
        localStorage.setItem(LOGGED_USER_KEY, JSON.stringify(user));
    }

    // ------------------------- Actions (操作) -------------------------

    // 1. 登录功能
    const login = (username, password) => {
        // 查找用户
        const foundUser = userList.value.find(u => u.username === username);

        if (!foundUser) {
            ElMessage.error('Login failed: User not found.');
            return false;
        }

        // 模拟密码校验 (所有密码均已强制符合规则)
        if (foundUser.password !== password) {
            ElMessage.error('Login failed: Incorrect password.');
            return false;
        }

        // 登录成功
        setLoggedInUser(foundUser);
        ElMessage.success(`Welcome back, ${foundUser.username}!`);
        return true;
    }

    // 2. 登出功能
    const logout = () => {
        userInfo.value = null;
        localStorage.removeItem(LOGGED_USER_KEY);
        ElMessage.info('Logged out successfully.');
    }

    // 3. 注册功能 (强制密码格式校验)
    const register = (username, password) => {
        // 检查密码格式
        if (!validatePassword(password)) {
            return false;
        }

        // 检查用户名是否已存在
        if (userList.value.some(u => u.username === username)) {
            ElMessage.warning('Registration failed: Username already exists.');
            return false;
        }

        const newUser = {
            id: Date.now(),
            username,
            password,
            role: 'user',
            description: 'New user joined the blog.',
            avatar: ''
        };

        userList.value.push(newUser);
        saveUsers();

        // 注册成功后自动登录
        setLoggedInUser(newUser);
        ElMessage.success('Registration successful! You are now logged in.');
        return true;
    }

    // 4. 更新用户信息 (强制密码格式校验)
    const updateUserInfo = (data) => {
        if (!userInfo.value) {
            return;
        }

        // 如果用户输入了新密码，且格式不正确，则阻止更新
        if (data.password && !validatePassword(data.password)) {
            return;
        }

        const index = userList.value.findIndex(u => u.id === userInfo.value.id);

        if (index !== -1) {
            const userToUpdate = userList.value[index];

            // 1. 更新 userList 中的用户数据
            userToUpdate.username = data.username;
            userToUpdate.description = data.description;
            if (data.password) {
                userToUpdate.password = data.password;
            }
            if (Object.prototype.hasOwnProperty.call(data, 'avatar')) {
                userToUpdate.avatar = data.avatar || ''
            }

            // 2. 更新当前登录的 userInfo 响应式状态
            userInfo.value = { ...userToUpdate };

            // 3. 保存到持久化存储
            saveUsers();
            localStorage.setItem(LOGGED_USER_KEY, JSON.stringify(userInfo.value));
        }
    }

    // ------------------------- 返回状态和方法 -------------------------
    return {
        userInfo,
        isLoggedIn,
        login,
        logout,
        register,
        updateUserInfo,
    }
})