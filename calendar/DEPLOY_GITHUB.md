# 部署到 GitHub Pages - Calendar 應用

本指南將幫助您將 Pixel Flower Calendar Design 部署到 `https://hank-sung.github.io/portfolio/calendar`

## 📋 配置說明

已為您配置：
- ✅ `vite.config.ts` 中的 `base: '/portfolio/calendar/'`
- ✅ GitHub Actions workflow 用於自動部署

## 🚀 部署方法

### 方法 1：自動部署（推薦）

#### 步驟 1：設置 GitHub Token

1. 前往 GitHub Settings > Developer settings > Personal access tokens > Tokens (classic)
2. 點擊 "Generate new token (classic)"
3. 設置權限：
   - ✅ `repo` (完整倉庫權限)
4. 複製生成的 token

#### 步驟 2：在當前倉庫設置 Secret

1. 前往這個專案的 GitHub 倉庫
2. 進入 **Settings > Secrets and variables > Actions**
3. 點擊 **New repository secret**
4. 名稱：`PORTFOLIO_DEPLOY_TOKEN`
5. 值：貼上剛才複製的 token
6. 點擊 **Add secret**

#### 步驟 3：更新 Workflow 配置

編輯 `.github/workflows/deploy-to-portfolio.yml`，確認：
- `repository: hank-sung/portfolio` 是正確的倉庫名稱

#### 步驟 4：推送代碼

```powershell
git add .
git commit -m "Configure deployment to portfolio/calendar"
git push
```

推送後，GitHub Actions 會自動：
1. 構建專案
2. 將構建結果複製到 portfolio 倉庫的 `calendar` 目錄
3. 推送到 portfolio 倉庫

### 方法 2：手動部署

#### 步驟 1：構建專案

```powershell
npm install
npm run build
```

#### 步驟 2：複製到 Portfolio 倉庫

1. 克隆或更新您的 portfolio 倉庫：
```powershell
cd ..
git clone https://github.com/hank-sung/portfolio.git
# 或如果已存在：
# cd portfolio
# git pull
```

2. 創建 calendar 目錄並複製文件：
```powershell
# 在 portfolio 倉庫目錄下
mkdir -p calendar
# 從當前專案的 dist 目錄複製所有文件到 calendar
xcopy /E /I "..\Pixel Flower Calendar Design\dist\*" "calendar\"
```

3. 提交並推送：
```powershell
cd portfolio
git add calendar/
git commit -m "Add calendar app"
git push
```

#### 步驟 3：啟用 GitHub Pages（如果尚未啟用）

1. 前往 portfolio 倉庫的 **Settings > Pages**
2. 確保 Source 設置為 `Deploy from a branch`
3. 選擇分支（通常是 `main` 或 `gh-pages`）
4. 選擇 `/ (root)` 作為目錄
5. 點擊 **Save**

## 🔍 驗證部署

部署完成後，訪問：
- https://hank-sung.github.io/portfolio/calendar

如果頁面無法正常顯示，請檢查：
1. 確認 `vite.config.ts` 中的 `base` 路徑正確
2. 確認 portfolio 倉庫的 GitHub Pages 已啟用
3. 檢查瀏覽器控制台是否有錯誤

## 📝 本地測試

在部署前，可以在本地測試構建：

```powershell
npm run build
```

構建完成後，可以使用本地伺服器測試：

```powershell
# 安裝 serve（如果尚未安裝）
npm install -g serve

# 在 dist 目錄下啟動伺服器
cd dist
serve -s . -l 5000
```

然後訪問 `http://localhost:5000/portfolio/calendar` 測試（注意：本地測試時路徑可能不完全匹配）

## 🔧 故障排除

### 問題 1：GitHub Actions 部署失敗
- 檢查 `PORTFOLIO_DEPLOY_TOKEN` secret 是否正確設置
- 確認 token 有 `repo` 權限
- 檢查 workflow 文件中的倉庫名稱是否正確

### 問題 2：頁面顯示 404
- 確認 `base` 路徑設置為 `/portfolio/calendar/`（注意結尾的斜線）
- 確認文件已正確複製到 portfolio 倉庫的 `calendar` 目錄

### 問題 3：資源加載失敗
- 檢查所有資源路徑是否使用相對路徑
- 確認 `vite.config.ts` 中的 `base` 配置正確

## 📚 相關文件

- `vite.config.ts` - Vite 構建配置
- `.github/workflows/deploy-to-portfolio.yml` - 自動部署工作流程

