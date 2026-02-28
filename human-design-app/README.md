# 人類圖解讀 · 自我對話卡組

## 本地開發

```bash
npm install
npm run dev
```

打開 http://localhost:5173

## 部署到 Vercel（免費）

### 第一次部署

1. 去 [github.com](https://github.com) 登入（沒帳號先註冊）
2. 點右上角「+」→「New repository」
3. 名稱填 `human-design-app`，點「Create repository」
4. 把這個資料夾上傳：點「uploading an existing file」，拖入所有檔案
5. 去 [vercel.com](https://vercel.com)，用 GitHub 帳號登入
6. 點「Add New Project」→ 選你剛建的 repo
7. Framework 會自動偵測為 Vite，直接點「Deploy」
8. 等 1 分鐘，完成！會拿到一個 `xxx.vercel.app` 網址

### 之後更新網站

每次修改 `src/App.jsx` 後，把檔案重新上傳到 GitHub，
Vercel 會自動重新部署，不需要額外操作。

## 檔案結構

```
human-design-app/
├── index.html          # 網頁進入點
├── package.json        # 專案設定
├── vite.config.js      # Vite 設定
└── src/
    ├── main.jsx        # React 進入點
    └── App.jsx         # 主要程式碼（在這裡修改內容）
```
