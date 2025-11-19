<script setup>
import {useUserStore} from "../store/user.js";
import {useScheduleStore} from "../store/schedule.js";
import {ref,reactive,onUpdated,onMounted} from "vue";
import request  from "../Utils/request.js";

let userStore = useUserStore();
let scheduleStore = useScheduleStore();

  onMounted(async() => {
    ShowSchedule();
})

async function ShowSchedule(){
  let {data} = await request.get("Schedule/find",{params:{"uid":userStore.id}})
  console.log(data)
  scheduleStore.itemList = data.data.item;
}

async function addItem(){
   let {data} = await request.get("Schedule/add",{params:{"uid":userStore.id}})
  console.log(data)
  if(data.code == 200){
    ShowSchedule();
  }
  else {
    console.log(data);
    alert("增加失败")
  }
}

async function Updateitem(index){
  let {data} = await request.post("Schedule/Update",scheduleStore.itemList[index])
  if(data.code == 200){
    ShowSchedule();
  }
  else {
    alert("修改失败")
  }
}

async function remove(index){
  let {data} = await request.post("Schedule/remove",scheduleStore.itemList[index])
  if(data.code == 200){
    ShowSchedule();
  }
  else {
    alert("删除失败")
  }
}

</script>

<template>
  <div class="schedule-container">
    <!-- 标题 -->
    <h2 class="schedule-title">您的日程如下</h2>

    <!-- 日程表格（使用标准 table 标签） -->
    <table class="schedule-table">
      <!-- 表头 -->
      <thead>
      <tr class="table-header">
        <th class="table-cell cell-id">编号</th>
        <th class="table-cell cell-content">内容</th>
        <th class="table-cell cell-progress">进度</th>
        <th class="table-cell cell-operation">操作</th>
      </tr>
      </thead>

      <!-- 表格内容 -->
      <tbody>
      <!-- 第1行数据 -->
      <tr class="table-row" v-for="(item , index) in scheduleStore.itemList" :key="item.sid">
        <td class="table-cell cell-id" v-text="index + 1"></td>
        <td class="table-cell cell-content">
          <input type="text" v-model="item.title"  class="content-input">
        </td>
        <td class="table-cell cell-progress">
          <label class="radio-label">
            <input type="radio" :name="'progress' + item.sid"  v-model="item.completed" value="1"> 已完成
          </label>
          <label class="radio-label">
            <input type="radio" :name="'progress' + item.sid"  v-model="item.completed" value="0"> 未完成
          </label>
        </td>
        <td class="table-cell cell-operation">
          <button class="btn delete-btn" @click="remove(index)">删除</button>
          <button class="btn save-btn" @click="Updateitem(index)">保存修改</button>
        </td>
      </tr>
      </tbody>
    </table>

    <!-- 新增按钮（保持在表格外） -->
    <div class="add-btn-container">
      <button class="btn add-btn" @click="addItem">新增日程</button>
    </div>
  </div>
</template>



<style scoped>
.schedule-container {
  max-width: 1000px;
  margin: 30px auto;
  padding: 0 20px;
}

/* 标题样式 */
.schedule-title {
  color: #666;
  font-size: 1.5rem;
  text-align: center;
  margin-bottom: 20px;
  font-weight: normal;
}

/* 表格容器（table 标签样式） */
.schedule-table {
  width: 100%; /* 表格占满容器宽度 */
  border-collapse: collapse; /* 合并边框，避免双边框 */
  border: 2px solid #8ec7c1;
  border-radius: 4px;
  padding: 10px;
}

/* 表头行样式 */
.table-header {
  background-color: #f0f7f6;
  font-weight: bold;
}

/* 表格行样式（tr 标签） */
.table-row {
  border-bottom: 1px dashed #e0e0e0;
}

.table-row:last-child {
  border-bottom: none;
}

/* 单元格通用样式（th/td 共用） */
.table-cell {
  text-align: center;
  padding: 15px 10px; /* 增加垂直内边距，与原样式一致 */
}

/* 表头单元格补充样式 */
thead .table-cell {
  padding: 10px; /* 表头内边距稍小 */
  border-bottom: 1px solid #8ec7c1;
}

/* 各列宽度分配（与原样式保持一致） */
.cell-id {
  width: 8%;
}

.cell-content {
  width: 32%;
}

.cell-progress {
  width: 30%;
}

.cell-operation {
  width: 30%;
}

/* 内容输入框样式 */
.content-input {
  width: 80%;
  padding: 5px 8px;
  border: 1px solid #ccc;
  border-radius: 3px;
  font-size: 1rem;
  background-color: #fff;
}

/* 单选按钮样式 */
.radio-label {
  margin: 0 15px 0 5px;
  color: #333;
}

input[type="radio"] {
  margin-right: 5px;
}

/* 按钮样式（可点击状态） */
.btn {
  padding: 6px 18px;
  border: 1px solid #e6b89c;
  border-radius: 3px;
  background-color: #f9e0d2;
  color: #333;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn:hover {
  background-color: #f2c0a0;
}

.delete-btn {
  margin-right: 10px;
}

/* 新增按钮容器 */
.add-btn-container {
  text-align: center;
  margin-top: 15px;
}

.add-btn {
  padding: 8px 25px;
}
</style>