/**
 * 本地存储工具类
 */

// localStorage 操作
export const localStorage = {
  set(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('localStorage设置失败:', error)
    }
  },

  get(key, defaultValue = null) {
    try {
      const value = window.localStorage.getItem(key)
      return value ? JSON.parse(value) : defaultValue
    } catch (error) {
      console.error('localStorage获取失败:', error)
      return defaultValue
    }
  },

  remove(key) {
    try {
      window.localStorage.removeItem(key)
    } catch (error) {
      console.error('localStorage删除失败:', error)
    }
  },

  clear() {
    try {
      window.localStorage.clear()
    } catch (error) {
      console.error('localStorage清空失败:', error)
    }
  },
}

// sessionStorage 操作
export const sessionStorage = {
  set(key, value) {
    try {
      window.sessionStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('sessionStorage设置失败:', error)
    }
  },

  get(key, defaultValue = null) {
    try {
      const value = window.sessionStorage.getItem(key)
      return value ? JSON.parse(value) : defaultValue
    } catch (error) {
      console.error('sessionStorage获取失败:', error)
      return defaultValue
    }
  },

  remove(key) {
    try {
      window.sessionStorage.removeItem(key)
    } catch (error) {
      console.error('sessionStorage删除失败:', error)
    }
  },

  clear() {
    try {
      window.sessionStorage.clear()
    } catch (error) {
      console.error('sessionStorage清空失败:', error)
    }
  },
}
