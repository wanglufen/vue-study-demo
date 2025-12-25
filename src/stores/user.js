import { defineStore } from 'pinia'
import router from '../router' //在store中我们需要直接引入，useRouter只能在setep中使用

// defineStore 的第一个参数是 store 的唯一 ID
export const useUserStore = defineStore('user', {
  // state: 定义数据
  state: () => ({
    username: '', // 初始为空
    isLoggedIn: false
  }),

  // actions: 定义修改数据的方法
  actions: {
    login(name) {
      this.username = name
      this.isLoggedIn = true
      // 这里可以模拟调用后端 API
      console.log(`${name} 登录成功`)
    },
    logout() {
      this.username = ''
      this.isLoggedIn = false
      console.log("登录用户:",this.username)
      router.push("/login")
    }
  },

  // getters: 计算属性 (可选)
  getters: {
    welcomeMessage: (state) => {
      return state.isLoggedIn ? `欢迎回来，${state.username}` : '请先登录'
    }
  }
})