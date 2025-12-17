<template>
    <div>
        <el-container>
            <el-header>
                <el-page-header @back="goBack" content="部门数据"></el-page-header>
            </el-header>
            <el-main>
                <el-form :inline="true" class="demo-form-inline">
                    <el-form-item label="部门名称">
                        <el-input v-model="UserForm.name" placeholder="请输入内容"></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="UserSearch">查询</el-button>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="dialogFormVisible = true">新增</el-button>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="info" @click=reset>重置</el-button>
                    </el-form-item>
                </el-form>
                <el-table :data="filterForm" stripe style="width: 100%">
                    <el-table-column prop="id" label="编号" width="180"></el-table-column>
                    <el-table-column prop="name" label="姓名" width="180"></el-table-column>
                    <el-table-column prop="age" label="年龄" width="180"></el-table-column>
                    <el-table-column prop="sex" label="性别" width="180"></el-table-column>
                    <el-table-column prop="depart" label="部门" width="180"></el-table-column>
                    <el-table-column fixed="right" label="操作">
                        <template slot-scope="scope">
                            <el-button @click="UserEdit(scope.$index,scope.row)" icon="el-icon-edit">编辑</el-button>
                            <el-button @click="UserDelete(scope.$index)" type="danger" icon="el-icon-delete">删除</el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </el-main>
        </el-container>

        <el-dialog :title="dialogTitle" :visible.sync="dialogFormVisible">
            <el-form :model="UserForm" ref="UserForm">
                <el-form-item label="编号" :label-width="formLabelWidth">
                    <el-input v-model="UserForm.id" autocomplete="off" style="width:400px"></el-input>
                </el-form-item>
                <el-form-item label="姓名" :label-width="formLabelWidth">
                    <el-input v-model="UserForm.name" autocomplete="off" style="width:400px"></el-input>
                </el-form-item>
                <el-form-item label="部门" :label-width="formLabelWidth">
                    <el-select v-model="UserForm.depart" placeholder="请选择部门" style="width:400px">
                        <el-option label="游戏部" value="游戏部"></el-option>
                        <el-option label="技术部" value="技术部"></el-option>
                        <el-option label="开发部" value="开发部"></el-option>
                        <el-option label="视频部" value="视频部"></el-option>
                        <el-option label="宣发部" value="宣发部"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="年龄" :label-width="formLabelWidth">
                    <el-input v-model="UserForm.age" autocomplete="off" style="width:400px"></el-input>
                </el-form-item>
                <el-form-item label="性别">
                    <el-radio-group v-model="UserForm.sex">
                        <el-radio label="男"></el-radio>
                        <el-radio label="女"></el-radio>
                    </el-radio-group>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click=resetForm>取 消</el-button>
                <el-button type="primary" @click="UserAdd">确 定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
export default {
    methods:{
        UserAdd(){
            this.dialogTitle="新增用户数据"
            if(!this.UserForm.id){
                this.$message({
                    message:'请输入编号'
                })
                return
            }
            if(!this.UserForm.name){
                this.$message({
                    message:'请输入姓名'
                })
                return
            }
            if(!this.UserForm.depart){
                this.$message({
                    message:'请选择部门'
                })
                return
            }
            if(!this.UserForm.sex){
                this.$message({
                    message:'请选择性别'
                })
                return
            }
            if(!this.UserForm.age){
                this.$message({
                    message:'请输入年龄'
                })
                return
            }

            if(this.isEditing){
                const idExists = this.tableForm.some(item => item.id === this.UserForm.id);
                if (idExists) {
                    this.$message({
                        message: '编号已存在，请使用其他编号',
                        type: 'warning'
                    });
                    return;
                }
                this.$set(this.tableForm,this.editingIndex,{...this.UserForm})
                this.filterForm = [...this.tableForm]
            }else{
                const idExists = this.tableForm.some(item => item.id === this.UserForm.id);
                if (idExists) {
                    this.$message({
                        message: '编号已存在，请使用其他编号',
                        type: 'warning'
                    });
                    return;
                }
                this.tableForm.push({...this.UserForm})
                this.filterForm = [...this.tableForm]
            }
            this.resetForm()
        },
        UserEdit(index,item){
            this.isEditing = true
            this.editingIndex = index
            this.dialogTitle="编辑用户数据"
            this.UserForm={
                id:item.id,
                name:item.name,
                age:item.age,
                sex:item.sex,
                depart:item.depart
            }
            this.dialogFormVisible=true
        },
        UserDelete(index){
            this.$confirm('确定要删除该用户数据吗？').then(()=>{
                this.filterForm.splice(index,1)
            }).catch(()=>{})
        },
        resetForm(){
            this.dialogFormVisible = false;
            this.isEditing = false;
            this.dialogTitle = '新增员工数据';
            this.UserForm = {
                id: '',
                name: '',
                age: '',
                sex: '',
                depart: ''
            };
        },
        UserSearch(){
            this.filterForm = this.tableForm.filter(item => item.name.includes(this.UserForm.name))
            if(this.filterForm.length === 0){
                this.$message({
                    message: '未能搜索到对应用户',
                    type: 'error'
                })
            }
            if(this.UserForm.name===""){
                this.$message({
                    message:'请输入用户名称',
                    type:'warning'
                })
            }
        },
        reset(){
            this.resetForm()
            this.filterForm = [...this.tableForm]
        },
        goBack(){
            this.$router.push('/')
            console.log(111);
        }
    },
    data() {
        return {
            dialogFormVisible: false,
            dialogTitle: '新增员工数据',
            isEditing: false,
            edtingIndex: -1,
            formLabelWidth: '120px',
            UserForm:{
                id:'',
                name:'',
                age:'',
                sex:'',
                depart:''
            },
            tableForm: [{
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
            }],
            filterForm:[]
        }
    },
    beforeMount(){
        this.filterForm = this.tableForm
    }
}
</script>

<style scoped>
    .el-header{
        border-radius: 0px;
    }
</style>