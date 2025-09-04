# API 文檔

## 概述

Gamma Clone 提供 RESTful API 用於簡報管理、檔案上傳和 PDF 匯出功能。所有 API 端點都基於 Next.js API Routes 實現。

## 基礎資訊

- **Base URL**: `http://localhost:3000/api`
- **Content-Type**: `application/json` (除檔案上傳外)
- **認證**: 目前為 MVP 版本，暫無認證機制

## 錯誤處理

所有 API 回應都遵循統一的錯誤格式：

```json
{
  "error": "錯誤訊息",
  "code": "ERROR_CODE"
}
```

### HTTP 狀態碼

- `200` - 成功
- `201` - 建立成功
- `400` - 請求參數錯誤
- `404` - 資源不存在
- `500` - 伺服器內部錯誤

## 簡報管理 API

### 建立簡報

建立新的簡報並返回簡報 ID。

```http
POST /api/decks
Content-Type: application/json

{
  "title": "我的新簡報"
}
```

**請求參數：**
- `title` (string, 可選) - 簡報標題，預設為 "未命名簡報"

**回應：**
```json
{
  "id": "uuid-string"
}
```

**範例：**
```bash
curl -X POST http://localhost:3000/api/decks \
  -H "Content-Type: application/json" \
  -d '{"title": "產品介紹簡報"}'
```

### 取得簡報

根據 ID 取得簡報詳細資訊。

```http
GET /api/decks/{id}
```

**路徑參數：**
- `id` (string) - 簡報唯一識別碼

**回應：**
```json
{
  "id": "uuid-string",
  "userId": "demo-user",
  "title": "我的簡報",
  "theme": {
    "preset": "minimal",
    "colors": {
      "primary": "#0ea5e9",
      "secondary": "#64748b",
      "background": "#ffffff",
      "text": "#0f172a"
    },
    "typography": {
      "headingFont": "ui-sans-serif",
      "bodyFont": "ui-sans-serif",
      "scale": 1.0
    }
  },
  "settings": {
    "isPublic": false,
    "allowComments": false
  },
  "metadata": {
    "viewCount": 0
  },
  "shareToken": null,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z",
  "slides": [
    {
      "id": "slide-uuid",
      "deckId": "deck-uuid",
      "order": 0,
      "layout": "hero",
      "content": {
        "type": "doc",
        "content": [
          {
            "type": "heading",
            "attrs": { "level": 1 },
            "content": [{ "type": "text", "text": "我的簡報" }]
          }
        ]
      },
      "background": null,
      "transitions": null,
      "notes": null
    }
  ]
}
```

### 更新簡報

更新簡報的標題、主題、設定或頁面內容。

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

**路徑參數：**
- `id` (string) - 簡報唯一識別碼

**請求參數：**
- `title` (string, 可選) - 簡報標題
- `theme` (object, 可選) - 主題設定
- `settings` (object, 可選) - 簡報設定
- `slides` (array, 可選) - 頁面陣列

**回應：** 返回更新後的完整簡報物件

**範例：**
```bash
curl -X PATCH http://localhost:3000/api/decks/deck-id \
  -H "Content-Type: application/json" \
  -d '{"title": "更新後的標題"}'
```

### 發佈簡報

將簡報設為公開並生成分享連結。

```http
POST /api/decks/{id}/publish
```

**路徑參數：**
- `id` (string) - 簡報唯一識別碼

**回應：**
```json
{
  "token": "share-token-string"
}
```

**使用方式：**
分享連結格式：`http://localhost:3000/view/{token}`

## 檔案管理 API

### 上傳圖片

上傳圖片檔案並返回可存取的 URL。

```http
POST /api/upload
Content-Type: multipart/form-data

file: [圖片檔案]
```

**請求參數：**
- `file` (File) - 圖片檔案，支援常見圖片格式

**回應：**
```json
{
  "url": "/uploads/filename.jpg"
}
```

**支援格式：**
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)

**檔案限制：**
- 最大檔案大小：10MB
- 檔案會自動重新命名為 UUID

**範例：**
```bash
curl -X POST http://localhost:3000/api/upload \
  -F "file=@image.jpg"
```

## PDF 匯出 API

### 匯出 PDF

將簡報匯出為 PDF 檔案。

```http
GET /api/export/pdf/{id}
```

**路徑參數：**
- `id` (string) - 簡報唯一識別碼

**回應：**
- Content-Type: `application/pdf`
- Content-Disposition: `attachment; filename="deck-{id}.pdf"`

**技術細節：**
- 使用 Puppeteer 生成 PDF
- 格式：A4
- 包含背景和樣式
- 自動分頁

**範例：**
```bash
curl -O http://localhost:3000/api/export/pdf/deck-id
```

## 資料型別定義

### Deck (簡報)

```typescript
interface Deck {
  id: string;
  userId: string;
  title: string;
  theme: ThemeConfig;
  settings: DeckSettings;
  metadata: DeckMetadata;
  shareToken: string | null;
  createdAt: string;
  updatedAt: string;
  slides: Slide[];
}
```

### Slide (頁面)

```typescript
interface Slide {
  id: string;
  deckId: string;
  order: number;
  layout: LayoutType;
  content: TiptapContent;
  background: BackgroundConfig | null;
  transitions: TransitionConfig | null;
  notes: string | null;
}
```

### ThemeConfig (主題設定)

```typescript
interface ThemeConfig {
  preset: 'minimal' | 'dark' | 'corporate' | 'creative';
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    scale: number;
  };
}
```

### DeckSettings (簡報設定)

```typescript
interface DeckSettings {
  isPublic: boolean;
  shareToken?: string;
  allowComments: boolean;
}
```

### LayoutType (版面類型)

```typescript
type LayoutType = 'single' | 'two-column' | 'hero' | 'blank';
```

## 使用範例

### 完整的簡報建立流程

```javascript
// 1. 建立簡報
const createResponse = await fetch('/api/decks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: '我的簡報' })
});
const { id } = await createResponse.json();

// 2. 上傳圖片
const formData = new FormData();
formData.append('file', imageFile);
const uploadResponse = await fetch('/api/upload', {
  method: 'POST',
  body: formData
});
const { url } = await uploadResponse.json();

// 3. 更新簡報內容
const updateResponse = await fetch(`/api/decks/${id}`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    slides: [
      {
        order: 0,
        layout: 'hero',
        content: {
          type: 'doc',
          content: [
            {
              type: 'heading',
              attrs: { level: 1 },
              content: [{ type: 'text', text: '我的簡報' }]
            },
            {
              type: 'image',
              attrs: { src: url, alt: '圖片' }
            }
          ]
        }
      }
    ]
  })
});

// 4. 發佈簡報
const publishResponse = await fetch(`/api/decks/${id}/publish`, {
  method: 'POST'
});
const { token } = await publishResponse.json();

// 5. 匯出 PDF
window.open(`/api/export/pdf/${id}`, '_blank');
```

## 速率限制

目前 MVP 版本暫無速率限制，但建議：
- 單次上傳檔案不超過 10MB
- 避免頻繁的資料庫操作
- 合理使用 PDF 匯出功能

## 版本控制

API 目前為 v1 版本，未來更新將：
- 保持向後相容性
- 使用版本前綴 (如 `/api/v2/`)
- 提供遷移指南

## 除錯指南

### 常見錯誤

1. **404 Not Found**
   - 檢查 API 路徑是否正確
   - 確認簡報 ID 是否存在

2. **400 Bad Request**
   - 檢查請求參數格式
   - 確認 Content-Type 設定

3. **500 Internal Server Error**
   - 檢查伺服器日誌
   - 確認資料庫連線狀態

### 除錯工具

- 使用瀏覽器開發者工具的 Network 標籤
- 檢查 Next.js 伺服器控制台輸出
- 使用 Prisma Studio 檢查資料庫狀態

---

此 API 文檔會隨著功能更新持續維護，確保開發者能順利整合和使用各項功能。
