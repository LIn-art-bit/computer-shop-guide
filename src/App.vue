<script setup>
import { RouterView } from 'vue-router'
import { ref } from 'vue'

const isCollapse = ref(false)

const handleMenuCollapse = () => {
  isCollapse.value = !isCollapse.value
}
</script>

<template>
  <el-container class="app-container">
    <!-- 顶部导航栏 -->
    <el-header class="app-header">
      <div class="header-left">
        <el-button type="text" @click="handleMenuCollapse" class="menu-toggle">
          <el-icon><Menu /></el-icon>
        </el-button>
        <h1 class="app-title">{{ $env?.VITE_APP_TITLE || '电脑商城导购系统' }}</h1>
      </div>
      <div class="header-right">
        <el-dropdown>
          <span class="el-dropdown-link">
            <el-avatar :size="32">
              <el-icon><User /></el-icon>
            </el-avatar>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>个人中心</el-dropdown-item>
              <el-dropdown-item>设置</el-dropdown-item>
              <el-dropdown-item divided>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </el-header>

    <el-container>
      <!-- 侧边栏 -->
      <el-aside :width="isCollapse ? '64px' : '200px'" class="app-aside">
        <el-menu default-active="/" class="app-menu" :collapse="isCollapse" router>
          <el-menu-item index="/">
            <el-icon><House /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/about">
            <el-icon><InfoFilled /></el-icon>
            <span>关于</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 主内容区域 -->
      <el-main class="app-main">
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>

<style lang="scss" scoped>
.app-container {
  height: 100vh;
}

.app-header {
  background-color: #fff;
  border-bottom: 1px solid $border-base;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 $spacing-md;
  box-shadow: $box-shadow-light;
}

.header-left {
  display: flex;
  align-items: center;
  gap: $spacing-md;
}

.menu-toggle {
  font-size: 18px;
  color: $text-primary;
}

.app-title {
  font-size: $font-size-large;
  font-weight: 500;
  color: $text-primary;
  margin: 0;
}

.header-right {
  display: flex;
  align-items: center;
}

.el-dropdown-link {
  cursor: pointer;
  display: flex;
  align-items: center;
}

.app-aside {
  background-color: #fff;
  border-right: 1px solid $border-base;
  transition: width 0.3s;
}

.app-menu {
  border-right: none;
  height: 100%;
}

.app-main {
  background-color: $bg-color-page;
  padding: $spacing-lg;
  overflow-y: auto;
}
</style>
