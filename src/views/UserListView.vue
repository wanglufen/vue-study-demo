<script setup>
import { ref, onMounted } from 'vue'
import { getUserList } from '../api/userApi'

const users = ref([]) // 存放用户数据
const loading = ref(true) // 加载状态
const error = ref(null) // 错误信息

// onMounted 是 Vue 的生命周期钩子
// 意思是：当组件挂载到页面上完成后，自动执行里面的代码
onMounted(async () => {
  try {
    // 发送请求
    const response = await getUserList()
    // 成功拿到数据，赋值给 users
    // 注意：axios 返回的结果在 data 字段里
    users.value = response.data
  } catch (err) {
    error.value = '获取数据失败，请检查网络'
    console.error(err)
  } finally {
    loading.value = false // 无论成功失败，都结束加载状态
  }
})
</script>

<template>
  <div class="user-list-page">
    <h2>用户列表 (来自远程 API)</h2>

    <!-- 加载中提示 -->
    <div v-if="loading">正在加载数据...</div>

    <!-- 错误提示 -->
    <div v-else-if="error" class="error">{{ error }}</div>

    <!-- 数据列表 -->
    <ul v-else class="user-list">
      <li v-for="user in users" :key="user.id">
        <strong>{{ user.name }}</strong> 
        <br>
        <small>邮箱: {{ user.email }}</small>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.user-list-page { padding: 20px; }
.user-list { list-style: none; padding: 0; }
.user-list li {
  background: #f9f9f9;
  border: 1px solid #eee;
  margin-bottom: 10px;
  padding: 10px;
  border-radius: 4px;
}
.error { color: red; }
</style>