import {createRouter,createWebHashHistory} from 'vue-router'

import regist from '../components/regist.vue'
import login from '../components/Login.vue'
import showschedule from '../components/ShowSchedule.vue'
import pinia from '../pinia.js'
import {useUserStore} from '../store/user.js'
let userStore = useUserStore(pinia)
const router = createRouter({
    history: createWebHashHistory(),
    routes:[
        
        {
            path:'/regist',
            name:'regist',
            component:regist
        },
        {
            path:'/',
            name:'login',
            component:login
        },
        {
            path:'/login',
            name:'login',
            component:login
        },
        {
            path:'/showschedule',
            name:'showschedule',
            component:showschedule
        }
    ]
})

router.beforeEach((to, from, next) => {
        if (to.path === '/showschedule') {
            if (userStore.username == ''){
                next('/login')
            }
            else {
                next()
            }
        }else {
            next()
        }
})

export default router