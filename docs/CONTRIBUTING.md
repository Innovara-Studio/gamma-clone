# 貢獻指南

感謝您對 Gamma Clone 專案的關注！本指南將幫助您了解如何參與專案開發和貢獻。

## 開始之前

### 開發環境設定

1. **Fork 專案**
   - 在 GitHub 上 Fork 本專案
   - 克隆您的 Fork 到本地

2. **設定開發環境**
   ```bash
   git clone https://github.com/your-username/gamma-clone.git
   cd gamma-clone
   npm install
   cp .env.example .env
   npx prisma migrate dev --name init
   npm run dev
   ```

3. **設定上游倉庫**
   ```bash
   git remote add upstream https://github.com/original-owner/gamma-clone.git
   ```

### 開發工具

- **程式碼編輯器**: VS Code (推薦)
- **Git**: 版本控制
- **Node.js**: 18+ 版本
- **資料庫**: SQLite (開發) / PostgreSQL (生產)

## 貢獻流程

### 1. 建立 Issue

在開始開發前，請先建立 Issue 來討論：
- 新功能需求
- Bug 回報
- 改進建議
- 文件更新

### 2. 建立分支

```bash
# 確保主分支是最新的
git checkout main
git pull upstream main

# 建立功能分支
git checkout -b feature/your-feature-name
# 或
git checkout -b fix/issue-number-description
```

### 3. 開發規範

#### 程式碼風格

- 使用 TypeScript 進行型別安全開發
- 遵循 ESLint 規則
- 使用 Prettier 格式化程式碼
- 組件使用 PascalCase 命名
- 函式和變數使用 camelCase 命名

#### 提交訊息規範

使用 Conventional Commits 格式：

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

**類型 (type):**
- `feat`: 新功能
- `fix`: Bug 修復
- `docs`: 文件更新
- `style`: 程式碼格式調整
- `refactor`: 程式碼重構
- `test`: 測試相關
- `chore`: 建置過程或輔助工具的變動

**範例:**
```bash
git commit -m "feat(editor): add image upload functionality"
git commit -m "fix(api): resolve PDF export timeout issue"
git commit -m "docs(readme): update installation instructions"
```

#### 程式碼審查清單

- [ ] 程式碼符合專案風格指南
- [ ] 新增的功能有適當的錯誤處理
- [ ] 更新了相關文件
- [ ] 通過所有測試
- [ ] 沒有 console.log 或除錯程式碼
- [ ] 型別定義完整且正確

### 4. 測試

#### 手動測試

```bash
# 啟動開發伺服器
npm run dev

# 測試主要功能
# 1. 建立簡報
# 2. 編輯內容
# 3. 上傳圖片
# 4. 儲存變更
# 5. 發佈分享
# 6. 匯出 PDF
```

#### 自動化測試

```bash
# 執行 linting
npm run lint

# 型別檢查
npx tsc --noEmit

# 建置測試
npm run build
```

### 5. 提交 Pull Request

1. **推送分支**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **建立 Pull Request**
   - 前往 GitHub 建立 PR
   - 填寫詳細的描述
   - 連結相關的 Issue
   - 請求適當的審查者

3. **PR 描述範本**
   ```markdown
   ## 變更描述
   簡要描述此 PR 的變更內容

   ## 相關 Issue
  關聯 #123

   ## 變更類型
   - [ ] Bug 修復
   - [ ] 新功能
   - [ ] 文件更新
   - [ ] 程式碼重構
   - [ ] 其他

   ## 測試
   - [ ] 手動測試通過
   - [ ] 自動化測試通過
   - [ ] 建置成功

   ## 截圖 (如適用)
   <!-- 上傳相關截圖 -->

   ## 檢查清單
   - [ ] 程式碼符合專案風格
   - [ ] 自我審查完成
   - [ ] 文件已更新
   - [ ] 沒有破壞性變更
   ```

## 開發指南

### 專案結構

```
gamma-clone/
├── app/                    # Next.js App Router
├── components/             # React 組件
├── lib/                   # 工具函式
├── store/                 # 狀態管理
├── types/                 # TypeScript 型別
├── prisma/                # 資料庫相關
├── docs/                  # 專案文件
└── public/                # 靜態資源
```

### 組件開發

#### 組件結構

```typescript
// components/MyComponent.tsx
'use client'; // 如果是客戶端組件

import { useState, useEffect } from 'react';
import { MyComponentProps } from '@/types';

export default function MyComponent({ 
  prop1, 
  prop2 
}: MyComponentProps) {
  // 狀態管理
  const [state, setState] = useState();
  
  // 副作用
  useEffect(() => {
    // 副作用邏輯
  }, []);
  
  // 事件處理
  const handleEvent = () => {
    // 事件處理邏輯
  };
  
  // 渲染
  return (
    <div className="my-component">
      {/* JSX 內容 */}
    </div>
  );
}
```

#### 組件命名規範

- 組件檔案使用 PascalCase: `MyComponent.tsx`
- 組件目錄使用 kebab-case: `my-component/`
- 組件名稱與檔案名稱一致

### API 開發

#### API 路由結構

```typescript
// app/api/example/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    // 處理 GET 請求
    const data = await prisma.example.findMany();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // 處理 POST 請求
    const result = await prisma.example.create({ data: body });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Bad Request' },
      { status: 400 }
    );
  }
}
```

### 資料庫開發

#### 資料庫遷移

```bash
# 建立新的遷移
npx prisma migrate dev --name add-new-field

# 重置資料庫
npx prisma migrate reset

# 生成 Prisma Client
npx prisma generate
```

#### Schema 更新

```prisma
// prisma/schema.prisma
model Example {
  id        String   @id @default(uuid())
  name      String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## 文件貢獻

### 文件類型

1. **API 文檔** - 更新 `docs/API.md`
2. **架構文檔** - 更新 `docs/ARCHITECTURE.md`
3. **部署文檔** - 更新 `docs/DEPLOYMENT.md`
4. **README** - 更新專案說明

### 文件撰寫規範

- 使用 Markdown 格式
- 包含程式碼範例
- 提供清晰的步驟說明
- 使用適當的標題層級
- 包含相關連結

## 問題回報

### Bug 回報

使用以下範本回報 Bug：

```markdown
## Bug 描述
簡潔明瞭地描述 Bug

## 重現步驟
1. 前往 '...'
2. 點擊 '...'
3. 滾動到 '...'
4. 看到錯誤

## 預期行為
描述您預期的行為

## 實際行為
描述實際發生的行為

## 截圖
如果適用，請添加截圖

## 環境資訊
- OS: [e.g. Windows 10]
- 瀏覽器: [e.g. Chrome 91]
- 版本: [e.g. 1.0.0]

## 額外資訊
添加任何其他相關資訊
```

### 功能請求

```markdown
## 功能描述
簡潔明瞭地描述您想要的功能

## 使用場景
描述此功能的使用場景

## 替代方案
描述您考慮過的其他替代方案

## 額外資訊
添加任何其他相關資訊
```

## 社群準則

### 行為準則

- 友善和包容
- 尊重不同意見
- 專注於對社群最有利的事情
- 接納其他社群成員
- 展現同理心

### 溝通管道

- **GitHub Issues**: 問題討論和功能請求
- **GitHub Discussions**: 一般討論和問答
- **Pull Requests**: 程式碼審查和討論

## 認可貢獻者

所有貢獻者都會在以下地方被認可：
- README.md 的貢獻者列表
- 專案的 CONTRIBUTORS.md 檔案
- GitHub 的貢獻者頁面

## 授權

透過貢獻程式碼，您同意您的貢獻將在 MIT 授權條款下授權。

## 聯絡方式

如有任何問題，請透過以下方式聯絡：
- 建立 GitHub Issue
- 發送 Pull Request
- 參與 GitHub Discussions

感謝您的貢獻！🎉
