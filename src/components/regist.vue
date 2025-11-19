<script setup>
import { ref,reactive } from 'vue'
import request  from "../Utils/request.js";
import { useRouter } from 'vue-router';
let RegistUser = reactive({
  id : null,
  username:"",
  password:""
})

let router = useRouter();
let confirmPwd = ref("")
let username = ref("")
let userpwd = ref("")
let surepwd = ref("")
async function checkname(){
  let usernameReg = /^[a-zA-Z0-9_-]{5,10}$/
  if(!usernameReg.test(RegistUser.username)){
    username.value = "用户名格式错误"
    return false
  }
  let {data} = await request.post(`http://localhost:8080/User/checkUserNameUsed?username=${RegistUser.username}`)
  if(data.code != 200){
    username.value = "被占用";
    return false
  }
    username.value = "可用"
     return true


}

async function checkpassword(){
  let passwordReg = /^[a-zA-Z0-9_-]{5,10}$/
  if(!passwordReg.test(RegistUser.password)){
    userpwd.value = "密码格式错误"
    return false
  }
    userpwd.value = "可以"
    return true


}

function checkConfirmPwd(){ 
  if(RegistUser.password != confirmPwd.value){
    surepwd.value = "密码不一致"
    return false
  }else{
    surepwd.value = "可以"
    return true
  }
}

async function regist(){
  let checkname1 = await checkname();
  let checkpassword1 = await checkpassword();
  let checkConfirmPwd1 = await checkConfirmPwd();
  if(checkConfirmPwd1 && checkname1 && checkpassword1 ){
    let {data} = await request.post("http://localhost:8080/User/regist",RegistUser)
    if(data.code == 200){
      alert("注册成功")
      router.push("/login")
    }else {
    alert("注册失败")
    alert(data.msg)}
  }

}

</script>

<template>
  <div>

        <table id="table" >
          <tbody>
            <tr>
                <td>用户名：</td>
                <td>
                    <input id="username" v-model="RegistUser.username" @blur="checkname()">
                    <span id="nameMsg" v-text="username"></span>
                </td>
            </tr>
            <tr>
                <td>密码：</td>
                <td>
                    <input id="password" v-model="RegistUser.password" type="password" @blur="checkpassword()">
                    <span id="pwdMsg" v-text="userpwd"></span>
                </td>
            </tr>
            <tr>
                <td>确认密码：</td>
                <td>
                    <input id="confirmPwd" v-model="confirmPwd" type="password" @blur="checkConfirmPwd()">
                    <span id="confirmPwdMsg" v-text="surepwd"></span>
                </td>
            </tr>
            <tr>
                <td colspan="2" style="text-align: center;">
                    <input class="i" type="button" @click="regist" value="注册">
                    <input class="i" type="reset" value="重置">
                    <router-link to="/login">
                      <input class="i" type="button" value="返回登录">
                    </router-link>
                    
                </td>
            </tr>
          </tbody>
        </table>

  </div>
 
</template>

<style scoped>
 #table {
            width: 85%;
            height: 280px;
            margin: 0 auto;
            border: 5px solid black;
            padding: 5px;
            border-collapse: collapse;
            background-color: wheat;
        }
        .i {
            width: 100px;
            height: 30px;
            background-color: white;
            border-radius: 5px;
            margin: 0 5px;
        }
        #table td {
            border: 3px solid black;
            padding: 8px;
        }
        input {
            background-color: wheat;
            border: 1px solid #999;
            padding: 5px;
            width: 200px;
        }
        span {
            color: red;
            font-size: 12px;
            margin-left: 10px;
        }
</style>
