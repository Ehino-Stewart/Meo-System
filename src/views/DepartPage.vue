<template>
    <div>
        <el-container>
            <el-header>
                <el-page-header @back="goBack" content="部门数据"></el-page-header>
            </el-header>
            <el-main>
                <el-form :inline="true" class="demo-form-inline">
                    <el-form-item label="部门名称">
                        <el-input v-model="UserForm.depart" placeholder="请输入内容"></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="DepartSearch">查询</el-button>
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
                    <el-table-column prop="depart" label="部门" width="180"></el-table-column>
                    <el-table-column prop="number" label="人数" width="180"></el-table-column>
                    <el-table-column fixed="right" label="操作">
                        <template slot-scope="scope">
                            <el-button @click="DepartEdit(scope.$index,scope.row)" icon="el-icon-edit">编辑</el-button>
                            <el-button @click="DepartDelete(scope.$index)" type="danger" icon="el-icon-delete">删除</el-button>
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
                <el-form-item label="部门" :label-width="formLabelWidth">
                    <el-input v-model="UserForm.depart" autocomplete="off" style="width:400px"></el-input>
                </el-form-item>
                <el-form-item label="人数" :label-width="formLabelWidth">
                    <el-input v-model="UserForm.number" autocomplete="off" style="width:400px"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click=resetForm>取 消</el-button>
                <el-button type="primary" @click="DepartAdd">确 定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
export default {
    methods:{
        DepartAdd(){
            this.dialogTitle="新增用户数据"
            if(!this.UserForm.id){
                this.$message({
                    message:'请输入编号'
                })
                return
            }
            if(!this.UserForm.depart){
                this.$message({
                    message:'请选择部门'
                })
                return
            }
            if(!this.UserForm.number){
                this.$message({
                    message:'请输入人数'
                })
                return
            }
            if(this.isEditing){
                const idExists = this.tableForm.some((item, index) => index!=this.editingIndex && item.id === this.UserForm.id);
                if (idExists) {
                    this.$message({
                        message: '编号已存在，请使用其他编号',
                        type: 'warning'
                    });
                    return;
                }
                this.$set(this.tableForm,this.editingIndex,{...this.UserForm})
                this.filterForm = [...this.tableForm]
            }
            else{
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

        DepartEdit(index,item){
            this.isEditing = true
            this.editingIndex = index
            this.dialogTitle="编辑用户数据"
            this.UserForm={
                id:item.id,
                depart:item.depart,
                number:item.number,
            }
            this.dialogFormVisible=true
        },

        DepartDelete(index){
            this.$confirm('确定要删除该用户数据吗？').then(()=>{
                this.filterForm.splice(index,1)
            }).catch(()=>{})
        },

        DepartSearch(){
            this.filterForm = this.tableForm.filter(item => item.depart.includes(this.UserForm.depart))
            if(this.filterForm.length === 0){
                this.$message({
                    message: '未能搜索到对应部门',
                    type: 'error'
                })
            }
            if(this.UserForm.depart===""){
                this.$message({
                    message:'请输入部门名称',
                    type:'warning'
                })
            }
        },

        resetForm(){
            this.dialogFormVisible = false;
            this.isEditing = false;
            this.dialogTitle = '新增员工数据';
            this.UserForm = {
                id: '',
                depart: '',
                number: ''
            };
        },

        reset(){
            this.resetForm()
            this.filterForm = [...this.tableForm]
        },
        goBack(){
            this.$router.push('/')
        }
    },
    data() {
        return {
            dialogFormVisible: false,
            dialogTitle: '新增员工数据',
            isEditing: false,
            editingIndex: -1,
            formLabelWidth: '120px',
            UserForm:{
                id:'',
                depart:'',
                number:'',
            },
            tableForm: [{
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