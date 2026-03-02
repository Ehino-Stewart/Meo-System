<template>
  <div class="header-container">
    <el-menu
      :default-active="activeIndex"
      class="el-menu-demo"
      mode="horizontal"
      background-color="#545c64"
      text-color="#fff"
      active-text-color="#ffd04b"
    >
      <div class="logo-wrapper">
        <a href="/">
          <img src="@/assets/Meo.png" alt="logo" />
        </a>
      </div>

      <el-menu-item index="/" @click="goHome">首页</el-menu-item>

      <div class="user-section">
        <template v-if="!isLoggedIn">
          <el-button type="text" @click="dialogVisible = true">登录</el-button>
        </template>
        <template v-else>
          <span class="user-id">ID: {{ userInfo.id }}</span>
          <el-button type="text" @click="logout">退出</el-button>
        </template>
      </div>
    </el-menu>

    <el-dialog
      title="登录"
      :visible.sync="dialogVisible"
      width="400px"
      @close="resetForm"
    >
      <el-form
        ref="loginForm"
        :model="loginForm"
        :rules="loginRules"
        label-width="80px"
      >
        <el-form-item label="账号" prop="account">
          <el-input v-model="loginForm.account" placeholder="请输入账号" />
        </el-form-item>
        <el-form-item label="密码" prop="secret">
          <el-input
            v-model="loginForm.secret"
            type="password"
            placeholder="请输入密码"
            @keyup.enter="handleLogin"
          />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleLogin" :loading="loading"
          >登录</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: "HeadNav",
  data() {
    return {
      activeIndex: "/",
      dialogVisible: false,
      loading: false,
      isLoggedIn: false,
      userInfo: {
        id: null,
        username: "",
      },
      loginForm: {
        account: "",
        secret: "",
      },
      loginRules: {
        account: [
          { required: true, message: "请输入账号", trigger: "blur" },
          { min: 3, max: 20, message: "长度在 3 到 20 个字符", trigger: "blur" },
        ],
        secret: [
          { required: true, message: "请输入密码", trigger: "blur" },
          { min: 6, max: 20, message: "长度在 6 到 20 个字符", trigger: "blur" },
        ],
      },
      users: []
    };
  },
  created() {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      this.isLoggedIn = true;
      this.userInfo = JSON.parse(storedUser);
    }

    axios.get('/login')
      .then(res => {
        console.log('用户列表：', res.data); 
        this.users = res.data;
      })
      .catch(error => {
        console.error('获取用户列表失败', error);
        this.$message.error('获取用户信息失败，请刷新页面重试');
      });
  },
  methods: {
    goHome() {
      this.$router.push("/");
    },

    handleLogin() {
      this.$refs.loginForm.validate((valid) => {
        if (!valid) return;
        if (this.users.length === 0) {
          this.$message.warning('用户数据尚未加载，请稍后重试');
          return;
        }
        this.loading = true;

        setTimeout(() => {
          const { account, secret } = this.loginForm;
          const user = this.users.find(u => u.account === account && u.secret === secret);
          if (user) {
            const userInfo = { id: user.account, username: user.account };
            localStorage.setItem("user", JSON.stringify(userInfo));
            this.isLoggedIn = true;
            this.userInfo = userInfo;
            this.dialogVisible = false;
            this.$message.success('登录成功');
          } else {
            this.$message.error('账号或密码错误');
          }
          this.loading = false;
        }, 500);
      });
    },

    logout() {
      localStorage.removeItem("user");
      this.isLoggedIn = false;
      this.userInfo = { id: null, username: "" };
      this.$message.info("已退出登录");
    },

    resetForm() {
      this.$refs.loginForm?.resetFields();
    },
  },
};
</script>

<style scoped>
.header-container {
  width: 100%;
}

.el-menu-demo {
  display: flex;
  align-items: center;
  padding-right: 20px;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  height: 56px;
  margin-right: 20px;
  padding-left: 20px;
}

.logo-wrapper a {
  display: flex;
  align-items: center;
  height: 100%;
}

.logo-wrapper img {
  height: 48px;
  width: auto;
  max-width: 100%;
  object-fit: contain;
}

.user-section {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 16px;
  color: #fff;
}

.user-id {
  color: #ffd04b;
  font-weight: bold;
}

.el-button--text {
  color: #fff;
}

.el-button--text:hover {
  color: #ffd04b;
}
</style>