@echo off
REM 部署腳本 - Windows 批次文件版本
echo 🚀 開始部署 Calendar 應用到 Portfolio...
echo.

REM 檢查 Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 錯誤: 未找到 Node.js，請先安裝 Node.js
    echo 下載地址: https://nodejs.org/
    pause
    exit /b 1
)

REM 安裝依賴
echo 📦 步驟 1: 安裝依賴...
call npm install
if %errorlevel% neq 0 (
    echo ❌ 依賴安裝失敗
    pause
    exit /b 1
)

REM 構建專案
echo.
echo 🔨 步驟 2: 構建專案...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ 構建失敗
    pause
    exit /b 1
)

echo ✅ 構建完成！
echo.

REM 檢查 dist 目錄
if not exist "dist" (
    echo ❌ 錯誤: dist 目錄不存在
    pause
    exit /b 1
)

echo 📤 步驟 3: 準備部署...
echo.
echo ⚠️  請手動執行以下步驟：
echo.
echo 1. 前往上一層目錄並克隆/更新 portfolio 倉庫：
echo    cd ..
echo    git clone https://github.com/hank-sung/portfolio.git
echo    或
echo    cd portfolio
echo    git pull
echo.
echo 2. 創建 calendar 目錄並複製文件：
echo    mkdir portfolio\calendar
echo    xcopy /E /I /Y dist\* portfolio\calendar\
echo.
echo 3. 提交並推送：
echo    cd portfolio
echo    git add calendar/
echo    git commit -m "Deploy calendar app"
echo    git push
echo.
echo 🌐 部署後訪問: https://hank-sung.github.io/portfolio/calendar
echo.
pause

