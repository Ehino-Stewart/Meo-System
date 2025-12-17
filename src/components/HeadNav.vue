<template>
  <div>
    <el-menu
      :default-active="this.$router.path"
      class="el-menu-demo"
      mode="horizontal"
      @select="handleSelect"
      background-color="#545c64"
      text-color="#fff"
      active-text-color="#ffd04b"
      router>
      <el-col :span=3>
        <a class="logo-container" href="/">
          <img src="@/assets/Meo.png" alt="">
        </a>
      </el-col>
      <el-menu-item index="/">首页</el-menu-item>
      <el-menu-item index="2">登录</el-menu-item>
    </el-menu>
  </div>
</template>

<script>
export default {

}
</script>

<style scoped>
  .logo-container{  
    display: flex;
    height: 56px;
  }
</style>