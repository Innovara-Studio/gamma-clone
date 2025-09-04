# 系統架構文檔

## 整體架構

Gamma Clone 採用現代化的全端 Web 應用架構，基於 Next.js 14 的 App Router 模式，提供完整的簡報製作和分享功能。

```mermaid
graph TB
    A[用戶端瀏覽器] --> B[Next.js 應用]
    B --> C[API Routes]
    B --> D[React 組件]
    C --> E[Prisma ORM]
    E --> F[SQLite 資料庫]
    C --> G[檔案系統]
    C --> H[Puppeteer PDF]
    D --> I[Zustand 狀態管理]
    D --> J[Tiptap 編輯器]
```

## 技術架構層次

### 1. 展示層 (Presentation Layer)
- **Next.js App Router** - 路由和頁面渲染
- **React 組件** - UI 組件化架構
- **Tailwind CSS** - 樣式系統
- **Tiptap** - 富文本編輯器

### 2. 業務邏輯層 (Business Logic Layer)
- **API Routes** - 業務邏輯處理
- **Zustand Store** - 前端狀態管理
- **工具函式** - 通用業務邏輯

### 3. 資料存取層 (Data Access Layer)
- **Prisma ORM** - 資料庫抽象層
- **SQLite** - 資料持久化
- **檔案系統** - 靜態資源管理

### 4. 外部服務層 (External Services Layer)
- **Puppeteer** - PDF 生成服務
- **檔案上傳** - 圖片處理服務

## 核心模組設計

### 編輯器模組 (Editor Module)

```typescript
// 編輯器狀態管理
interface EditorState {
  deck: Deck | null;
  index: number;
  setDeck: (deck: Deck) => void;
  setIndex: (index: number) => void;
  updateCurrentSlide: (content: any) => void;
  addSlide: () => void;
  deleteSlide: () => void;
}
```

**職責：**
- 管理簡報編輯狀態
- 處理頁面切換邏輯
- 協調編輯器組件間的通訊

### 資料模型 (Data Models)

```typescript
// 簡報模型
model Deck {
  id          String    @id @default(uuid())
  userId      String
  title       String
  theme       String    // JSON 序列化
  settings    String    // JSON 序列化
  metadata    String    // JSON 序列化
  slides      Slide[]
  shareToken  String?   @unique
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
}

// 頁面模型
model Slide {
  id          String   @id @default(uuid())
  deckId      String
  order       Int
  layout      String
  content     String   // Tiptap JSON 序列化
  background  String?  // JSON 序列化
  transitions String?  // JSON 序列化
  notes       String?
  Deck        Deck     @relation(fields: [deckId], references: [id], onDelete: Cascade)
}
```

### API 設計模式

#### RESTful API 設計
- `GET /api/decks/{id}` - 取得簡報
- `POST /api/decks` - 建立簡報
- `PATCH /api/decks/{id}` - 更新簡報
- `POST /api/decks/{id}/publish` - 發佈簡報

#### 檔案處理 API
- `POST /api/upload` - 圖片上傳
- `GET /api/export/pdf/{id}` - PDF 匯出

## 資料流程設計

### 1. 簡報建立流程

```mermaid
sequenceDiagram
    participant U as 用戶
    participant F as 前端
    participant A as API
    participant D as 資料庫
    
    U->>F: 輸入標題，點擊建立
    F->>A: POST /api/decks
    A->>D: 建立 Deck 記錄
    A->>D: 建立初始 Slide
    D-->>A: 回傳 Deck ID
    A-->>F: 回傳 {id}
    F->>F: 導航到 /deck/{id}
```

### 2. 內容編輯流程

```mermaid
sequenceDiagram
    participant U as 用戶
    participant E as 編輯器
    participant S as Store
    participant A as API
    
    U->>E: 編輯內容
    E->>S: updateCurrentSlide()
    S->>S: 更新狀態
    U->>A: 點擊儲存
    A->>A: PATCH /api/decks/{id}
    A-->>E: 回傳更新後資料
    E->>S: setDeck()
```

### 3. 圖片上傳流程

```mermaid
sequenceDiagram
    participant U as 用戶
    participant F as 前端
    participant A as API
    participant FS as 檔案系統
    
    U->>F: 選擇圖片檔案
    F->>A: POST /api/upload (FormData)
    A->>FS: 儲存到 public/uploads/
    FS-->>A: 回傳檔案路徑
    A-->>F: 回傳 {url}
    F->>F: 插入圖片到編輯器
```

## 狀態管理架構

### Zustand Store 設計

```typescript
// 編輯器狀態
const useEditorStore = create<EditorState>((set, get) => ({
  // 狀態
  deck: null,
  index: 0,
  
  // 動作
  setDeck: (deck) => set({ deck, index: 0 }),
  setIndex: (index) => set({ index }),
  updateCurrentSlide: (content) => {
    const { deck, index } = get();
    if (!deck) return;
    const slides = [...deck.slides];
    slides[index] = { ...slides[index], content };
    set({ deck: { ...deck, slides } });
  },
  // ... 其他動作
}));
```

**設計原則：**
- 單一資料來源
- 不可變狀態更新
- 純函式動作
- 型別安全

## 安全性考量

### 1. 輸入驗證
- API 端點參數驗證
- 檔案上傳類型限制
- SQL 注入防護 (Prisma ORM)

### 2. 檔案安全
- 圖片檔案類型驗證
- 檔案大小限制
- 安全的檔案命名

### 3. 資料保護
- 敏感資料序列化
- 分享權杖生成
- 資料庫連線安全

## 效能優化策略

### 1. 前端優化
- 組件懶載入
- 圖片優化
- 狀態更新防抖
- 虛擬化長列表

### 2. 後端優化
- 資料庫查詢優化
- 快取策略
- 檔案壓縮
- API 回應優化

### 3. 部署優化
- 靜態資源 CDN
- 資料庫連線池
- 記憶體管理
- 監控和日誌

## 擴展性設計

### 1. 水平擴展
- 無狀態 API 設計
- 資料庫分片準備
- 檔案儲存抽象化

### 2. 功能擴展
- 模組化組件設計
- 插件化編輯器
- 可配置主題系統

### 3. 整合擴展
- 第三方服務抽象
- Webhook 支援
- API 版本控制

## 監控和日誌

### 1. 應用監控
- 效能指標追蹤
- 錯誤率監控
- 使用者行為分析

### 2. 系統監控
- 伺服器資源使用
- 資料庫效能
- 檔案系統狀態

### 3. 業務監控
- 簡報建立數量
- 分享連結使用
- PDF 匯出統計

## 故障排除指南

### 常見問題
1. **資料庫連線失敗** - 檢查 DATABASE_URL 設定
2. **圖片上傳失敗** - 檢查檔案權限和大小
3. **PDF 匯出失敗** - 檢查 Puppeteer 安裝
4. **編輯器載入失敗** - 檢查 Tiptap 依賴

### 除錯工具
- 瀏覽器開發者工具
- Prisma Studio
- Next.js 除錯模式
- 伺服器日誌

---

此架構文檔會隨著專案發展持續更新，確保技術決策的可追溯性和團隊協作的一致性。
