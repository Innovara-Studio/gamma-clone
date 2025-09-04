# 部署指南

## 概述

本指南涵蓋 Gamma Clone 在不同環境下的部署方式，包括本地開發、雲端部署和生產環境設定。

## 本地開發部署

### 系統需求

- **Node.js**: 18.0 或更高版本
- **npm**: 8.0 或更高版本
- **作業系統**: Windows 10+, macOS 10.15+, Ubuntu 18.04+

### 快速開始

```bash
# 1. 克隆專案
git clone <repository-url>
cd gamma-clone

# 2. 安裝依賴
npm install

# 3. 設定環境變數
cp .env.example .env

# 4. 初始化資料庫
npx prisma migrate dev --name init

# 5. 啟動開發伺服器
npm run dev
```

### 環境變數設定

建立 `.env` 檔案：

```env
# 資料庫連線
DATABASE_URL="file:./dev.db"

# 應用程式網址
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# 開發模式設定
NODE_ENV="development"
```

### 開發工具

```bash
# 資料庫管理
npx prisma studio

# 程式碼檢查
npm run lint

# 型別檢查
npx tsc --noEmit

# 建置專案
npm run build
```

## Vercel 部署

### 準備工作

1. **GitHub 整合**
   - 將專案推送到 GitHub 儲存庫
   - 確保所有檔案都已提交

2. **環境變數設定**
   - 在 Vercel 專案設定中新增環境變數
   - 設定生產環境的資料庫連線

### 部署步驟

1. **連接 Vercel**
   ```bash
   # 安裝 Vercel CLI
   npm i -g vercel
   
   # 登入 Vercel
   vercel login
   
   # 部署專案
   vercel
   ```

2. **設定環境變數**
   - 在 Vercel Dashboard 中設定：
     ```
     DATABASE_URL=postgresql://username:password@host:port/database
     NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
     ```

3. **資料庫遷移**
   ```bash
   # 在 Vercel 中執行遷移
   vercel env pull .env.production
   npx prisma migrate deploy
   ```

### Vercel 設定檔

建立 `vercel.json`：

```json
{
  "functions": {
    "app/api/export/pdf/[id]/route.ts": {
      "maxDuration": 30
    }
  },
  "env": {
    "DATABASE_URL": "@database_url"
  }
}
```

## 其他雲端平台部署

### Netlify 部署

1. **建置設定**
   ```toml
   # netlify.toml
   [build]
     command = "npm run build"
     publish = ".next"
   
   [build.environment]
     NODE_VERSION = "18"
   ```

2. **環境變數**
   - 在 Netlify Dashboard 設定環境變數
   - 使用 PostgreSQL 或 Supabase 作為資料庫

### Railway 部署

1. **railway.json 設定**
   ```json
   {
     "build": {
       "builder": "NIXPACKS"
     },
     "deploy": {
       "startCommand": "npm start",
       "healthcheckPath": "/"
     }
   }
   ```

2. **資料庫設定**
   - 使用 Railway 提供的 PostgreSQL
   - 自動設定 `DATABASE_URL`

### DigitalOcean App Platform

1. **app.yaml 設定**
   ```yaml
   name: gamma-clone
   services:
   - name: web
     source_dir: /
     github:
       repo: your-username/gamma-clone
       branch: main
     run_command: npm start
     environment_slug: node-js
     instance_count: 1
     instance_size_slug: basic-xxs
     envs:
     - key: DATABASE_URL
       value: ${db.DATABASE_URL}
   ```

## 生產環境設定

### 資料庫設定

#### PostgreSQL 設定

```env
# 生產環境資料庫連線
DATABASE_URL="postgresql://username:password@host:port/database?schema=public"
```

#### 資料庫遷移

```bash
# 生產環境遷移
npx prisma migrate deploy

# 生成 Prisma Client
npx prisma generate
```

### 環境變數

```env
# 應用程式設定
NODE_ENV="production"
NEXT_PUBLIC_APP_URL="https://your-domain.com"

# 資料庫設定
DATABASE_URL="postgresql://..."

# 安全設定
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="https://your-domain.com"

# 檔案儲存 (可選)
UPLOADTHING_SECRET="your-uploadthing-secret"
UPLOADTHING_APP_ID="your-uploadthing-app-id"
```

### 效能優化

#### Next.js 設定

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['your-domain.com'],
    formats: ['image/webp', 'image/avif'],
  },
  experimental: {
    typedRoutes: true,
  },
  // 生產環境優化
  compress: true,
  poweredByHeader: false,
}

module.exports = nextConfig
```

#### 快取設定

```javascript
// 在 API 路由中設定快取
export async function GET() {
  return new Response(data, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
    },
  })
}
```

### 監控和日誌

#### 錯誤監控

```javascript
// 使用 Sentry 進行錯誤監控
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
})
```

#### 效能監控

```javascript
// 使用 Vercel Analytics
import { Analytics } from '@vercel/analytics/react'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  )
}
```

## Docker 部署

### Dockerfile

```dockerfile
# 使用官方 Node.js 映像
FROM node:18-alpine AS base

# 安裝依賴
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

# 建置應用程式
FROM base AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 生產映像
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:password@db:5432/gamma_clone
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=gamma_clone
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

### 執行 Docker

```bash
# 建置並啟動
docker-compose up -d

# 查看日誌
docker-compose logs -f

# 停止服務
docker-compose down
```

## 安全設定

### HTTPS 設定

```javascript
// next.config.js
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}
```

### 環境變數安全

```bash
# 使用 .env.local 儲存敏感資訊
echo "DATABASE_URL=your-secret-url" > .env.local

# 確保 .env.local 在 .gitignore 中
echo ".env.local" >> .gitignore
```

## 故障排除

### 常見問題

1. **建置失敗**
   ```bash
   # 清除快取
   rm -rf .next node_modules
   npm install
   npm run build
   ```

2. **資料庫連線失敗**
   ```bash
   # 檢查連線字串
   npx prisma db pull
   
   # 重新生成 Client
   npx prisma generate
   ```

3. **PDF 匯出失敗**
   ```bash
   # 檢查 Puppeteer 依賴
   npm install puppeteer
   
   # 在伺服器上安裝 Chrome
   apt-get update && apt-get install -y chromium-browser
   ```

### 效能問題

1. **記憶體使用過高**
   - 檢查圖片大小和格式
   - 優化 PDF 生成設定
   - 實作快取機制

2. **資料庫查詢慢**
   ```sql
   -- 檢查索引
   EXPLAIN ANALYZE SELECT * FROM "Deck" WHERE "id" = 'uuid';
   
   -- 新增索引
   CREATE INDEX idx_deck_user_id ON "Deck"("userId");
   ```

### 監控和除錯

```bash
# 查看應用程式日誌
pm2 logs gamma-clone

# 監控系統資源
htop
iostat -x 1

# 資料庫效能監控
npx prisma studio
```

## 備份和恢復

### 資料庫備份

```bash
# PostgreSQL 備份
pg_dump $DATABASE_URL > backup.sql

# 恢復備份
psql $DATABASE_URL < backup.sql
```

### 檔案備份

```bash
# 備份上傳檔案
tar -czf uploads-backup.tar.gz public/uploads/

# 恢復檔案
tar -xzf uploads-backup.tar.gz
```

---

此部署指南涵蓋了主要的部署場景，根據實際需求選擇適合的部署方式。建議在生產環境部署前先在測試環境進行充分驗證。
