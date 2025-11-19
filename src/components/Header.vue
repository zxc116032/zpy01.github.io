<!-- components/Header.vue -->
 <script setup>
 import { useUserStore } from '../store/user.js'
 import { useScheduleStore } from '../store/schedule.js'
 import {useRoute}  from "vue-router";
 import router from "../routers/router.js";
 // 创建 Store 实例（变量名可自定义，建议与 Store 功能对应）
 const userStore = useUserStore()
 const scheduleStore = useScheduleStore()
 let route = useRoute()
 function logOut() {
   userStore.$reset();
   scheduleStore.$reset()
   router.push('/login')
 }
</script>
<template>
  <div class="header-container">
    <!-- 系统标题 -->
    <h1 class="system-title">欢迎使用日程管理系统</h1>
    
    <!-- 按钮区域 -->
    <div class="button-group">


      <!-- 左侧已登录状态按钮组（静态展示） -->
      <div class="left-buttons" v-if="userStore.username !=''">
        
        <span class="welcome-text">欢迎{{userStore.username}}</span>
        <button class="btn logout-btn" @click="logout"> 退出登录</button>
        <router-link to="/showschedule">
          <button class="btn schedule-btn">查看日程</button>
        </router-link>
      
      </div>
      
      <!-- 右侧未登录状态按钮组（静态展示） -->
      <div class="right-buttons" v-else>
        <router-link to="/login">
          <button>登录</button>
        </router-link>
        <router-link to="/regist">
          <button>注册</button>
        </router-link>
      </div>

    </div>
    
    
  </div>
</template>



<style scoped>
.header-container {
  padding: 20px;
  text-align: center;
}

/* 系统标题样式 */
.system-title {
  color: #4ca485; /* 截图中的绿色调 */
  font-size: 2rem;
  margin: 20px 0 30px;
  font-weight: normal;
}

/* 按钮组容器 */
.button-group {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px; /* 左右按钮组之间的间距 */
  margin-bottom: 20px;
}

/* 左侧按钮组 */
.left-buttons {
  display: flex;
  align-items: center;
  gap: 15px; /* 按钮之间的间距 */
}

/* 右侧按钮组 */
.right-buttons {
  display: flex;
  gap: 15px;
}

/* 欢迎文本样式 */
.welcome-text {
  color: #333;
  font-size: 1rem;
}

/* 按钮基础样式 */
.btn {
  display: inline-block;
  padding: 6px 16px;
  border-radius: 4px;
  color: white;
  font-size: 0.9rem;
  background-color: #ccc; /* 基础背景色 */
  cursor: default; /* 非交互状态 */
}

/* 各按钮单独样式 */
.login-btn {
  background-color: #5cb85c; /* 登录按钮绿色 */
}

.register-btn {
  background-color: #5bc0de; /* 注册按钮蓝色 */
}

.logout-btn {
  background-color: #d9534f; /* 退出登录红色 */
}

.schedule-btn {
  background-color: #f0ad4e; /* 查看日程橙色 */
  height: 50px;
}

/* 分割线 */
.divider {
  border: none;
  border-top: 1px solid #ddd;
  margin: 10px 0 20px;
}

/* 内容区域标题 */
.content-title {
  color: #666;
  font-size: 1.1rem;
  text-align: left;
  margin-left: 20px;
  font-weight: normal;
}
</style>