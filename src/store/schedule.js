import { defineStore } from "pinia";

// 正确定义：参数格式+数据结构全修正
export const useScheduleStore = defineStore("loginidSchedule", {
    state: () => {
        return {
            // 若 itemList 是“列表”（多条数据），用数组包裹对象；若单条数据，可直接定义字段
            itemList: []
            // 若只需单条数据（非列表），可改为：
            // scheduleInfo: { id: null, username: "", title: "", complete: false }
        };
    },
    // 修正：getter → 复数 getters，与 state 同级
    getters: {
        // 示例：获取已完成的日程数量（根据需求添加）
        completedCount() {
            return this.itemList.filter(item => item.complete === true).length;
        }
    }
});