import Mock from 'mockjs'

Mock.mock('/users', [{
    id: '1',
    name: '胡地',
    age: '24',
    sex: '男',
    depart: '游戏部'
}, {
    id: '2',
    name: '金雷',
    age: '27',
    sex: '男',
    depart: '技术部'
}, {
    id: '3',
    name: '沈大雷',
    age: '20',
    sex: '男',
    depart: '开发部'
}, {
    id: '4',
    name: '小虎',
    age: '25',
    sex: '男',
    depart: '视频部'
},
{
    id: '5',
    name: '超威',
    age: '28',
    sex: '男',
    depart: '宣发部'
}])
