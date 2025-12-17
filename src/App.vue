<template>
  <el-container>
    <el-header>
      <HeadNav/>
    </el-header>
    <el-container>
      <el-aside>
        <NavMenu/>
      </el-aside>
      <el-main>
        <router-view/>
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import HeadNav from '@/components/HeadNav';
import NavMenu from '@/components/NavMenu.vue';
export default {
  components:{HeadNav,NavMenu}
}
</script>

<style scoped>
  .el-row {
    margin-bottom: 20px;
  }

  .el-row:last-child{
    margin-bottom: 0;
  }

  .el-col {
    border-radius: 4px;
  }
  .bg-purple-dark {
    background: #99a9bf;
  }
  .bg-purple {
    background: #d3dce6;
  }
  .bg-purple-light {
    background: #e5e9f2;
  }
  .grid-content {
    border-radius: 4px;
    min-height: 36px;
  }
  .row-bg {
    padding: 10px 0;
    background-color: #f9fafc;
  }

  .el-header{
    padding: 0;
  }
</style>