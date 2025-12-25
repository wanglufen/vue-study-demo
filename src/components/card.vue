<template>
  <div class="card">
    <div class="card-header">
      <!-- 具名插槽：名字叫 header -->
      <slot name="header">默认标题</slot>
    </div>
    
    <div class="card-body">
      <!-- 默认插槽：没有名字 -->
      <slot></slot>
    </div>
  </div>
</template>

<style scoped>
.card { border: 1px solid #ddd; border-radius: 8px; margin: 10px 0; background: #fff; }
.card-header { background: #f5f5f5; padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold; }
.card-body { padding: 15px; }
</style>