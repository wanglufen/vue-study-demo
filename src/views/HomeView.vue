<script setup>
import { ref,reactive,computed } from 'vue'
//作为父组件将需要的子组件引入进入
import ProductItem from '../components/ProductItem.vue'
import Card from '../components/card.vue'
import { useUserStore } from '../stores/user'
const userStore = useUserStore()


const title = ref('你好，工程化世界！');
const userInfo = reactive({
    name: '张三',
    id: 9527
});
 // 2. 使用 reactive 定义数组 (数组里包含对象)
const products = reactive([
  { id: 1, name: 'Vue3实战教程', price: 100, count: 1 },
  { id: 2, name: 'Webpack详解', price: 200, count: 2 }
]);

const increase = (index) => {
  products[index].count++;
};
const decrease = (index) => {
    if (products[index].count > 0) {
        products[index].count--;
    }
};
const addProduct = () => {
    if(userStore.username==""){
      alert("请先登录！")
      return;
    }

    products.push({
        id: Date.now(), // 用时间戳做简易ID
        name: '随机周边 ' + Math.floor(Math.random() * 100),
        price: 50,
        count: 1
    });
};
               
// 1. 处理子组件通知的方法
// index: 哪一行 (我们在模板里传进去)
// change: 变化量 (+1 或 -1)
const handleCountChange = (index, change) => {
  const newCount = products[index].count + change;
  if (newCount >= 0) {
    products[index].count = newCount;
  }
}

const totalPrice = computed(() => {
  return products.reduce((sum, p) => sum + p.price * p.count, 0);
});

const removeProduct=(index)=>{
   if(userStore.username==""){
      alert("请先登录！")
      return;
    }
  products.splice(index,1);
}
</script>
<template>
  <div class="home">
    <div class="user-info">
      <p>{{ userStore.welcomeMessage }}</p>
    </div>

    <h2>商品列表</h2>
    <div class="container">
    <h3>购物车</h3>
    
    <!-- 2. 使用子组件 -->
    <!-- 3. 传值：:product="item" 把循环出来的 item 传给子组件的 product 属性 -->
    <ProductItem 
      v-for="(item, idx) in products" 
      :key="item.id"
      :product="item"
      :index="idx"
       @change-count="(val) => handleCountChange(idx, val)"
       @remover="removeProduct(idx)"
    />

    <!-- ... (总价部分保持不变) ... -->
    <div class="total">
            <!-- 直接使用计算属性 -->
            总价: ¥{{ totalPrice }}
        </div>
        <div style="margin-top: 10px;">
            <button @click="addProduct">添加一个随机商品</button>
        </div>
  </div>

  <div>
    <Card>
      <p>这是一段普通的内容，会放到默认插槽里。</p>
    </Card>
    <Card>
      <!-- v-slot:header 可以简写为 #header -->
      <template #header>
        用户协议
      </template>
      
      <!-- 默认内容 -->
      <div>
        <p>1. 必须学习 Vue 3</p>
        <p>2. 必须多写代码</p>
      </div>
    </Card>
  </div>
  </div>
</template>