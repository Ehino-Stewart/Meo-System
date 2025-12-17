import Router from 'vue-router'
import HomePage from '@/views/HomePage'
import UserPage from '@/views/UserPage'
import DepartPage from '@/views/DepartPage';
import SettingPage from '@/views/SettingPage';
export default new Router({
    routes: [
        {
            path: '/',
            name:'HomePage',
            component:HomePage
        },
        {
            path: '/user',
            name: 'UserPage',
            component:UserPage
        },
        {
            path: '/depart',
            name: 'DepartPage',
            component:DepartPage
        },
        {
            path: '/set',
            name: 'SettingPage',
            component:SettingPage
        }
    ]
})