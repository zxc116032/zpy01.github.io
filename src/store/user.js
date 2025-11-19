import { defineStore } from "pinia";

// 正确定义：参数格式+语法全修正
export const useUserStore = defineStore("loginidUser", {  // 1. 第一个参数单独传字符串，第二个参数是配置对象
    state: () => {
        return {
            id: null,
            username: ""
        };
    },
    // 2. getter→复数getters，且与state同级（不嵌套）
    getters: {
        // 示例：可选添加getter逻辑
        isLogin() {
            return this.id !== null; // 判断是否已登录
        }
    }
});