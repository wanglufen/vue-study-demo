<script setup>
//这个是一个子组件，单独封装的产品信息遍历，需要从父组件将产品对象传递过来，才会有用


// defineProps 是 Vue 3 的宏函数，不需要 import 就能直接用
// 它用于声明：我这个组件需要接收哪些数据
const props = defineProps({
  // 接收一个名为 product 的对象
  product: {
    type: Object,
    required: true // 必传
  },
  // 接收索引，方便后续操作
  index: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['change-count','remover'])

// 2. 按钮点击处理函数
const handleIncrease = () => {
  emit('change-count', 1)
}
const handleDecrease = () => {
  emit('change-count', -1)
}

const removeproduct = () =>{
    emit('remover')
}


</script>

<template>
  <div class="item">
    <!-- 直接使用 props.product 或者省略 props. 直接写 product -->
    <span>{{ product.name }} - 单价: ¥{{ product.price }}</span>
    
    <!-- 这里的按钮暂时先不写逻辑，下一课讲怎么通知父组件 -->
    <button @click="handleDecrease">-</button>
    <span> {{ product.count }} </span>
    <button @click="handleIncrease">+</button>

    <button @click="removeproduct()">删除</button>
  </div>
</template>

<style scoped>
.item {
  padding: 10px;
  border-bottom: 1px solid #ccc;
  background: #fff;
  margin-bottom: 5px;
}
button { margin: 0 5px; }
</style>