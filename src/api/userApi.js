import axios from 'axios'

// 创建一个 axios 实例，配置基础路径
const request = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // 这是一个免费的测试接口地址
  timeout: 5000 // 请求超时时间
})

// 定义获取用户列表的方法
export const getUserList = () => {
  return request.get('/users')
}