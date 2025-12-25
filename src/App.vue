<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { useUserStore } from './stores/user'
const userStore = useUserStore()
</script>

<template>
  <header>
    <nav>
      <!-- RouterLink 替代 a 标签，实现无刷新跳转 -->
      <RouterLink to="/users">用户列表</RouterLink>
      <RouterLink to="/">首页</RouterLink> | 
      <RouterLink to="/about">关于</RouterLink>
      <template v-if="userStore.isLoggedIn">
        | <span style="color: #42b883;">{{ userStore.username }}</span>
        | <button @click="userStore.logout">退出</button>
      </template>
      <template v-else>
        | <RouterLink to="/login">登录</RouterLink>
      </template>
    </nav>
  </header>

  <!-- RouterView 是一个占位符，路由匹配到的组件会显示在这里 -->
  <RouterView />
</template>

<style scoped>
  nav { padding: 20px; text-align: center; }
  a { text-decoration: none; color: #333; font-weight: bold; }
  a.router-link-active { color: #42b883; } /* 激活状态的样式 */
</style>