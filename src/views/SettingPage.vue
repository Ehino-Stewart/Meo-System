<template>
  <div class="simple-settings">
    <div class="settings-header">
      <h2 class="settings-title">
        <i class="el-icon-setting" :style="{ color: settings.themeColor }"></i>
        系统设置
      </h2>
      <p class="settings-desc">基本系统配置</p>
    </div>

    <div class="settings-content">
      <!-- 外观设置 -->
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
      },
      themeStyleId: 'dynamic-theme-style'
    };
  },
  mounted() {
    this.loadSettings();
  },
  watch: {
    'settings.themeColor': {
      handler(newColor) {
        this.applyTheme(newColor);
      },
      immediate: true
    }
  },
  beforeDestroy() {
    const style = document.getElementById(this.themeStyleId);
    if (style) style.remove();
  },
  methods: {
    loadSettings() {
      const saved = localStorage.getItem('appSettings');
      if (saved) {
        this.settings = JSON.parse(saved);
      }
    },

    saveSettings() {
      localStorage.setItem('appSettings', JSON.stringify(this.settings));
      this.$message.success('设置已保存');
    },

    resetSettings() {
      this.settings = {
        darkMode: false,
        themeColor: '#409EFF',
        notifications: true,
        autoLogout: '30'
      };
      this.$message.info('已恢复默认设置');
    },

    clearCache() {
      this.$confirm('确定要清除缓存吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$message.success('缓存已清除');
      }).catch(() => {});
    },

    // 应用主题颜色
    applyTheme(color) {
      const oldStyle = document.getElementById(this.themeStyleId);
      if (oldStyle) oldStyle.remove();

      const style = document.createElement('style');
      style.id = this.themeStyleId;
      style.innerHTML = `
        /* 主要按钮 */
        .el-button--primary {
          background-color: ${color} !important;
          border-color: ${color} !important;
        }
        .el-button--primary:hover {
          filter: brightness(0.9);
        }
        .el-button--primary:active {
          filter: brightness(1.1);
        }

        /* 开关激活状态 */
        .el-switch.is-checked .el-switch__core {
          background-color: ${color} !important;
          border-color: ${color} !important;
        }

        /* 分页激活项 */
        .el-pagination.is-background .el-pager li.active {
          background-color: ${color} !important;
        }

        /* 单选框选中状态 */
        .el-radio__input.is-checked .el-radio__inner {
          background-color: ${color} !important;
          border-color: ${color} !important;
        }
        .el-radio__input.is-checked + .el-radio__label {
          color: ${color} !important;
        }

        /* 复选框选中状态 */
        .el-checkbox__input.is-checked .el-checkbox__inner {
          background-color: ${color} !important;
          border-color: ${color} !important;
        }
        .el-checkbox__input.is-checked + .el-checkbox__label {
          color: ${color} !important;
        }

        /* 链接颜色 */
        a {
          color: ${color} !important;
        }

        /* 滑块进度条 */
        .el-slider__bar {
          background-color: ${color} !important;
        }

        /* 标签页激活项 */
        .el-tabs__active-bar {
          background-color: ${color} !important;
        }
        .el-tabs__item.is-active {
          color: ${color} !important;
        }

        /* ===== 头部导航（HeadNav）背景颜色修改 ===== */
        /* 头部导航整体背景改为主题色 */
        .el-menu--horizontal.el-menu {
          background-color: ${color} !important;
        }
        /* 保持菜单项文字为白色 */
        .el-menu--horizontal .el-menu-item {
          color: #fff !important;
        }
        /* 激活项文字颜色和下划线保持原来的黄色 */
        .el-menu--horizontal .el-menu-item.is-active {
          color: #ffd04b !important;
          border-bottom-color: #ffd04b !important;
        }
        /* 菜单项悬停效果（使用半透明叠加，保证可读性） */
        .el-menu--horizontal .el-menu-item:hover {
          background-color: ${this.hexToRgba(color, 0.8)} !important;
          color: #fff !important;
        }
        /* 用户ID保持黄色，不修改 */
        .user-id, .user-name {
          color: #ffd04b !important;
        }
        /* 文本按钮保持白色 */
        .el-button--text {
          color: #fff !important;
        }
        .el-button--text:hover {
          color: #ffd04b !important;
        }
      `;
      document.head.appendChild(style);
    },

    // 辅助方法：将十六进制颜色转换为 rgba
    hexToRgba(hex, alpha) {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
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