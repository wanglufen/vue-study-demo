<script setup>
    import { ref } from 'vue'
    import { useUserStore } from '../stores/user'
    import { useRouter } from 'vue-router' // 用于登录后跳转
    const userStore = useUserStore()
    const router = useRouter()
    const username = ref('')

    const handleLogin = () => {
    if (!username.value.trim()) {
        alert('请输入用户名')
        return
    }
    // 调用 store 的 action
    userStore.login(username.value)
    // 登录成功后跳转到首页
    router.push('/')
    }

</script>
<template>
  <div class="login">
    <h2>登录页面</h2>
    <input type="text" v-model="username" placeholder="请输入用户名" />
    <button @click="handleLogin">登录</button>
  </div>
</template>