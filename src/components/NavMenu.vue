<template>
    <el-row class="tac">
        <el-col>
            <el-menu :default-active="this.$router.path" class="el-menu-vertical-demo" 
            @open="handleOpen" @close="handleClose" router="true">
                <el-submenu index="1">
                    <template slot="title">
                        <i class="el-icon-menu"></i>
                        <span>数据中心</span>
                    </template>
                    <el-menu-item-group>
                        <el-menu-item index="/user">用户数据</el-menu-item>
                        <el-menu-item index="/depart">部门数据</el-menu-item>
                    </el-menu-item-group>
                </el-submenu>
                <el-menu-item index="/set">
                    <i class="el-icon-setting"></i>
                    <span slot="title">设置</span>
                </el-menu-item>
            </el-menu>
        </el-col>
    </el-row>
</template>
