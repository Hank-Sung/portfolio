# 部署腳本 - 將 Calendar 應用部署到 Portfolio 倉庫
# 使用方法: .\deploy.ps1

Write-Host "🚀 開始部署 Calendar 應用到 Portfolio..." -ForegroundColor Green

# 檢查 Node.js 是否安裝
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js 版本: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ 錯誤: 未找到 Node.js，請先安裝 Node.js" -ForegroundColor Red
    Write-Host "下載地址: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# 檢查 npm 是否安裝
try {
    $npmVersion = npm --version
    Write-Host "✅ npm 版本: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ 錯誤: 未找到 npm" -ForegroundColor Red
    exit 1
}

# 檢查 Git 是否安裝
try {
    $gitVersion = git --version
    Write-Host "✅ Git 版本: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ 錯誤: 未找到 Git，請先安裝 Git" -ForegroundColor Red
    Write-Host "下載地址: https://git-scm.com/download/win" -ForegroundColor Yellow
    exit 1
}

# 步驟 1: 安裝依賴
Write-Host "`n📦 步驟 1: 安裝依賴..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 依賴安裝失敗" -ForegroundColor Red
    exit 1
}

# 步驟 2: 構建專案
Write-Host "`n🔨 步驟 2: 構建專案..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 構建失敗" -ForegroundColor Red
    exit 1
}

Write-Host "✅ 構建完成！" -ForegroundColor Green

# 步驟 3: 檢查 dist 目錄
if (-Not (Test-Path "dist")) {
    Write-Host "❌ 錯誤: dist 目錄不存在" -ForegroundColor Red
    exit 1
}

# 步驟 4: 部署到 Portfolio 倉庫
Write-Host "`n📤 步驟 3: 部署到 Portfolio 倉庫..." -ForegroundColor Cyan

$portfolioPath = "..\portfolio"
$calendarPath = "$portfolioPath\calendar"

# 檢查 portfolio 倉庫是否存在
if (-Not (Test-Path $portfolioPath)) {
    Write-Host "`n⚠️  Portfolio 倉庫不存在，正在克隆..." -ForegroundColor Yellow
    Write-Host "請確認您的 portfolio 倉庫 URL，然後執行以下命令：" -ForegroundColor Yellow
    Write-Host "  cd .." -ForegroundColor White
    Write-Host "  git clone https://github.com/hank-sung/portfolio.git" -ForegroundColor White
    Write-Host "`n或者手動將 dist 目錄內容複製到 portfolio 倉庫的 calendar 目錄" -ForegroundColor Yellow
    
    # 創建臨時說明文件
    $instructions = @"
部署說明：
1. 構建已完成，dist 目錄已準備好
2. 請手動執行以下步驟：
   a. 前往上一層目錄
   b. 克隆或更新 portfolio 倉庫：
      git clone https://github.com/hank-sung/portfolio.git
      或
      cd portfolio
      git pull
   c. 創建 calendar 目錄：
      mkdir portfolio\calendar
   d. 複製 dist 目錄內容到 calendar：
      xcopy /E /I /Y dist\* portfolio\calendar\
   e. 提交並推送：
      cd portfolio
      git add calendar/
      git commit -m "Deploy calendar app"
      git push
"@
    $instructions | Out-File -FilePath "DEPLOY_INSTRUCTIONS.txt" -Encoding UTF8
    Write-Host "`n📝 已創建 DEPLOY_INSTRUCTIONS.txt 文件，請查看詳細說明" -ForegroundColor Cyan
    exit 0
}

# 如果 portfolio 倉庫存在，自動部署
Write-Host "找到 Portfolio 倉庫，開始部署..." -ForegroundColor Green

# 創建 calendar 目錄
if (-Not (Test-Path $calendarPath)) {
    New-Item -ItemType Directory -Path $calendarPath -Force | Out-Null
    Write-Host "✅ 創建 calendar 目錄" -ForegroundColor Green
}

# 複製文件
Write-Host "複製構建文件..." -ForegroundColor Cyan
Copy-Item -Path "dist\*" -Destination $calendarPath -Recurse -Force
Write-Host "✅ 文件複製完成" -ForegroundColor Green

# 進入 portfolio 目錄並提交
Write-Host "`n📝 提交更改..." -ForegroundColor Cyan
Push-Location $portfolioPath

try {
    # 檢查是否為 git 倉庫
    if (-Not (Test-Path ".git")) {
        Write-Host "⚠️  警告: Portfolio 目錄不是 Git 倉庫" -ForegroundColor Yellow
        Write-Host "請手動初始化 Git 或檢查目錄" -ForegroundColor Yellow
        Pop-Location
        exit 0
    }

    # 添加文件
    git add calendar/
    
    # 檢查是否有更改
    $status = git status --porcelain
    if ($status) {
        git commit -m "Deploy calendar app - $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
        Write-Host "✅ 更改已提交" -ForegroundColor Green
        
        Write-Host "`n📤 推送到 GitHub..." -ForegroundColor Cyan
        Write-Host "請確認是否要推送？(Y/N)" -ForegroundColor Yellow
        $confirm = Read-Host
        if ($confirm -eq "Y" -or $confirm -eq "y") {
            git push
            Write-Host "✅ 部署完成！" -ForegroundColor Green
            Write-Host "`n🌐 訪問: https://hank-sung.github.io/portfolio/calendar" -ForegroundColor Cyan
        } else {
            Write-Host "⏸️  已跳過推送，您可以稍後手動執行 git push" -ForegroundColor Yellow
        }
    } else {
        Write-Host "ℹ️  沒有需要提交的更改" -ForegroundColor Yellow
    }
} catch {
    Write-Host "❌ 錯誤: $_" -ForegroundColor Red
} finally {
    Pop-Location
}

Write-Host "`n✨ 部署流程完成！" -ForegroundColor Green

