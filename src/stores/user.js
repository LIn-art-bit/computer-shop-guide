import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { localStorage } from '@/utils/storage'

export const useUserStore = defineStore('user', () => {
  // 状态
  const userInfo = ref(localStorage.get('userInfo', null))
  const token = ref(localStorage.get('token', ''))
  const isLoggedIn = computed(() => !!token.value)

  // 登录
  const login = async loginForm => {
    try {
      // 这里应该调用登录API
      // const response = await loginApi(loginForm)

      // 模拟登录成功
      const mockUserInfo = {
        id: 1,
        username: loginForm.username,
        email: 'user@example.com',
        avatar: 'https://via.placeholder.com/64x64',
        role: 'user',
      }
      const mockToken = `mock-jwt-token-${Date.now()}`

      userInfo.value = mockUserInfo
      token.value = mockToken

      // 保存到本地存储
      localStorage.set('userInfo', mockUserInfo)
      localStorage.set('token', mockToken)

      return { success: true, data: mockUserInfo }
    } catch (error) {
      console.error('登录失败:', error)
      return { success: false, message: error.message }
    }
  }

  // 退出登录
  const logout = () => {
    userInfo.value = null
    token.value = ''
    localStorage.remove('userInfo')
    localStorage.remove('token')
  }

  // 更新用户信息
  const updateUserInfo = newUserInfo => {
    userInfo.value = { ...userInfo.value, ...newUserInfo }
    localStorage.set('userInfo', userInfo.value)
  }

  return {
    // 状态
    userInfo,
    token,
    isLoggedIn,

    // 方法
    login,
    logout,
    updateUserInfo,
  }
})
