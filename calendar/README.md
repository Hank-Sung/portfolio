
# Pixel Flower Calendar Design

This is a code bundle for Pixel Flower Calendar Design. The original project is available at https://www.figma.com/design/Chx7Y1pOU9YHwUrjdvPcy3/Pixel-Flower-Calendar-Design.

## Running the code

Run `npm i` to install the dependencies.

Run `npm run dev` to start the development server.

## Deployment

### Deploy to GitHub Pages (Portfolio Calendar)

**主要部署目標**: `https://hank-sung.github.io/portfolio/calendar`

詳細說明請參考 [DEPLOY_GITHUB.md](./DEPLOY_GITHUB.md)

快速部署：
1. 構建專案: `npm run build`
2. 將 `dist` 目錄內容複製到 portfolio 倉庫的 `calendar` 目錄
3. 推送到 portfolio 倉庫

已配置：
- ✅ Vite `base` 路徑設置為 `/portfolio/calendar/`
- ✅ GitHub Actions workflow 用於自動部署

### Deploy to GitLab

See [DEPLOY.md](./DEPLOY.md) for detailed deployment instructions to GitLab.

The project includes GitLab CI/CD configuration (`.gitlab-ci.yml`) for automatic builds and deployment to GitLab Pages.
