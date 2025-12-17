<template>
  <div class="home-page">
        <div class="welcome-section">
          <el-card shadow="hover" class="welcome-card">
            <div class="welcome-content">
              <div class="welcome-text">
                <h1 class="welcome-title">欢迎回来！</h1>
                <p class="welcome-subtitle">今天是 {{ currentDate }}, 祝您工作愉快！</p>
                <p class="welcome-desc">在这里您可以查看系统数据、管理用户信息、调整系统设置</p>
              </div>
              <div class="welcome-icon">
                <i class="el-icon-sunny"></i>
              </div>
            </div>
          </el-card>
        </div>
        
        <!-- 数据概览 -->
        <div class="data-overview">
          <h2 class="section-title">数据概览</h2>
          <el-row :gutter="20" class="overview-cards">
            <el-col :xs="24" :sm="12" :md="6" :lg="6">
              <el-card shadow="hover" class="stat-card" @click.native="$router.push('/user')">
                <div class="stat-content">
                  <div class="stat-icon" style="background-color: #ecf5ff;">
                    <i class="el-icon-user" style="color: #409EFF;"></i>
                  </div>
                  <div class="stat-info">
                    <p class="stat-label">用户总数</p>
                    <h3 class="stat-value">{{ userCount }}</h3>
                  </div>
                </div>
              </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="6" :lg="6">
              <el-card shadow="hover" class="stat-card" @click.native="$router.push('/depart')">
                <div class="stat-content">
                  <div class="stat-icon" style="background-color: #f0f9eb;">
                    <i class="el-icon-office-building" style="color: #67C23A;"></i>
                  </div>
                  <div class="stat-info">
                    <p class="stat-label">部门数量</p>
                    <h3 class="stat-value">{{ departCount }}</h3>
                  </div>
                </div>
              </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="6" :lg="6">
              <el-card shadow="hover" class="stat-card">
                <div class="stat-content">
                  <div class="stat-icon" style="background-color: #fdf6ec;">
                    <i class="el-icon-data-line" style="color: #E6A23C;"></i>
                  </div>
                  <div class="stat-info">
                    <p class="stat-label">活跃用户</p>
                    <h3 class="stat-value">{{ activeUserCount }}</h3>
                  </div>
                </div>
              </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="6" :lg="6">
              <el-card shadow="hover" class="stat-card">
                <div class="stat-content">
                  <div class="stat-icon" style="background-color: #fef0f0;">
                    <i class="el-icon-pie-chart" style="color: #F56C6C;"></i>
                  </div>
                  <div class="stat-info">
                    <p class="stat-label">完成率</p>
                    <h3 class="stat-value">98%</h3>
                  </div>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </div>
        
        <!-- 快捷操作 -->
        <div class="quick-actions">
          <h2 class="section-title">快捷操作</h2>
          <el-row :gutter="20" class="action-cards">
            <el-col :xs="24" :sm="12" :md="8" :lg="8">
              <el-card shadow="hover" class="action-card" @click.native="$router.push('/user')">
                <div class="action-content">
                  <i class="el-icon-user action-icon"></i>
                  <h3>用户管理</h3>
                  <p>查看和管理所有用户信息</p>
                </div>
              </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="8" :lg="8">
              <el-card shadow="hover" class="action-card" @click.native="$router.push('/depart')">
                <div class="action-content">
                  <i class="el-icon-office-building action-icon"></i>
                  <h3>部门管理</h3>
                  <p>管理组织架构和部门信息</p>
                </div>
              </el-card>
            </el-col>
            <el-col :xs="24" :sm="12" :md="8" :lg="8">
              <el-card shadow="hover" class="action-card">
                <div class="action-content">
                  <i class="el-icon-setting action-icon"></i>
                  <h3>系统设置</h3>
                  <p>配置系统参数和权限</p>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </div>
        
        <!-- 近期活动 -->
        <div class="recent-activities">
          <h2 class="section-title">近期活动</h2>
          <el-card shadow="hover">
            <el-timeline>
              <el-timeline-item
                v-for="(activity, index) in activities"
                :key="index"
                :timestamp="activity.time"
                placement="top">
                <el-card shadow="never">
                  <div class="activity-item">
                    <div class="activity-icon">
                      <i :class="activity.icon"></i>
                    </div>
                    <div class="activity-content">
                      <h4>{{ activity.title }}</h4>
                      <p>{{ activity.description }}</p>
                    </div>
                  </div>
                </el-card>
              </el-timeline-item>
            </el-timeline>
          </el-card>
        </div>
  </div>
</template>

<script>

export default {
  name: 'HomePage',
  data() {
    return {
      currentDate: '',
      userCount: 256,
      departCount: 12,
      activeUserCount: 189,
      activities: [
        {
          title: '新用户注册',
          description: '用户 "张三" 刚刚注册了账户',
          time: '2023-10-26 09:30',
          icon: 'el-icon-user-solid'
        },
        {
          title: '系统更新',
          description: '数据统计模块已更新至最新版本',
          time: '2023-10-25 16:15',
          icon: 'el-icon-refresh'
        },
        {
          title: '部门调整',
          description: '技术部已调整组织架构',
          time: '2023-10-24 14:20',
          icon: 'el-icon-office-building'
        },
        {
          title: '数据备份',
          description: '系统数据备份已完成',
          time: '2023-10-24 03:00',
          icon: 'el-icon-folder-checked'
        }
      ]
    };
  },
  created() {
    this.updateCurrentDate();
  },
  methods: {
    updateCurrentDate() {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth() + 1;
      const date = now.getDate();
      const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
      const day = weekdays[now.getDay()];
      this.currentDate = `${year}年${month}月${date}日 ${day}`;
    }
  }
};
</script>

<style scoped>
.home-page {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-header {
  padding: 0;
  height: 60px !important;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.main-container {
  flex: 1;
  overflow: hidden;
}

.sidebar {
  background-color: #ffffff;
  border-right: 1px solid #e6e6e6;
  overflow-y: auto;
  box-shadow: 1px 0 8px rgba(0, 0, 0, 0.05);
}

.main-content {
  background-color: #f5f7fa;
  padding: 20px;
  overflow-y: auto;
}

/* 欢迎区域 */
.welcome-section {
  margin-bottom: 24px;
}

.welcome-card {
  border-radius: 12px;
  border: none;
}

.welcome-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.welcome-text {
  flex: 1;
}

.welcome-title {
  font-size: 28px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.welcome-subtitle {
  font-size: 16px;
  color: #606266;
  margin-bottom: 12px;
}

.welcome-desc {
  font-size: 14px;
  color: #909399;
}

.welcome-icon {
  font-size: 64px;
  color: #409EFF;
  opacity: 0.8;
}

/* 数据概览 */
.data-overview {
  margin-bottom: 30px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 20px;
}

.overview-cards {
  margin-bottom: 10px;
}

.stat-card {
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.3s ease;
  border: none;
}

.stat-card:hover {
  transform: translateY(-5px);
}

.stat-content {
  display: flex;
  align-items: center;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
}

.stat-icon i {
  font-size: 24px;
}

.stat-info {
  flex: 1;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #303133;
  margin: 0;
}

/* 快捷操作 */
.quick-actions {
  margin-bottom: 30px;
}

.action-cards {
  margin-bottom: 10px;
}

.action-card {
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
  text-align: center;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.action-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1) !important;
}

.action-content {
  padding: 20px;
}

.action-icon {
  font-size: 36px;
  color: #409EFF;
  margin-bottom: 16px;
}

.action-card h3 {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.action-card p {
  font-size: 14px;
  color: #909399;
}

/* 近期活动 */
.recent-activities {
  margin-bottom: 30px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
}

.activity-icon {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: #ecf5ff;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
  flex-shrink: 0;
}

.activity-icon i {
  color: #409EFF;
  font-size: 18px;
}

.activity-content {
  flex: 1;
}

.activity-content h4 {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 4px;
}

.activity-content p {
  font-size: 14px;
  color: #606266;
  margin: 0;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .main-content {
    padding: 15px;
  }
  
  .welcome-content {
    flex-direction: column;
    text-align: center;
  }
  
  .welcome-icon {
    margin-top: 20px;
    font-size: 48px;
  }
  
  .welcome-title {
    font-size: 24px;
  }
  
  .stat-card, .action-card {
    margin-bottom: 15px;
  }
}
</style>