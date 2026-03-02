import Mock from 'mockjs'

Mock.mock('/users', [{
    id: '1',
    name: '胡地',
    age: '24',
    sex: '男',
    depart: '游戏部'
}, {
    id: '2',
    name: '小雷',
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

Mock.mock('/department', [{
    id: '1',
    depart: '开发部',
    number:'5'
}, {
    id: '2',
    depart: '技术部',
    number:'10'
}, {
    id: '3',
    depart: '游戏部',
    number:'99'
}, {
    id: '4',
    depart: '视频部',
    number:'1'
}, {
    id: '5',
    depart: '宣发部',
    number:'4'
}, 
])

Mock.mock('/login', [{
    account: '114514',
    secret:'114514'
}, {
    account: '1919810',
    secret:'1919810'
}])