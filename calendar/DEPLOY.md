# GitLab 部署指南

本指南將幫助您將 Pixel Flower Calendar Design 專案部署到 GitLab。

## 📋 前置需求

1. **安裝 Git**
   - 下載並安裝：https://git-scm.com/download/win
   - 安裝完成後，重新開啟終端

2. **GitLab 帳號**
   - 如果還沒有帳號，請到 https://gitlab.com 註冊

## 🚀 部署步驟

### 步驟 1：初始化 Git 倉庫（如果尚未初始化）

```powershell
# 在專案目錄下執行
git init
```

### 步驟 2：添加所有文件到 Git

```powershell
git add .
git commit -m "Initial commit: Pixel Flower Calendar Design"
```

### 步驟 3：在 GitLab 上創建新專案

1. 登入 GitLab
2. 點擊右上角的 **"+"** 按鈕，選擇 **"New project/repository"**
3. 選擇 **"Create blank project"**
4. 填寫專案資訊：
   - **Project name**: Pixel Flower Calendar Design
   - **Visibility Level**: 選擇 Public 或 Private
5. 點擊 **"Create project"**

### 步驟 4：連接本地倉庫到 GitLab

在 GitLab 專案頁面，複製專案的 URL（HTTPS 或 SSH），然後執行：

```powershell
# 替換 <your-gitlab-url> 為您的實際 GitLab 專案 URL
git remote add origin <your-gitlab-url>

# 例如：
# git remote add origin https://gitlab.com/your-username/pixel-flower-calendar-design.git
```

### 步驟 5：推送到 GitLab

```powershell
git branch -M main
git push -u origin main
```

## 🌐 部署到 GitLab Pages（可選）

如果您想要將網站部署到 GitLab Pages 讓其他人可以訪問：

### 方法 1：使用 GitLab CI/CD（已配置）

1. 確保 `.gitlab-ci.yml` 文件已存在（已為您創建）
2. 推送代碼後，GitLab 會自動執行 CI/CD 流程
3. 構建完成後，前往 **Settings > Pages** 查看部署的網站 URL

### 方法 2：手動配置 Vite base 路徑

如果您的 GitLab Pages URL 是 `https://username.gitlab.io/project-name`，需要更新 `vite.config.ts`：

```typescript
export default defineConfig({
  base: '/project-name/',  // 替換為您的專案名稱
  // ... 其他配置
})
```

### 方法 3：使用自定義域名

如果您有自定義域名，可以：
1. 在 `vite.config.ts` 中設置 `base: '/'`
2. 在 GitLab Pages 設置中添加自定義域名

## 📝 常用 Git 命令

```powershell
# 查看狀態
git status

# 添加文件
git add .

# 提交更改
git commit -m "描述您的更改"

# 推送到 GitLab
git push

# 拉取最新更改
git pull

# 查看遠端倉庫
git remote -v
```

## 🔧 故障排除

### 問題 1：Git 命令找不到
**解決方案**：確保已安裝 Git 並重新開啟終端

### 問題 2：推送被拒絕
**解決方案**：
```powershell
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### 問題 3：GitLab Pages 無法訪問
**解決方案**：
- 檢查 CI/CD Pipeline 是否成功
- 確認在 Settings > Pages 中已啟用 Pages
- 檢查 `vite.config.ts` 中的 `base` 路徑設置

## 📚 更多資源

- [GitLab 文檔](https://docs.gitlab.com/)
- [GitLab Pages 文檔](https://docs.gitlab.com/ee/user/project/pages/)
- [Vite 部署指南](https://vitejs.dev/guide/static-deploy.html)

