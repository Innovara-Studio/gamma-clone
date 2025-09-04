# Gamma Clone - 簡報製作平台 MVP

一個基於 Next.js 的簡報製作平台，提供類似 Gamma 的編輯體驗，支援多頁面編輯、圖片上傳、公開分享和 PDF 匯出功能。

## 🚀 功能特色

- **📝 富文本編輯** - 基於 Tiptap 的強大編輯器
- **📄 多頁面管理** - 支援多頁簡報編輯和預覽
- **🖼️ 圖片上傳** - 本機圖片上傳和管理
- **🔗 公開分享** - 生成分享連結供他人檢視
- **📄 PDF 匯出** - 一鍵匯出為 PDF 檔案
- **💾 本機儲存** - 使用 SQLite 進行資料持久化
- **🎨 響應式設計** - 基於 Tailwind CSS 的現代化 UI

## 🛠️ 技術棧

### 前端
- **Next.js 14** - React 全端框架，使用 App Router
- **TypeScript** - 型別安全的 JavaScript
- **Tailwind CSS** - 實用優先的 CSS 框架
- **Tiptap** - 可擴展的富文本編輯器
- **Zustand** - 輕量級狀態管理

### 後端
- **Next.js API Routes** - 無伺服器 API 端點
- **Prisma** - 現代化資料庫 ORM
- **SQLite** - 輕量級關聯式資料庫
- **Puppeteer** - PDF 生成工具

### 開發工具
- **ESLint** - 程式碼品質檢查
- **PostCSS** - CSS 後處理器
- **Prisma CLI** - 資料庫遷移工具

## 📦 安裝與設定

### 系統需求
- Node.js 18+ 
- npm 或 yarn
- Windows/macOS/Linux

### 1. 克隆專案
```bash
git clone <repository-url>
cd gamma-clone
```

### 2. 安裝依賴
```bash
npm install
```

### 3. 環境設定
建立 `.env` 檔案：
```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. 初始化資料庫
```bash
npx prisma migrate dev --name init
npx prisma generate
```

### 5. 啟動開發伺服器
```bash
npm run dev
```

開啟瀏覽器前往 `http://localhost:3000`

## 🏗️ 專案結構

```
gamma-clone/
├── app/                          # Next.js App Router
│   ├── (editor)/                 # 編輯器路由群組
│   │   └── deck/[id]/           # 簡報編輯頁面
│   ├── (public)/                 # 公開檢視路由群組
│   │   └── view/[token]/        # 公開分享頁面
│   ├── api/                      # API 路由
│   │   ├── decks/               # 簡報 CRUD API
│   │   ├── upload/              # 圖片上傳 API
│   │   └── export/pdf/          # PDF 匯出 API
│   ├── globals.css              # 全域樣式
│   ├── layout.tsx               # 根佈局
│   └── page.tsx                 # 首頁
├── components/                   # React 組件
│   ├── editor/                  # 編輯器組件
│   │   ├── SlideEditor.tsx      # 頁面編輯器
│   │   ├── SlideList.tsx        # 頁面列表
│   │   └── Toolbar.tsx          # 工具列
│   └── viewer/                  # 檢視器組件
│       └── DeckViewer.tsx       # 簡報檢視器
├── lib/                         # 工具函式庫
│   ├── db.ts                    # 資料庫連接
│   ├── pdf.ts                   # PDF 生成
│   └── utils.ts                 # 通用工具
├── store/                       # 狀態管理
│   └── useEditorStore.ts        # 編輯器狀態
├── types/                       # TypeScript 型別定義
│   └── index.ts
├── prisma/                      # 資料庫相關
│   ├── schema.prisma            # 資料庫結構
│   └── migrations/              # 資料庫遷移
└── public/                      # 靜態資源
    └── uploads/                 # 上傳的圖片
```

## 🔧 API 文檔

### 簡報管理

#### 建立簡報
```http
POST /api/decks
Content-Type: application/json

{
  "title": "我的簡報"
}
```

#### 取得簡報
```http
GET /api/decks/{id}
```

#### 更新簡報
```http
PATCH /api/decks/{id}
Content-Type: application/json

{
  "title": "新標題",
  "theme": { ... },
  "settings": { ... },
  "slides": [ ... ]
}
```

#### 發佈簡報
```http
POST /api/decks/{id}/publish
```

### 檔案上傳

#### 上傳圖片
```http
POST /api/upload
Content-Type: multipart/form-data

file: [圖片檔案]
```

### PDF 匯出

#### 匯出 PDF
```http
GET /api/export/pdf/{id}
```

## 🗄️ 資料庫結構

### Deck (簡報)
- `id` - 唯一識別碼
- `userId` - 使用者 ID
- `title` - 簡報標題
- `theme` - 主題設定 (JSON 字串)
- `settings` - 簡報設定 (JSON 字串)
- `metadata` - 元資料 (JSON 字串)
- `shareToken` - 分享權杖
- `createdAt` - 建立時間
- `updatedAt` - 更新時間

### Slide (頁面)
- `id` - 唯一識別碼
- `deckId` - 所屬簡報 ID
- `order` - 頁面順序
- `layout` - 版面配置
- `content` - 頁面內容 (Tiptap JSON 字串)
- `background` - 背景設定 (JSON 字串)
- `transitions` - 轉場效果 (JSON 字串)
- `notes` - 備註

## 🎨 使用指南

### 建立簡報
1. 在首頁輸入簡報標題
2. 點擊「建立新簡報」
3. 進入編輯器開始編輯

### 編輯內容
1. 使用左側頁面列表切換頁面
2. 在編輯器中輸入文字內容
3. 使用工具列上傳圖片
4. 點擊「新增頁面」建立新頁面

### 儲存與分享
1. 點擊「儲存」按鈕儲存變更
2. 點擊「發佈公開」獲取分享連結
3. 點擊「匯出 PDF」下載 PDF 檔案

## 🚀 部署指南

### Vercel 部署
1. 將專案推送到 GitHub
2. 在 Vercel 中匯入專案
3. 設定環境變數：
   - `DATABASE_URL` - PostgreSQL 連線字串
   - `NEXT_PUBLIC_APP_URL` - 應用程式網址
4. 執行 `npx prisma migrate deploy`

### 其他平台
- 確保 Node.js 18+ 環境
- 設定 PostgreSQL 資料庫
- 更新 `DATABASE_URL` 環境變數
- 執行資料庫遷移

## 🔮 未來規劃

### 短期目標
- [ ] 改進 Tiptap 內容渲染
- [ ] 支援更多版面配置
- [ ] 優化 PDF 匯出品質
- [ ] 加入主題選擇器

### 中期目標
- [ ] 即時協作功能
- [ ] 雲端儲存整合
- [ ] 使用者認證系統
- [ ] 簡報範本庫

### 長期目標
- [ ] 動畫效果支援
- [ ] 多媒體內容整合
- [ ] 團隊協作功能
- [ ] 企業版功能

## 🤝 貢獻指南

1. Fork 專案
2. 建立功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交變更 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

## 📄 授權條款

本專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 檔案

## 📞 支援與回饋

如有問題或建議，請透過以下方式聯繫：
- 建立 Issue
- 發送 Pull Request
- 聯絡開發團隊

---

**Gamma Clone** - 讓簡報製作變得簡單而強大 🚀
