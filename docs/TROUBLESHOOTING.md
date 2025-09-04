# 故障排除指南

本指南涵蓋 Gamma Clone 常見問題的解決方案和除錯技巧。

## 常見問題

### 安裝和設定問題

#### 1. Node.js 版本不相容

**問題**: 安裝依賴時出現版本錯誤

**錯誤訊息**:
```
error: This version of Node.js is not supported
```

**解決方案**:
```bash
# 檢查 Node.js 版本
node --version

# 如果版本低於 18，請升級
# 使用 nvm 管理 Node.js 版本
nvm install 18
nvm use 18

# 或下載最新 LTS 版本
# https://nodejs.org/
```

#### 2. npm 命令無法識別

**問題**: PowerShell 中無法執行 npm 命令

**錯誤訊息**:
```
npm : 無法辨識 'npm' 詞彙是否為 Cmdlet、函數、指令檔或可執行程式的名稱
```

**解決方案**:
```powershell
# 方法 1: 重新啟動 PowerShell
# 關閉並重新開啟 PowerShell

# 方法 2: 手動設定環境變數
$env:PATH += ";C:\Program Files\nodejs"

# 方法 3: 使用完整路徑
& "C:\Program Files\nodejs\npm.cmd" --version
```

#### 3. Prisma 資料庫連線失敗

**問題**: 資料庫遷移或查詢失敗

**錯誤訊息**:
```
Error: Can't reach database server
```

**解決方案**:
```bash
# 檢查 .env 檔案
cat .env

# 確保 DATABASE_URL 正確設定
DATABASE_URL="file:./dev.db"

# 重新生成 Prisma Client
npx prisma generate

# 重置資料庫
npx prisma migrate reset
```

### 開發伺服器問題

#### 1. 開發伺服器無法啟動

**問題**: `npm run dev` 失敗

**可能原因**:
- 端口被占用
- 依賴安裝不完整
- 環境變數設定錯誤

**解決方案**:
```bash
# 檢查端口占用
netstat -ano | findstr :3000

# 終止占用端口的程序
taskkill /PID <PID> /F

# 重新安裝依賴
rm -rf node_modules package-lock.json
npm install

# 檢查環境變數
cat .env

# 重新啟動
npm run dev
```

#### 2. 熱重載不工作

**問題**: 修改程式碼後頁面不自動更新

**解決方案**:
```bash
# 檢查檔案監控限制
# Windows: 增加檔案監控限制
echo fs.inotify.max_user_watches=524288 | sudo tee -a /etc/sysctl.conf

# 重新啟動開發伺服器
npm run dev
```

### 資料庫問題

#### 1. 資料庫遷移失敗

**問題**: Prisma 遷移執行失敗

**錯誤訊息**:
```
Error: Migration failed
```

**解決方案**:
```bash
# 檢查資料庫狀態
npx prisma migrate status

# 重置資料庫
npx prisma migrate reset

# 手動執行遷移
npx prisma migrate dev --name init

# 如果仍有問題，檢查 schema.prisma
npx prisma validate
```

#### 2. 資料庫查詢錯誤

**問題**: API 查詢資料庫時出錯

**解決方案**:
```bash
# 使用 Prisma Studio 檢查資料
npx prisma studio

# 檢查資料庫連線
npx prisma db pull

# 重新生成 Client
npx prisma generate
```

### 圖片上傳問題

#### 1. 圖片上傳失敗

**問題**: 上傳圖片時出現錯誤

**可能原因**:
- 檔案大小超限
- 檔案格式不支援
- 權限問題

**解決方案**:
```bash
# 檢查上傳目錄權限
ls -la public/uploads/

# 建立上傳目錄
mkdir -p public/uploads

# 檢查檔案大小限制
# 在 app/api/upload/route.ts 中調整限制
```

#### 2. 圖片無法顯示

**問題**: 上傳的圖片無法在編輯器中顯示

**解決方案**:
```bash
# 檢查檔案路徑
ls public/uploads/

# 檢查 Next.js 靜態檔案服務
# 確保檔案在 public 目錄下

# 檢查圖片 URL 格式
# 應該是 /uploads/filename.jpg
```

### PDF 匯出問題

#### 1. PDF 匯出失敗

**問題**: 點擊匯出 PDF 沒有反應或出錯

**錯誤訊息**:
```
Error: Failed to launch the browser process
```

**解決方案**:
```bash
# 安裝 Puppeteer 依賴
npm install puppeteer

# 如果仍有問題，安裝系統依賴
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install -y chromium-browser

# macOS
brew install chromium

# Windows - 確保 Chrome 已安裝
```

#### 2. PDF 內容不正確

**問題**: 匯出的 PDF 內容格式錯誤

**解決方案**:
```bash
# 檢查 PDF 生成 URL
# 確保 /view/{id}?print=1 可以正常訪問

# 檢查 CSS 樣式
# 確保 print 樣式正確設定

# 調整 PDF 設定
# 在 lib/pdf.ts 中調整格式參數
```

### 編輯器問題

#### 1. Tiptap 編輯器無法載入

**問題**: 編輯器區域顯示空白

**解決方案**:
```bash
# 檢查 Tiptap 依賴
npm list @tiptap/react @tiptap/starter-kit

# 重新安裝編輯器依賴
npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-image

# 檢查瀏覽器控制台錯誤
# 開啟開發者工具查看錯誤訊息
```

#### 2. 編輯器內容無法儲存

**問題**: 編輯的內容沒有被儲存

**解決方案**:
```bash
# 檢查 API 連線
# 開啟網路標籤查看 API 請求

# 檢查資料庫連線
npx prisma studio

# 檢查狀態管理
# 確保 Zustand store 正常運作
```

### 效能問題

#### 1. 頁面載入緩慢

**問題**: 應用程式載入速度慢

**解決方案**:
```bash
# 檢查依賴大小
npm run build

# 分析打包大小
npx @next/bundle-analyzer

# 優化圖片
# 使用 WebP 格式
# 壓縮圖片大小
```

#### 2. 記憶體使用過高

**問題**: 應用程式占用過多記憶體

**解決方案**:
```bash
# 檢查記憶體使用
# 使用任務管理器或 htop

# 優化圖片處理
# 限制圖片大小
# 使用圖片壓縮

# 檢查記憶體洩漏
# 使用 Chrome DevTools Memory 標籤
```

## 除錯技巧

### 1. 瀏覽器除錯

```javascript
// 開啟開發者工具
F12 或 Ctrl+Shift+I

// 檢查控制台錯誤
Console 標籤

// 檢查網路請求
Network 標籤

// 檢查應用程式狀態
Application 標籤 > Local Storage
```

### 2. 伺服器除錯

```bash
# 檢查伺服器日誌
npm run dev

# 檢查資料庫狀態
npx prisma studio

# 檢查檔案系統
ls -la public/uploads/

# 檢查環境變數
echo $DATABASE_URL
```

### 3. 程式碼除錯

```typescript
// 使用 console.log 除錯
console.log('Debug info:', data);

// 使用斷點除錯
debugger;

// 檢查型別錯誤
npx tsc --noEmit

// 檢查 ESLint 錯誤
npm run lint
```

## 效能優化

### 1. 建置優化

```bash
# 分析打包大小
npm run build
npx @next/bundle-analyzer

# 優化圖片
# 使用 Next.js Image 組件
# 啟用圖片優化

# 程式碼分割
# 使用動態 import
const Component = dynamic(() => import('./Component'));
```

### 2. 執行時優化

```typescript
// 使用 React.memo 優化組件
const MyComponent = React.memo(({ data }) => {
  return <div>{data}</div>;
});

// 使用 useMemo 優化計算
const expensiveValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);

// 使用 useCallback 優化函式
const handleClick = useCallback(() => {
  doSomething();
}, []);
```

## 監控和日誌

### 1. 錯誤監控

```typescript
// 使用 try-catch 處理錯誤
try {
  const result = await apiCall();
} catch (error) {
  console.error('API Error:', error);
  // 處理錯誤
}

// 全域錯誤處理
window.addEventListener('error', (event) => {
  console.error('Global Error:', event.error);
});
```

### 2. 效能監控

```typescript
// 測量 API 回應時間
const start = performance.now();
await apiCall();
const end = performance.now();
console.log(`API call took ${end - start} milliseconds`);

// 監控記憶體使用
if (performance.memory) {
  console.log('Memory usage:', performance.memory);
}
```

## 取得幫助

### 1. 檢查現有問題

- 查看 [GitHub Issues](https://github.com/your-username/gamma-clone/issues)
- 搜尋相關問題和解決方案

### 2. 建立新問題

- 使用問題範本
- 提供詳細的錯誤訊息
- 包含重現步驟
- 附上相關截圖或日誌

### 3. 社群支援

- 參與 [GitHub Discussions](https://github.com/your-username/gamma-clone/discussions)
- 查看專案文檔
- 參考範例程式碼

---

如果本指南沒有解決您的問題，請建立 GitHub Issue 並提供詳細的錯誤資訊，我們會盡快協助您解決。
