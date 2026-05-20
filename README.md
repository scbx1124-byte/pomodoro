# Pomodoro

**中文** / [English](#english) / [日本語](#japanese)

一款精致、专注的番茄钟桌面应用。计时、任务管理、统计一应俱全，配色灵感来自多邻国。

A beautiful, focused Pomodoro timer desktop app with task tracking and stats — wrapped in a Duolingo-inspired design.

タスク管理と統計を備えた、美しく集中力の高いポモドーロタイマーのデスクトップアプリ。Duolingoにインスパイアされたデザイン。

---

## 中文

### 功能特性

#### 直观的计时器

应用中央是一个大型 SVG 环形倒计时。颜色随阶段而变化 — 专注为绿色，短休息为橙色，长休息为蓝色。环形动画平滑流畅，进度一目了然。

- 一键开启专注会话
- 随时暂停、继续或停止
- 自动切换 专注 → 休息 → 专注 循环
- 可自定义专注、短休息、长休息时长
- 会话序号显示，清楚知道当前是第几个番茄

#### 任务列表 + 番茄数估算

开始前先规划任务。每个任务设定预估番茄数，计时器按预估倒计时，目标清晰。

- 添加任务标题和预估番茄数
- 勾选完成任务
- 番茄计数器追踪每个任务已消耗的会话数
- 可删除不再需要的任务
- 待完成和已完成分区展示

#### 有意义的统计

了解你的时间花在哪里。按天、周、月分组展示已完成的会话，配有清晰的柱状图。

- 总专注会话数
- 总专注时长（分钟）
- 每日分解 + 比例进度条
- 快速切换 日 / 周 / 月 视图

#### 系统托盘集成

应用常驻系统托盘而非任务栏。托盘图标随当前阶段变化 — 空闲、专注中、休息中。右键菜单快速操作：暂停、跳过、退出。

#### 桌面通知

会话结束时弹出原生系统通知，即使应用最小化也能及时提醒你休息或开工。

#### 多语言支持

一键在中文、English、日本語之间切换。计时器页面设有地球图标快捷按钮，循环切换。语言偏好自动保存。

#### Duolingo 风格设计

轻快明亮的界面，圆角卡片、柔和阴影、粗体 3D 按钮。主色调 `#58CC02` 绿色充满活力又不刺眼。每次按键都有"按下去"的实在手感。

### 技术栈

| 层级 | 技术 |
|------|------|
| 桌面框架 | Electron 34 |
| UI | React 19 + TypeScript 5 |
| 构建 | Vite 6 (通过 Electron Forge) |
| 状态管理 | React hooks + IPC 通信 |
| 国际化 | react-i18next / i18next |
| 校验 | Zod (所有 IPC 输入) |
| 测试 | Vitest + Testing Library |
| 打包 | electron-forge (Squirrel + Zip + deb + rpm) |

### 下载安装

从 [Releases](https://github.com/scbx1124-byte/pomodoro/releases) 页面获取最新版本。

- **Windows:** 下载 `Pomodoro-win32-x64-1.0.0.zip`，解压后运行 `Pomodoro.exe`

### 开发指南

#### 环境要求

- Node.js 18+
- npm

#### 开始

```bash
git clone https://github.com/scbx1124-byte/pomodoro.git
cd pomodoro
npm install
```

#### 开发模式运行

```bash
npm start
```

#### 运行测试

```bash
npm test
```

#### 打包发布

```bash
npm run make
```

输出在 `out/make/` 目录。

### 项目结构

```
src/
├── main/            # Electron 主进程
│   ├── index.ts     # 应用入口、窗口创建
│   ├── ipc.ts       # IPC 处理（Zod 校验）
│   ├── store.ts     # JSON 持久化层
│   ├── timer.ts     # 计时器状态机
│   ├── tray.ts      # 系统托盘集成
│   ├── notifier.ts  # 桌面通知
│   └── __tests__/   # 主进程测试
├── preload/
│   └── preload.ts   # contextBridge API
└── renderer/        # React 前端
    ├── App.tsx      # 根组件（标签导航）
    ├── components/
    │   ├── Timer/       # SVG 环形计时器 + 控制按钮
    │   ├── TaskList/    # 任务管理
    │   ├── Stats/       # 会话统计
    │   ├── Settings/    # 偏好设置面板
    │   └── LangToggle/  # 语言循环切换按钮
    ├── hooks/       # useTimer, useTasks
    ├── i18n/        # 翻译文件 (en/zh/ja)
    └── styles/      # 全局 CSS 变量
```

### 开源协议

MIT

---

## English

### Features

#### Intuitive Timer

A large SVG countdown ring sits at the center of the app. Colors shift by phase — green for focus, orange for short breaks, blue for long breaks. The ring animates smoothly as time ticks down.

- One-click start for focus sessions
- Pause, resume, or stop at any time
- Auto-transitions between focus → break → focus cycles
- Configurable duration for focus, short break, and long break
- Session counter so you always know which pomodoro you're on

#### Task List with Pomodoro Estimates

Plan your work before you start. Each task gets an estimated number of pomodoros — the timer counts down against your estimate.

- Add tasks with a title and pomodoro estimate
- Check off completed tasks
- Pomodoro counter tracks how many sessions each task consumed
- Delete tasks you no longer need
- Active/sectioned layout keeps pending and done tasks separated

#### Statistics That Matter

Understand how you spend your time. Stats are grouped by day, week, or month with clean bar charts.

- Total focus sessions completed
- Total focus time in minutes
- Daily breakdown with proportional bars
- Quick range toggle between day / week / month views

#### System Tray Integration

The app lives in your system tray, not your taskbar. Tray icon reflects your current phase — idle, focusing, or on break. Right-click for quick actions: pause, skip, or quit.

#### Desktop Notifications

Native OS notifications fire when a session ends, so you know it's time to take a break or get back to work even when the app is minimized.

#### Multi-Language Support

Switch between English, Chinese (中文), and Japanese (日本語) with one click. A globe-icon toggle sits right on the timer page for quick cycling. Language preference persists across restarts.

#### Duolingo-Inspired Design

A light, cheerful interface with rounded cards, soft shadows, and bold 3D buttons. The green `#58CC02` primary color keeps things energetic without being harsh. Every button press has a satisfying "push-down" effect.

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Desktop shell | Electron 34 |
| UI | React 19 + TypeScript 5 |
| Build | Vite 6 (via Electron Forge) |
| State | React hooks + IPC to main process |
| i18n | react-i18next / i18next |
| Validation | Zod (all IPC inputs) |
| Testing | Vitest + Testing Library |
| Packaging | electron-forge (Squirrel + Zip + deb + rpm) |

### Download

Grab the latest installer from the [Releases](https://github.com/scbx1124-byte/pomodoro/releases) page.

- **Windows:** `Pomodoro-win32-x64-1.0.0.zip` — unzip and run `Pomodoro.exe`

### Development

#### Prerequisites

- Node.js 18+
- npm

#### Setup

```bash
git clone https://github.com/scbx1124-byte/pomodoro.git
cd pomodoro
npm install
```

#### Run in dev mode

```bash
npm start
```

#### Run tests

```bash
npm test
```

#### Package for distribution

```bash
npm run make
```

Outputs go to `out/make/`.

### Project Structure

```
src/
├── main/           # Electron main process
│   ├── index.ts    # App entry, window creation
│   ├── ipc.ts      # IPC handlers (Zod-validated)
│   ├── store.ts    # JSON persistence layer
│   ├── timer.ts    # Timer state machine
│   ├── tray.ts     # System tray integration
│   ├── notifier.ts # Desktop notifications
│   └── __tests__/  # Main process tests
├── preload/
│   └── preload.ts  # contextBridge API
└── renderer/       # React frontend
    ├── App.tsx     # Root component with tab nav
    ├── components/
    │   ├── Timer/      # SVG ring timer + controls
    │   ├── TaskList/   # Task management
    │   ├── Stats/      # Session statistics
    │   ├── Settings/   # Preferences panel
    │   └── LangToggle/ # Language cycle button
    ├── hooks/      # useTimer, useTasks
    ├── i18n/       # Translation files (en/zh/ja)
    └── styles/     # Global CSS variables
```

### License

MIT

---

## 日本語

### 機能

#### 直感的なタイマー

アプリの中央には大きなSVGカウントダウンリングがあります。フェーズに応じて色が変わります — 集中は緑、短い休憩はオレンジ、長い休憩は青。時間の経過とともにリングが滑らかにアニメーションし、進捗が一目でわかります。

- ワンクリックで集中セッションを開始
- いつでも一時停止、再開、停止が可能
- 集中 → 休憩 → 集中 のサイクルを自動切り替え
- 集中、短い休憩、長い休憩の時間をカスタマイズ可能
- セッション番号を表示し、現在のポモドーロがわかる

#### ポモドーロ見積もり付きタスクリスト

作業を始める前に計画を。各タスクにポモドーロ数を設定し、タイマーがそれに応じてカウントダウンします。

- タイトルと見積もりポモドーロ数でタスクを追加
- 完了したタスクにチェック
- 各タスクの消費ポモドーロ数を追跡
- 不要なタスクを削除
- 未完了と完了済みをセクション分けして表示

#### 意味のある統計

時間の使い方を把握。日別、週別、月別でグループ化された完了セッションをクリーンなバーチャートで表示。

- 合計集中セッション数
- 合計集中時間（分）
- 比例バー付きの日別内訳
- 日 / 週 / 月 ビューのクイック切り替え

#### システムトレイ統合

アプリはタスクバーではなくシステムトレイに常駐。トレイアイコンが現在のフェーズ（アイドル、集中中、休憩中）を反映。右クリックメニューで一時停止、スキップ、終了のクイック操作。

#### デスクトップ通知

セッション終了時にOSのネイティブ通知が届くので、アプリを最小化していても休憩や作業再開のタイミングを逃しません。

#### 多言語サポート

ワンクリックで English、中文、日本語 を切り替え。タイマー画面に地球アイコンのトグルがあり、素早く循環切り替え。言語設定は自動保存されます。

#### Duolingoにインスパイアされたデザイン

明るく軽快なインターフェース、丸みを帯びたカード、ソフトなシャドウ、太字の3Dボタン。メインカラー `#58CC02` のグリーンはエネルギッシュでありながら目に優しい。すべてのボタン操作に心地よい「押し込み」効果。

### 技術スタック

| 層 | 技術 |
|----|------|
| デスクトップ | Electron 34 |
| UI | React 19 + TypeScript 5 |
| ビルド | Vite 6 (Electron Forge経由) |
| 状態管理 | React hooks + IPC通信 |
| 国際化 | react-i18next / i18next |
| バリデーション | Zod (全IPC入力) |
| テスト | Vitest + Testing Library |
| パッケージング | electron-forge (Squirrel + Zip + deb + rpm) |

### ダウンロード

最新のインストーラーは [Releases](https://github.com/scbx1124-byte/pomodoro/releases) ページから入手できます。

- **Windows:** `Pomodoro-win32-x64-1.0.0.zip` — 解凍して `Pomodoro.exe` を実行

### 開発

#### 前提条件

- Node.js 18+
- npm

#### セットアップ

```bash
git clone https://github.com/scbx1124-byte/pomodoro.git
cd pomodoro
npm install
```

#### 開発モードで実行

```bash
npm start
```

#### テスト実行

```bash
npm test
```

#### 配布用パッケージ作成

```bash
npm run make
```

出力は `out/make/` に生成されます。

### プロジェクト構成

```
src/
├── main/            # Electron メインプロセス
│   ├── index.ts     # アプリエントリ、ウィンドウ作成
│   ├── ipc.ts       # IPC ハンドラ (Zodバリデーション)
│   ├── store.ts     # JSON 永続化層
│   ├── timer.ts     # タイマー状態機械
│   ├── tray.ts      # システムトレイ統合
│   ├── notifier.ts  # デスクトップ通知
│   └── __tests__/   # メインプロセステスト
├── preload/
│   └── preload.ts   # contextBridge API
└── renderer/        # React フロントエンド
    ├── App.tsx      # ルートコンポーネント（タブナビゲーション）
    ├── components/
    │   ├── Timer/       # SVGリングタイマー + コントロール
    │   ├── TaskList/    # タスク管理
    │   ├── Stats/       # セッション統計
    │   ├── Settings/    # 環境設定パネル
    │   └── LangToggle/  # 言語切替ボタン
    ├── hooks/       # useTimer, useTasks
    ├── i18n/        # 翻訳ファイル (en/zh/ja)
    └── styles/      # グローバルCSS変数
```

### ライセンス

MIT
