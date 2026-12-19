# 裂空戰線 RIFTLINE — 多人版部署說明

這是《裂空戰線》的真多人版本：遊戲本體＋多人伺服器包在一起。
部署到免費主機後，你會拿到一個公開網址，朋友不用安裝任何 AI、
不用下載檔案，打開網址就能跟你開房對打（1v1／2v2／3v3 五場三勝、
7 人大亂鬥，8 張地圖、26 件裝備、每張地圖專屬音樂都在裡面）。

整個流程大約 10 分鐘，只需要辦兩個免費帳號：GitHub 和 Railway。
帳號密碼自己保管，不要傳給任何人（包括我）。

---

## 第一步：解壓縮

把 `riftline-deploy-package.zip` 解壓縮，裡面有一個 `riftline` 資料夾。
之後要上傳的是**這個資料夾裡面的所有檔案**（`server.js`、`package.json`、
`public` 資料夾等），不要多包一層。

## 第二步：把檔案放到 GitHub

1. 到 https://github.com 註冊帳號（已有就直接登入）。
2. 右上角「+」→「New repository」，名稱隨意，例如 `riftline`，
   選 **Public**，按「Create repository」。
3. 在新倉庫頁面點「uploading an existing file」連結。
4. 把 `riftline` 資料夾裡的**所有檔案和資料夾**拖進上傳區
   （`server.js`、`package.json`、`Procfile`、`render.yaml`、
   `.gitignore`、`README.md`、`public` 整個資料夾）。
5. 按「Commit changes」完成上傳。

> 小提醒：`public` 裡面有一個約 1 MB 的遊戲檔案，GitHub 網頁上傳沒問題，
> 等它跑完再按 Commit。

## 第三步：部署到 Railway（推薦）

1. 到 https://railway.app ，用 GitHub 帳號登入授權。
2. 「New Project」→「Deploy from GitHub repo」→ 選剛才的 `riftline` 倉庫。
3. Railway 會自動偵測這是 Node.js 專案並開始部署，不用改任何設定，
   等它顯示部署成功（通常 1–2 分鐘）。
4. 點進這個服務 →「Settings」→「Networking」→「Generate Domain」，
   就會產生一個公開網址，長得像 `https://riftline-xxxx.up.railway.app`。
5. 打開那個網址，看到《裂空戰線》主選單就是成功了。

費用：Railway 免費方案有每月用量額度，這種小遊戲一般夠用；
實際額度與規則以 Railway 官網當下公告為準。沒人玩時服務可能休眠，
下次第一個人打開要等它醒來（約幾十秒），屬正常現象。

## 備選：部署到 Render

不想用 Railway 也可以用 Render（https://render.com）：

1. 用 GitHub 登入 →「New」→「Web Service」→ 選 `riftline` 倉庫。
2. 設定：Build Command 填 `npm install`，Start Command 填 `node server.js`，
   Instance Type 選 **Free**。
3. 按「Create Web Service」，等部署完成就會給你一個
   `https://riftline-xxxx.onrender.com` 網址。

Render 免費版約 15 分鐘沒人連就會休眠，下次打開約等 1 分鐘喚醒。

## 第四步：跟朋友一起玩

1. 把你的公開網址傳給朋友（LINE、Discord 都可以）。
2. 你先打開網址，在主選單選好地圖與模式 → 建立線上房間，
   會拿到一組 **6 碼房間代碼**。
3. 把代碼告訴朋友；朋友打開同一個網址，輸入代碼加入。
4. 人到齊後房主按開始。真人不夠時 AI 會自動補滿，
   所以 2 個人也能打 3v3 或 7 人大亂鬥。
5. 想像 App 一樣方便：手機瀏覽器選「加入主畫面」，
   之後點圖示就能直接開玩。

注意：所有人必須連**同一個網址**（你的那個），房間代碼才找得到。
房主的手機／電腦要保持開著打完整場，因為 AI 的動作由房主同步；
房主中途離開會自動換下一位真人當房主。

## 之後想修改遊戲

1. 回來 Muse 跟我說要改什麼（新武器、新地圖、改數值都可以）。
2. 我給你新版部署包後，把新檔案覆蓋上傳到 GitHub 同一個倉庫
   （上傳同名檔案會自動覆蓋，再按 Commit）。
3. Railway／Render 偵測到 GitHub 更新會自動重新部署，
   等 1–2 分鐘，朋友重新打開網址就是新版，網址不變。

## 先在自己電腦試跑（可選）

裝好 Node.js 18 以上後，在 `riftline` 資料夾執行：

```
node server.js
```

然後打開 http://localhost:3000 。不需要執行 `npm install`，
這個伺服器沒有任何外部套件依賴。

## 要知道的限制

- **房間存在記憶體裡**：伺服器重啟、重新部署或免費主機休眠喚醒後，
  舊房間會消失，重新開房就好，不影響遊玩。
- **累積戰績是全站共用一筆**（選單上看到的場次／勝場），
  而且重啟後歸零；它只是個小紀錄，不影響對戰。
- 免費主機休眠時第一個人打開會比較慢，看到空白或載入中先等一下，
  不要一直重新整理。
- 這個網址是公開的，任何拿到連結的人都能進來開房；
  不想被陌生人加入就不要把連結公開貼出去。

## 檔案說明

| 檔案 | 用途 |
| --- | --- |
| `server.js` | 多人伺服器（房間、同步、勝負結算）＋提供遊戲網頁 |
| `public/` | 遊戲本體（前端程式、圖示） |
| `package.json` | 告訴主機用 `node server.js` 啟動 |
| `Procfile` | 部分主機的啟動指令 |
| `render.yaml` | Render 的部署設定 |
| `README.md` | 本說明 |
