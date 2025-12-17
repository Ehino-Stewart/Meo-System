<template>
  <div class="simple-settings">
    <div class="settings-header">
      <h2 class="settings-title">
        <i class="el-icon-setting"></i>
        系统设置
      </h2>
      <p class="settings-desc">基本系统配置</p>
    </div>

    <div class="settings-content">
      <div class="setting-section">
        <h3 class="section-title">外观设置</h3>
        <div class="setting-items">
          <div class="setting-item">
            <span class="setting-label">深色模式</span>
            <el-switch v-model="settings.darkMode"></el-switch>
          </div>
          <div class="setting-item">
            <span class="setting-label">主题颜色</span>
            <el-color-picker v-model="settings.themeColor" size="small"></el-color-picker>
          </div>
        </div>
      </div>

      <!-- 通知设置 -->
      <div class="setting-section">
        <h3 class="section-title">通知设置</h3>
        <div class="setting-items">
          <div class="setting-item">
            <span class="setting-label">系统通知</span>
            <el-switch v-model="settings.notifications"></el-switch>
          </div>
        </div>
      </div>

      <!-- 安全设置 -->
      <div class="setting-section">
        <h3 class="section-title">安全设置</h3>
        <div class="setting-items">
          <div class="setting-item">
            <span class="setting-label">自动登出</span>
            <el-select v-model="settings.autoLogout" size="small" style="width: 100px">
              <el-option label="15分钟" value="15"></el-option>
              <el-option label="30分钟" value="30"></el-option>
              <el-option label="1小时" value="60"></el-option>
              <el-option label="2小时" value="120"></el-option>
            </el-select>
          </div>
        </div>
      </div>

      <!-- 数据管理 -->
      <div class="setting-section">
        <h3 class="section-title">数据管理</h3>
        <div class="setting-items">
          <div class="setting-item">
            <span class="setting-label">清除缓存</span>
            <el-button type="text" @click="clearCache" size="small">立即清除</el-button>
          </div>
        </div>
      </div>

      <!-- 关于系统 -->
      <div class="setting-section">
        <h3 class="section-title">关于系统</h3>
        <div class="setting-items">
          <div class="setting-item">
            <span class="setting-label">版本</span>
            <span class="setting-value">v2.1.0</span>
          </div>
          <div class="setting-item">
            <span class="setting-label">最后更新</span>
            <span class="setting-value">2024-01-15</span>
          </div>
        </div>
      </div>

      <!-- 保存按钮 -->
      <div class="settings-actions">
        <el-button type="primary" @click="saveSettings" icon="el-icon-check">保存设置</el-button>
        <el-button @click="resetSettings" icon="el-icon-refresh">恢复默认</el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SimpleSettings',
  data() {
    return {
      settings: {
        darkMode: false,
        themeColor: '#409EFF',
        notifications: true,
        autoLogout: '30'
      }
    };
  },
  mounted() {
    // 从本地存储加载设置
    this.loadSettings();
  },
  methods: {
    // 加载设置
    loadSettings() {
      const saved = localStorage.getItem('appSettings');
      if (saved) {
        this.settings = JSON.parse(saved);
      }
    },
    
    // 保存设置
    saveSettings() {
      localStorage.setItem('appSettings', JSON.stringify(this.settings));
      this.$message.success('设置已保存');
    },
    
    // 恢复默认设置
    resetSettings() {
      this.settings = {
        darkMode: false,
        themeColor: '#409EFF',
        notifications: true,
        autoLogout: '30'
      };
      this.$message.info('已恢复默认设置');
    },
    
    // 清除缓存
    clearCache() {
      this.$confirm('确定要清除缓存吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('缓存已清除');
      });
    }
  }
};
</script>

<style scoped>
.simple-settings {
  padding: 20px;
  height: 100%;
  background-color: #f8f9fa;
  min-height: 600px;
}

.settings-header {
  margin-bottom: 30px;
  text-align: center;
}

.settings-title {
  font-size: 22px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.settings-title i {
  color: #409EFF;
}

.settings-desc {
  font-size: 14px;
  color: #909399;
  margin: 0;
}

.settings-content {
  max-width: 500px;
  margin: 0 auto;
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
}

.setting-section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.setting-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-label {
  font-size: 14px;
  color: #606266;
  flex-shrink: 0;
}

.setting-value {
  font-size: 14px;
  color: #909399;
  flex-shrink: 0;
}

.settings-actions {
  margin-top: 40px;
  display: flex;
  justify-content: center;
  gap: 20px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .simple-settings {
    padding: 15px;
  }
  
  .settings-content {
    padding: 20px;
  }
  
  .settings-actions {
    flex-direction: column;
    gap: 10px;
  }
  
  .settings-actions .el-button {
    width: 100%;
  }
}
</style>