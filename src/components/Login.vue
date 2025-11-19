<script setup>
import { ref ,reactive} from 'vue'
import { useRouter } from 'vue-router'
import request from "../Utils/request.js";
import {useUserStore} from '../store/user.js'
let LoginUser = reactive({
    id: null,
    username:"",
    password:""
})
let UserStore = useUserStore()
const router = useRouter();
let messagename = ref("")
let messagepwd = ref("")
function checkname(){ 
  let usernameReg = /^[a-zA-Z0-9_-]{5,10}$/
  if(!usernameReg.test(LoginUser.username)){
    messagename.value = "用户名格式错误"
    console.log("名字")
    return false
  }else{
    messagename.value = "可以"
    return true

  }
}

function checkpassword(){ 
  let passwordReg = /^[a-zA-Z0-9_-]{5,10}$/
  if(!passwordReg.test(LoginUser.password)){
    messagepwd.value = "密码格式错误"
    return false
  }else{
    messagepwd.value = "可以"
    return true

  }
}

    async function login(){
     let usedname = checkname();
     let usedpassword = checkpassword();
     if(usedname && usedpassword){
       console.log(LoginUser)
       let {data} = await request.post("http://localhost:8080/User/login",LoginUser);
       console.log(data)
       if(data.code == 501) {
         alert("用户名有误");
       }
      else if(data.code == 503){
         alert("密码有误");
       }
      else if(data.code == 200) {
        alert("登录成功");
         UserStore.id = data.data.loginUser.id;
         UserStore.username = data.data.loginUser.username;
         console.log(UserStore.username)

        router.push("/showschedule");
       }
     }
     else {
       console.log("密码有问题")
     }
    }
</script>

<template>
  <div>

    <table id="table" border="5">
      <tbody>
        <tr>
            <td>用户名：</td>
            <td>
                <input id="text" v-model="LoginUser.username" @blur="checkname()">
                <span id="ii" v-text="messagename"></span>
            </td>
        </tr>
        <tr>
            <td>密码：</td>
            <td>
                <input id="password" v-model="LoginUser.password" @blur="checkpassword()">
                <span id="il" v-text="messagepwd"></span>
            </td>
        </tr>
        <tr>
            <td colspan="2" style="text-align: center;">
                <input class="i" type="button" value="登录" @click="login">
                <input class="i" type="button" value="取消">
                <router-link to="/regist">
                  <input class="i" type="button" value="注册">
                </router-link>
                
            </td>
        </tr>
      </tbody>
    </table>

  </div>
 
</template>

<style scoped>
#table{
         width: 85%;
         height: 200px;
         margin: 0 auto;
         border: 5px solid black;
         padding: 5px;
         border-collapse: collapse;
         background-color: wheat;
     }
     .i{
         width: 100px;
         height: 30px;
         background-color: white;
         border-radius: 5px;
     }
     #table td {
    border: 3px solid black; /* 内部线变粗并实心 */
    padding: 8px; /* 增加内边距提高可读性 */
}
     input{
        background-color: wheat;
        border: 0px solid white;
     }
</style>
