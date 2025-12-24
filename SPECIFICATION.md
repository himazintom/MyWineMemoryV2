# MyWineMemory 仕様書

**最終更新**: 2025年12月24日
**バージョン**: 1.0
**ステータス**: 本番環境運用中

---

## 📋 目次

1. [プロジェクト概要](#プロジェクト概要)
2. [基本理念と設計原則](#基本理念と設計原則)
3. [技術スタック](#技術スタック)
4. [システムアーキテクチャ](#システムアーキテクチャ)
5. [ページ仕様](#ページ仕様)
6. [ワイン記録ワークフロー](#ワイン記録ワークフロー)
7. [データベース仕様](#データベース仕様)
8. [ゲーミフィケーション仕様](#ゲーミフィケーション仕様)
9. [サービス・API仕様](#サービスapi仕様)
10. [コンポーネント仕様](#コンポーネント仕様)
11. [ユーザーフロー](#ユーザーフロー)

---

## プロジェクト概要

### 基本情報

| 項目 | 内容 |
|------|------|
| **プロジェクト名** | MyWineMemory |
| **説明** | ワイン愛好家向けの個人学習用PWA（Progressive Web App） |
| **目的** | ユーザーが自身のワイン知識を深め、テイスティング経験を記録し、クイズで知識を強化 |
| **ターゲットユーザー** | ワイン初心者～中級者で学習意欲のある個人 |
| **ライブURL** | https://wine.himazi.com |
| **デプロイ環境** | Firebase Hosting |

### プロジェクトの性格

**このアプリは何か:**
- ✅ 個人向けワイン学習コンパニオン
- ✅ 個人的な進捗トラッカー
- ✅ プライベートなテイスティングノートリポジトリ
- ✅ クイズを通じた自己改善ツール
- ✅ 選択的な個人ワイン経歴の公開ショーケース

**このアプリではないもの:**
- ❌ ソーシャルワイン評価プラットフォーム
- ❌ コミュニティワイン推奨システム
- ❌ グローバルワイン統計アグリゲーター
- ❌ ワイン市場・価格比較ツール
- ❌ プロソムリエ認証プラットフォーム

---

## 基本理念と設計原則

### 1. 個人学習優先 (Personal Learning First)

このアプリは個人のワイン学習を支援することに徹します。

**実装例:**
- ユーザーの統計はそのユーザーのみのデータに基づく
- グローバルランキングやコミュニティレーティングは存在しない
- 各ユーザーは独自のワインデータベースを持つ

### 2. 教育重視 (Educational Focus)

ワイン知識の習得と学習習慣の維持が中心です。

**実装例:**
- ワイン記録は学習目的で行われる
- クイズシステムで知識を強化する
- 通知機能で学習習慣を維持する
- 進捗追跡で自己改善を支援する

### 3. 選択的共有 (Selective Sharing)

ユーザーはプライバシーを保ちながら、必要に応じて共有できます。

**実装例:**
- デフォルトはプライベート
- ユーザーが選択した場合のみ公開
- 公開時は価格や購入地を隠す
- 公開プロフィールは個人の歩みを示す

### 4. データ独立性 (Data Independence)

各ユーザーは完全に独立したデータを持ちます。

**実装例:**
- 各ユーザーは独自のワインマスターテーブルを持つ
- グローバルなワイン統一IDは不要
- ユーザーは自分の理解に基づいてワインを定義

---

## 技術スタック

### フロントエンド

| 技術 | バージョン | 用途 |
|------|-----------|------|
| **React** | 18 | UIフレームワーク |
| **TypeScript** | 最新 | 型安全性 |
| **Vite** | 最新 | ビルドツール |
| **React Router** | 7.7.1 | ルーティング |
| **Framer Motion** | 12.23.22 | アニメーション |
| **Chart.js** | 4.5.0 | グラフ表示 |
| **Firebase SDK** | 12.0.0 | バックエンド統合 |

### バックエンド・インフラ

| 技術 | 用途 |
|------|------|
| **Firebase** | バックエンド全般 |
| **Firestore** | NoSQLデータベース |
| **Firebase Authentication** | ユーザー認証 |
| **Firebase Storage** | 画像ファイル保存 |
| **Firebase Hosting** | Webアプリケーションホスティング |
| **Google OAuth** | ソーシャルログイン |

### 外部サービス・API

| サービス | 用途 |
|---------|------|
| **OpenRouter/Groq** | LLMベースのクイズ評価 |
| **Sentry** | エラートラッキング・モニタリング |
| **Google Analytics** | イベント追跡・分析 |

### 開発ツール

| ツール | 用途 |
|--------|------|
| **ESLint** | コード品質チェック |
| **Jest** | ユニットテスト |
| **React Testing Library** | UIコンポーネントテスト |
| **GitHub Actions** | CI/CDパイプライン |

---

## システムアーキテクチャ

### アーキテクチャダイアグラム

```
┌─────────────────────────────────────────────┐
│           ユーザーインターフェース            │
│  (React Components + Framer Motion)         │
└──────────────┬──────────────────────────────┘
               │
┌──────────────┴──────────────────────────────┐
│         状態管理レイヤー                     │
│  • React Context (Auth, Theme, Error)       │
│  • Custom Hooks (useAuth, useTheme等)      │
└──────────────┬──────────────────────────────┘
               │
┌──────────────┴──────────────────────────────┐
│          サービスレイヤー                    │
│  • UserService       (ユーザー管理)          │
│  • WineMasterService (ワインDB)            │
│  • TastingRecord     (テイスティング記録)    │
│  • GameService       (ゲーミフィケーション)  │
│  • QuizService       (クイズ機能)           │
│  • NotifyService     (通知)                 │
│  • PwaService        (PWA機能)             │
└──────────────┬──────────────────────────────┘
               │
┌──────────────┴──────────────────────────────┐
│        Firebase バックエンド                │
│  ┌─────────────────────────────────────┐  │
│  │ Firestore (NoSQL Database)          │  │
│  │ ├─ users/                           │  │
│  │ ├─ tasting_records/                 │  │
│  │ ├─ quiz_questions/                  │  │
│  │ └─ quiz_progress/                   │  │
│  ├─────────────────────────────────────┤  │
│  │ Authentication (Google OAuth)       │  │
│  ├─────────────────────────────────────┤  │
│  │ Storage (Image Upload)              │  │
│  ├─────────────────────────────────────┤  │
│  │ Hosting (Web Hosting)               │  │
│  └─────────────────────────────────────┘  │
│                                             │
│  + Sentry (Error Tracking)                │
│  + Google Analytics (Analytics)            │
└─────────────────────────────────────────────┘
```

### データフロー

```
UI層 (Pages/Components)
    ↓
Custom Hooks (useAuth, useTheme, useAsyncOperation)
    ↓
Services (userService, wineMasterService, etc.)
    ↓
Firebase SDK (Authentication, Firestore, Storage)
    ↓
Firebase Cloud / External APIs
```

---

## ページ仕様

### 1. ホーム (Home) - `/`

**目的**: ユーザーダッシュボード。学習進捗の一覧表示と主要なアクション

**配置される項目:**

| 要素 | 説明 |
|------|------|
| **ヒーローセクション** | アプリのメインビジュアル、タイトル、短い説明 |
| **学習ストリーク表示** | 現在のストリーク日数と最長ストリーク |
| **レベル・XP表示** | 現在のレベル、次のレベルまでのXP進捗バー |
| **最近のワイン** | 最近記録したワイン（最大5件） |
| **ドラフト一覧** | 保存中のドラフト（最大5件）と復元オプション |
| **週間進捗グラフ** | 過去7日の記録数とXP獲得量 |
| **デイリーゴール** | 本日のワイン記録・クイズ目標と進捗 |
| **クイックアクション** | ワイン記録開始ボタン、クイズ開始ボタン |

**ユーザーアクション:**
- ワイン記録開始 → `/select-wine`へ遷移
- クイズ開始 → `/quiz`へ遷移
- 最近のワインをタップ → `/wine-detail/:wineId`へ遷移
- ドラフトから復元 → `/edit-tasting-record/:draftId`へ遷移

**データソース:**
- `useHomeData` Hook
  - 最近のワイン
  - ドラフト
  - デイリーゴール
  - 週間進捗

---

### 2. ワイン選択 (Select Wine) - `/select-wine`

**目的**: ワイン記録の第1ステップ。記録するワインを選択または新規作成

**配置される項目:**

| 要素 | 説明 |
|------|------|
| **ステップインジケーター** | ステップ1/3の表示 |
| **検索バー** | ワイン名・生産者・地域で検索 |
| **ソート/フィルター** | 人気順、登録日順、名前順 |
| **人気ワイン一覧** | ユーザーが最も記録したワイン |
| **最近追加ワイン** | 最近WineMasterに追加されたワイン |
| **新規ワイン作成フォーム** | ワイン情報を入力して新規作成 |

**新規ワイン作成フォームの項目:**

| フィールド | 型 | 必須 | 説明 |
|-----------|---|------|------|
| **ワイン名** | Text | ✓ | ワインの名前 |
| **生産者** | Text | | ワイナリー・メーカー名 |
| **国** | Select | | ワイン生産国 |
| **地域** | Text | | ワイン生産地域 |
| **ビンテージ** | Number | | 生産年（例：2020） |
| **ブドウ品種** | Tag Input | | 複数選択可（例：Cabernet Sauvignon） |
| **ワインタイプ** | Select | | 赤・白・ロゼ・スパークリング・デザート・フォーティファイド |
| **アルコール度数** | Number | | ABV %（例：12.5） |

**ユーザーアクション:**
- ワイン検索 → リアルタイム検索
- ワイン選択 → `/add-tasting-record/:wineId`へ遷移
- 新規ワイン作成 → WineMasterに追加 → `/add-tasting-record/:newWineId`へ遷移
- 前画面に戻る → `/`へ遷移

**データソース:**
- `wineMasterService.getAllUserWines()` (ユーザーのワイン一覧)
- `wineMasterService.searchWines()` (ワイン検索)

---

### 3. テイスティング記録追加 (Add Tasting Record) - `/add-tasting-record/:wineId`

**目的**: ワイン記録の第2ステップ。テイスティング経験を記録

**モード切り替え:**
- **クイックモード**: 基本項目のみ
- **詳細モード**: 5つの分析セクション

#### 3.1 共通項目（全モード）

| 項目 | 型 | 必須 | 説明 |
|------|---|------|------|
| **総合評価** | Slider | ✓ | 0.0～10.0のスケール |
| **テイスティング日付** | Date | ✓ | テイスティング日 |
| **メモ** | Text Area | | 自由形式のテイスティングノート |
| **価格** | Number | | 購入時の価格（JPY） |
| **購入地** | Text | | 購入場所（ワイナリー、ショップ等） |
| **画像** | File Upload | | 複数画像対応 |
| **参考URL** | URL | | ワインに関する参照リンク |
| **プライバシー** | Toggle | | 公開/非公開（デフォルト：非公開） |

#### 3.2 クイックモード専用

**追加の配置:**
- 上記の共通項目のみ
- シンプルでクイック入力に特化

#### 3.3 詳細モード専用

**セクション1: ビジュアル分析**

| 項目 | 型 | 説明 |
|------|---|------|
| **色** | Select | 色合い（例：Ruby Red, Garnet, Pale Yellow） |
| **澄度** | Slider | 澄度レベル（0～10） |
| **粘性** | Slider | 粘性レベル（0～10）、アルコール度数を反映 |

**セクション2: アロマ分析**

| 項目 | 説明 |
|------|------|
| **第一印象** | 最初の香りの印象（Text） |
| **回転後** | スワリング後の香りの変化（Text） |
| **アロマカテゴリ** | 以下7つのカテゴリーから選択（複数選択可） |
| - **フルーティ** | 果実の香り（バナナ、リンゴ、ベリー等） |
| - **フローラル** | 花の香り（バラ、すみれ、ハイビスカス等） |
| - **スパイシー** | スパイス香（黒コショウ、シナモン、クローブ等） |
| - **ハーバル** | ハーブ香（ミント、タイム、セージ等） |
| - **アーシー** | 土地の香り（土、鉱物、革等） |
| - **ウッディ** | 樽・木の香り（オーク、パイン、杉等） |
| - **その他** | 上記に該当しない香り |
| **香りの強さ** | スライダー（0～10） |

**セクション3: 味わい分析**

| 項目 | 型 | 説明 |
|------|---|------|
| **アタック** | Slider | 最初の味わいの強度（0～10） |
| **発展** | Slider | 複雑性・深さ（0～10） |
| **フィニッシュ** | Number | 後味の長さ（秒単位） |

**セクション4: コンポーネント分析**

| 項目 | 型 | スケール | 説明 |
|------|---|---------|------|
| **酸度** | Slider | 0～10 | 酸っぱさ/爽やかさ |
| **タンニン** | Slider | 0～10 | 渋み（赤ワイン主体） |
| **甘み** | Slider | 0～10 | 甘さ程度 |
| **ボディ** | Slider | 0～10 | 口当たりの重さ |
| **アルコール感** | Slider | 0～10 | アルコール度数の感じ方 |

**セクション5: 環境・付加情報**

| 項目 | 型 | 説明 |
|------|---|------|
| **提供温度** | Number | テイスティング時の温度（℃） |
| **デカント** | Toggle | デカントしたか |
| **グラスタイプ** | Select | 使用グラス（Tulip, Bordeaux, Burgundy等） |
| **照明** | Select | テイスティング環境（自然光, 蛍光灯, LED等） |
| **ムード・雰囲気** | Text | テイスティング時の気分・環境 |
| **一緒にいた人** | Text | 誰と飲んだか（オプション） |
| **食事・ペアリング** | Text | 組み合わせた食事内容 |

**その他の機能:**
- **図面キャンバス**: ワインの色合いを手描きで記録
- **学習インサイト**: AIが提供する個人向けのラーニングアドバイス
- **ドラフト自動保存**: 30秒ごとに自動保存（最大5ドラフト）
- **画像アップロード**: 複数画像対応、プレビュー表示

**ユーザーアクション:**
- 保存 → `/records`へ遷移、もしくは`/wine-detail/:wineId`へ遷移
- キャンセル → 前画面へ遷移
- ドラフトから復元 → フォーム再入力
- モード切り替え → クイック↔詳細の切り替え

**データソース:**
- `wineMasterService.getWineById()` (ワイン情報取得)
- `tastingRecordService.createRecord()` (記録保存)
- `draftService.saveDraft()` (ドラフト自動保存)

---

### 4. 記録一覧 (Records) - `/records`

**目的**: ワイン記録の第3ステップ。全テイスティング記録を一覧・管理

**配置される項目:**

| 要素 | 説明 |
|------|------|
| **ステップインジケーター** | ステップ3/3の表示 |
| **検索バー** | ワイン名・生産者で検索 |
| **ソート機能** | 最終更新日、登録日、ワイン名、評価、記録数で並べ替え |
| **ワイングループリスト** | WineMasterごとにグループ化された記録 |

**ワイングループ要素:**

| 項目 | 説明 |
|------|------|
| **ワイン画像** | ワインのサムネイル画像 |
| **ワイン名・生産者** | タイトル情報 |
| **総合評価** | その他ワインの平均評価 |
| **記録数** | このワインのテイスティング記録数 |
| **最終記録日** | 最後に記録した日付 |
| **記録詳細ボタン** | `/wine-detail/:wineId`へ遷移 |
| **新規記録ボタン** | このワインの新規テイスティング記録へ |

**ユーザーアクション:**
- ワイン検索 → リアルタイム検索
- ワインをタップ → `/wine-detail/:wineId`へ遷移
- 新規記録ボタン → `/add-tasting-record/:wineId`へ遷移
- 新しいワインを記録 → `/select-wine`へ遷移

**データソース:**
- `useRecordsData` Hook
  - `tastingRecordService.getAllRecords()` (全記録取得)
  - グループ化と集計処理

---

### 5. ワイン詳細 (Wine Detail) - `/wine-detail/:wineId`

**目的**: 特定のワインに関する全テイスティング記録と分析を表示

**タブ構成:**

#### 5.1 概要タブ (Overview)

| 項目 | 説明 |
|------|------|
| **ワイン画像** | メイン画像 |
| **基本情報** | ワイン名、生産者、国、地域、ビンテージ |
| **ワイン属性** | ブドウ品種、ワインタイプ、アルコール度数 |
| **統計情報** | 平均評価、記録数、最初の記録日、最終記録日 |
| **新規記録ボタン** | このワインの新規テイスティング記録 |

#### 5.2 記録タブ (Records)

| 項目 | 説明 |
|------|------|
| **時系列記録リスト** | 新しい順に全テイスティング記録を表示 |
| **記録要素** | 日付、評価、モード(クイック/詳細)、メモプレビュー |
| **編集・削除ボタン** | 各記録を編集・削除 |

**ユーザーアクション:**
- 記録をタップ → 詳細表示 / 編集ページへ
- 削除ボタン → 確認ダイアログ → ソフトデリート

#### 5.3 分析タブ (Analysis)

**グラフ・チャート:**

| チャート | 説明 |
|---------|------|
| **評価推移グラフ** | 時系列での評価スコアの変化 |
| **コンポーネント分布** | 酸度、タンニン、甘み、ボディの平均値 |
| **アロマカテゴリ分布** | 記録されたアロマの分類分布 |
| **色・澄度分布** | ビジュアル分析の統計 |
| **フィニッシュ分析** | 後味の長さの平均 |

**データソース:**
- `TastingAnalysisCharts` Component
- Chart.js統合

**ユーザーアクション:**
- グラフをタップ → 詳細情報表示
- データフィルタ → 期間指定での再分析

---

### 6. クイズメインハブ (Quiz) - `/quiz`

**目的**: クイズ機能の入口。クイズモード選択・統計表示

**配置される項目:**

| 要素 | 説明 |
|------|------|
| **クイズモード選択** | 一般クイズ、個人記録クイズ、復習クイズ |
| **難易度選択** | 1～10レベルの難易度（アンロック進行に応じて解放） |
| **ユーザー統計** | 累計正解数、連続正解、総クイズ数 |
| **獲得バッジ** | クイズで獲得したバッジ一覧 |
| **ゲームモード切り替え** | Normal Mode（ハート制）vs Infinite Mode（無制限） |
| **ハート表示** | Normal Modeでの残りハート数と回復時刻 |

**クイズモード:**

| モード | 説明 | ステータス |
|--------|------|-----------|
| **一般クイズ** | ワイン基礎知識の1000問から出題 | ✓ 実装済 |
| **個人記録クイズ** | ユーザーのテイスティング記録をベースにしたパーソナライズクイズ | 計画中 |
| **復習クイズ** | 前回間違えた問題の復習（スペースド・リピティション） | 計画中 |

**ゲームモード:**

| モード | 説明 |
|--------|------|
| **Normal Mode** | 5つのハートでゲーム開始。時間経過で自動回復 |
| **Infinite Mode** | 無制限の試行回数。正解数を競う |

**ユーザーアクション:**
- モード・難易度選択 → `/quiz/play/:difficulty`へ遷移
- レベルセレクト → `/quiz/levels`へ遷移
- ユーザー統計をタップ → 詳細統計表示

**データソース:**
- `quizProgressService` (ユーザー進捗)
- `advancedQuizService` (クイズ統計)

---

### 7. クイズゲーム画面 (Quiz Game) - `/quiz/play/:difficulty`

**目的**: 実際のクイズゲームプレイ

**配置される項目:**

| 要素 | 説明 |
|------|------|
| **難易度表示** | 現在プレイ中の難易度（1～10） |
| **進捗表示** | 現在の問題番号 / 総問題数 |
| **スコア表示** | 正解数 / 獲得XP |
| **ハート表示** | Normal Mode時の残りハート |
| **問題文** | クイズの問題テキスト |
| **選択肢ボタン** | 4つの選択肢（シャッフル済み） |
| **フィードバック** | 正解/不正解の表示と解説 |
| **次へボタン** | 次の問題へ遷移 |
| **ホームに戻る** | `/quiz`へ遷移 |

**ゲーム進行:**

1. 問題表示
2. ユーザーが選択肢をタップ
3. 正解判定（音声フィードバック付き）
4. 解説表示
5. 次の問題へ

**終了条件:**

| 条件 | 動作 |
|------|------|
| **Normal Mode - ハート0** | ゲーム終了、結果画面へ |
| **Infinite Mode - 全問題正解** | 完了画面へ |
| **ユーザーが終了ボタンをタップ** | 結果画面へ |

**ユーザーアクション:**
- 選択肢をタップ → 回答送信
- 次へボタン → 次の問題へ
- 終了ボタン → 結果画面へ
- ホームボタン → `/quiz`へ遷移

**報酬:**
- 正解：5 XP
- 3連続正解：ボーナスXP
- セッション完了：ボーナスXP

---

### 8. クイズレベルセレクト (Quiz Level Select) - `/quiz/levels`

**目的**: クイズの難易度レベルを表示・解放

**配置される項目:**

| 要素 | 説明 |
|------|------|
| **レベル1～20グリッド** | すべての難易度レベルを表示 |
| **ロック/アンロック表示** | レベルのロック状態を表示 |
| **プログレスバー** | 各レベルのユーザー進捗 |
| **要件表示** | 解放に必要な条件 |
| **開始ボタン** | レベル選択後、ゲーム開始 |

**レベル解放条件:**

| レベル | 解放条件 |
|--------|---------|
| **1～5** | 自動解放 |
| **6～10** | 前レベルを10回クリア |
| **11～15** | 前レベルを20回クリア |
| **16～20** | 前レベルを50回クリア + 正解率70%以上 |

**ユーザーアクション:**
- レベルをタップ → 詳細情報表示
- 開始ボタン → `/quiz/play/:difficulty`へ遷移

---

### 9. 統計ダッシュボード (Stats) - `/stats`

**目的**: ユーザーの総合統計を可視化

**配置される項目:**

#### セクション1: ゲーミフィケーション統計

| 指標 | 説明 |
|------|------|
| **レベル・XP** | 現在のレベルと次のレベルまでのXP進捗 |
| **現在のストリーク** | 連続記録日数 |
| **最長ストリーク** | 過去の最長ストリーク日数 |
| **獲得バッジ数** | 獲得済みバッジの総数 |

#### セクション2: ワイン記録統計

| 指標 | 説明 |
|------|------|
| **総記録数** | すべてのテイスティング記録数 |
| **平均評価** | 全記録の平均スコア |
| **国別分布** | TOP 5の国とその記録数 |
| **ブドウ品種分布** | TOP 5のブドウ品種と記録数 |
| **最頻ワインタイプ** | 最も記録されたワインタイプ |

#### セクション3: 進捗チャート

| チャート | 説明 |
|---------|------|
| **週間進捗** | 過去7日の日別記録数とXP獲得 |
| **月別成長** | 過去12ヶ月の記録数トレンド |
| **知識成長** | クイズ正解率の推移 |

#### セクション4: クイズ統計

| 指標 | 説明 |
|------|------|
| **総クイズ数** | クイズをプレイした回数 |
| **正解数** | 累計正解数 |
| **正解率** | 全体の正解率（%） |
| **難易度別成績** | 各難易度での正解率 |

**データソース:**
- `userService.getUserStats()` (ユーザー統計)
- Chart.js (グラフ表示)

**ユーザーアクション:**
- グラフをタップ → 詳細表示
- 期間指定 → フィルター再計算

---

### 10. ユーザープロフィール (Profile) - `/profile`

**目的**: ユーザーの個人情報・設定を表示・管理

**配置される項目:**

#### セクション1: ユーザー情報

| 項目 | 説明 |
|------|------|
| **プロフィール画像** | Google Accountから取得 |
| **表示名** | Google Accountから取得、編集可能 |
| **ユーザーID** | 一意なID |
| **アカウント作成日** | アカウント作成日時 |

#### セクション2: ゲーミフィケーション情報

| 項目 | 説明 |
|------|------|
| **レベル表示** | 現在のレベル（大きく表示） |
| **XP進捗** | 次のレベルまでのXP |
| **ストリーク** | 現在と最長ストリーク |
| **獲得バッジ一覧** | すべての獲得バッジを表示 |
| **バッジ進捗** | まだ獲得していないバッジと条件 |

#### セクション3: 設定

| 設定項目 | 説明 |
|---------|------|
| **プロフィール公開設定** | プロフィールを公開にするか |
| **デフォルト記録公開設定** | 新規記録をデフォルトで公開にするか |
| **クイズモード設定** | Normal Mode / Infinite Mode の選択 |
| **デイリーゴール設定** | 目標記録数・クイズ数 |
| **言語設定** | 日本語 / English |
| **テーマ設定** | ライトモード / ダークモード / システム設定 |
| **通知設定** | プッシュ通知の有効/無効 |

#### セクション4: アカウント管理

| アクション | 説明 |
|-----------|------|
| **公開プロフィールURL** | プロフィール共有用URL表示・コピー |
| **ログアウト** | ユーザーをログアウトさせる |

**ユーザーアクション:**
- バッジをタップ → バッジの詳細情報表示
- 設定を変更 → 即座に保存
- ログアウト → 確認ダイアログ → 確認後ログアウト
- 公開プロフィールURLをコピー → クリップボードに保存

**データソース:**
- `useAuth()` Hook (ユーザー情報)
- `userService.getUserProfile()` (プロフィール詳細)
- `badgeService.getUserBadges()` (バッジ)

---

### 11. 公開プロフィール (Public Profile) - `/profile/:userId`

**目的**: 他のユーザーの公開プロフィールを表示

**配置される項目:**

| 要素 | 説明 |
|------|------|
| **ユーザー情報** | プロフィール画像、表示名、バッジ |
| **公開統計** | 総記録数、平均評価、国別分布、品種分布 |
| **公開記録一覧** | ユーザーが公開したテイスティング記録 |
| **隠された情報** | 価格・購入地は非表示 |

**プライバシー処理:**
- プロフィール非公開ユーザーへのアクセス → エラー表示
- 公開記録のみ表示
- 価格・購入地は非表示

**ユーザーアクション:**
- 記録をタップ → 記録詳細表示
- ユーザー名をタップ → 同一ユーザーの他のプロフィール表示

---

### 12. 公開ワイン一覧 (User Public Wines) - `/public-wines/:userId`

**目的**: ユーザーの公開テイスティング記録をワイン単位で閲覧

**配置される項目:**

| 要素 | 説明 |
|------|------|
| **フィルター** | ワインタイプ別フィルター |
| **ソート機能** | テイスティング日・評価でソート |
| **ワイン一覧** | 公開ワインとそのテイスティング統計 |
| **統計サマリー** | 国別、品種別の統計 |

**ユーザーアクション:**
- ワインをタップ → ワインの詳細表示
- フィルター・ソート実行 → リスト再表示

---

## ワイン記録ワークフロー

### 全体フロー

```
ホーム (/)
   ↓ [ワイン記録開始]
ワイン選択 (/select-wine)
   ↓ [ワイン選択 or 新規作成]
テイスティング記録追加 (/add-tasting-record/:wineId)
   ↓ [保存]
記録一覧 (/records)
   ↓ [ワインをクリック]
ワイン詳細 (/wine-detail/:wineId)
   ↓ [新規記録 or 編集]
テイスティング記録追加 (edit mode)
```

### 各ステップの詳細

#### ステップ1: ワイン選択 (1～2分)

**目的**: 記録するワインを特定
**オプション:**
- 既存ワインから選択
- 新規ワインを作成

**成功条件:**
- ワインIDが決定される
- `/add-tasting-record/:wineId`へ遷移

---

#### ステップ2: テイスティング記録入力 (1～15分)

**目的**: ワインの個人的な経験を記録

**モード選択:**
- **クイックモード** (1～2分): 基本的なデータ入力
- **詳細モード** (10～15分): 詳細な分析と記録

**自動機能:**
- 30秒ごとにドラフト自動保存
- 最大5ドラフトを保持
- ドラフトの復元可能

**成功条件:**
- 必須フィールドが入力される
- 記録が TastingRecords コレクションに保存される
- `/records`へ遷移

---

#### ステップ3: 記録確認 (1分)

**目的**: 記録した全テイスティング経験を確認

**表示内容:**
- 全ワイングループ
- ワイン別統計
- 編集・削除オプション

**追加アクション:**
- 新規記録追加
- 既存記録の編集・削除
- ワイン詳細ページへ遷移

---

### エディットフロー

**既存記録を編集する場合:**

```
記録一覧 (/records)
   ↓ [記録をクリック]
ワイン詳細 (/wine-detail/:wineId)
   ↓ [編集ボタン]
テイスティング記録編集 (/edit-tasting-record/:recordId)
   ↓ [保存]
ワイン詳細 (/wine-detail/:wineId) [更新表示]
```

---

### ドラフト復元フロー

**未保存のドラフトから復元:**

```
ホーム (/)
   ↓ [ドラフトをクリック]
テイスティング記録追加 (/edit-tasting-record/:draftId)
   ↓ [ドラフトデータが自動入力される]
```

---

## データベース仕様

### Firestore コレクション構造

#### コレクション1: `users/{userId}`

**用途**: ユーザープロフィール・統計情報

**ドキュメント構造:**

```typescript
{
  // 基本情報
  id: string;                          // ユーザーID (Firebase UID)
  email: string;                       // メールアドレス
  displayName: string;                 // 表示名
  photoURL?: string;                   // プロフィール画像URL
  nickname?: string;                   // ニックネーム

  // ゲーミフィケーション
  level: number;                       // 現在のレベル
  xp: number;                          // 累計XP
  streak: number;                      // 現在のストリーク（日数）
  longestStreak: number;               // 最長ストリーク
  totalRecords: number;                // テイスティング記録総数
  badges: string[];                    // 獲得したバッジID配列

  // プライバシー設定
  privacySettings: {
    defaultRecordVisibility: 'public' | 'private'; // デフォルト記録公開設定
    allowPublicProfile: boolean;       // プロフィール公開許可
    pushNotifications: boolean;        // プッシュ通知の有効化
  };

  // 公開設定
  isPublic: boolean;                   // プロフィール公開フラグ
  publicSlug?: string;                 // 公開プロフィール用URL slug

  // クイズ設定
  quizMode: 'normal' | 'infinite';     // デフォルトクイズモード

  // タイムスタンプ
  createdAt: Timestamp;                // アカウント作成日時
  updatedAt: Timestamp;                // 最終更新日時
}
```

---

#### コレクション2: `users/{userId}/wines_master`

**用途**: ユーザーの個人ワインデータベース（重複排除）

**ドキュメント構造:**

```typescript
{
  // 基本情報
  id: string;                          // WineMaster ID
  wineName: string;                    // ワイン名
  producer: string;                    // 生産者・ワイナリー名
  country: string;                     // 生産国
  region: string;                      // 生産地域

  // ワイン詳細
  vintage?: number;                    // ビンテージ（生産年）
  grapeVarieties?: string[];           // ブドウ品種配列
  wineType?: 'red' | 'white' | 'rose' | 'sparkling' | 'dessert' | 'fortified';
  alcoholContent?: number;             // アルコール度数 (%)

  // 補足情報
  soilInfo?: string;                   // テロワール・土壌情報
  climate?: string;                    // 気候情報
  wineHistory?: string;                // ワインの歴史・背景
  winemaker?: string;                  // ワインメーカー

  // 参照カウント
  referenceCount: number;              // このワインを記録した回数

  // タイムスタンプ
  createdAt: Timestamp;                // 作成日時
  createdBy: string;                   // 作成ユーザーID
  updatedAt: Timestamp;                // 最終更新日時
}
```

**インデックス:**
- `createdAt` (昇順) - 最近追加された順のソート用
- `referenceCount` (降順) - 人気順のソート用

---

#### コレクション3: `tasting_records`

**用途**: テイスティング経験記録（全ユーザー、ユーザーID でフィルタリング）

**ドキュメント構造:**

```typescript
{
  // 基本情報
  id: string;                          // TastingRecord ID
  userId: string;                      // ユーザーID
  wineId: string;                      // 対応するWineMaster ID

  // 評価・日付
  overallRating: number;               // 総合評価 (0.0～10.0)
  tastingDate: Date;                   // テイスティング日
  recordMode: 'quick' | 'detailed';    // 記録モード

  // 基本フィールド
  notes?: string;                      // テイスティングノート
  price?: number;                      // 購入時の価格 (JPY)
  purchaseLocation?: string;           // 購入場所
  images?: string[];                   // 画像URL配列 (Firebase Storage)
  referenceUrls?: string[];            // 参照URL配列

  // 詳細分析 (recordMode === 'detailed'の場合)
  detailedAnalysis?: {
    appearance: {
      color?: string;                  // 色合い
      clarity?: number;                // 澄度 (0～10)
      viscosity?: number;              // 粘性 (0～10)
    };
    aroma: {
      firstImpression?: string;        // 第一印象
      afterSwirling?: string;          // スワリング後の香り
      intensity?: number;              // 香りの強さ (0～10)
      categories?: {
        fruity?: boolean;              // フルーティ
        floral?: boolean;              // フローラル
        spicy?: boolean;               // スパイシー
        herbal?: boolean;              // ハーバル
        earthy?: boolean;              // アーシー
        woody?: boolean;               // ウッディ
        other?: string;                // その他
      };
    };
    taste: {
      attack?: number;                 // アタック (0～10)
      development?: number;            // 発展 (0～10)
      finish?: number;                 // フィニッシュ (秒)
    };
    components: {
      acidity?: number;                // 酸度 (0～10)
      tannins?: number;                // タンニン (0～10)
      sweetness?: number;              // 甘み (0～10)
      body?: number;                   // ボディ (0～10)
      alcoholSensation?: number;       // アルコール感 (0～10)
    };
    structure?: {
      timeBasedNotes?: string;         // 時間経過による味わいの変化
    };
  };

  // 環境・背景情報
  environment?: {
    temperature?: number;              // テイスティング温度 (℃)
    decanted?: boolean;                // デカント有無
    glassType?: string;                // グラスタイプ
    lighting?: string;                 // 照明環境
    mood?: string;                     // ムード・雰囲気
    companions?: string;               // 誰と飲んだか
    occasion?: string;                 // 食事・ペアリング
  };

  // プライバシー
  isPublic: boolean;                   // 公開設定

  // タイムスタンプ
  createdAt: Timestamp;                // 作成日時
  updatedAt: Timestamp;                // 最終更新日時
}
```

**インデックス:**
- `(userId, tastingDate)` - ユーザーの時系列取得用
- `(userId, wineId)` - ワイン別記録取得用
- `(userId, isPublic)` - 公開記録フィルタリング用
- `(isPublic, createdAt)` - 全公開記録の時系列取得用

---

#### コレクション4: `user_stats`

**用途**: ユーザー統計情報（キャッシュ・集計用）

**ドキュメント構造:**

```typescript
{
  // 基本情報
  userId: string;                      // ユーザーID

  // 記録統計
  totalRecords: number;                // テイスティング記録総数
  totalQuizzes: number;                // クイズプレイ数
  averageRating: number;               // 平均評価スコア

  // ストリーク
  currentStreak: number;               // 現在のストリーク
  longestStreak: number;               // 最長ストリーク

  // ゲーミフィケーション
  level: number;                       // レベル
  xp: number;                          // XP
  badgeCount: number;                  // 獲得バッジ数

  // 分布統計
  monthlyRecords: {
    [YYYYmm: string]: number;          // 月別記録数
  };
  countryDistribution: {
    [country: string]: number;         // 国別記録数
  };
  varietyDistribution: {
    [variety: string]: number;         // ブドウ品種別記録数
  };
  typeDistribution: {
    red?: number;
    white?: number;
    rose?: number;
    sparkling?: number;
    dessert?: number;
    fortified?: number;
  };

  // タイムスタンプ
  updatedAt: Timestamp;                // 最終更新日時
}
```

---

#### コレクション5: `badges`

**用途**: ユーザーの獲得バッジ記録

**ドキュメント構造:**

```typescript
{
  // 基本情報
  userId: string;                      // ユーザーID
  badgeId: string;                     // バッジID

  // 記録
  earnedAt: Timestamp;                 // 獲得日時
  category: 'recording' | 'streak' | 'quiz' | 'exploration'; // バッジカテゴリ
  tier: number;                        // バッジレベル
}
```

---

#### コレクション6: `drafts`

**用途**: テイスティング記録の自動保存ドラフト

**ドキュメント構造:**

```typescript
{
  // 基本情報
  userId: string;                      // ユーザーID
  id: string;                          // ドラフトID

  // ドラフトデータ
  wineId?: string;                     // ワインID（編集時）
  recordId?: string;                   // テイスティングレコードID（編集時）
  mode: 'quick' | 'detailed';          // レコードモード
  data: Partial<TastingRecord>;        // 部分的なテイスティング記録データ

  // タイムスタンプ
  lastSaved: Timestamp;                // 最後の保存時刻
  createdAt: Timestamp;                // ドラフト作成日時
}
```

**管理ルール:**
- ユーザーあたり最大5ドラフト
- 古いドラフトから削除される

---

#### コレクション7: `quiz_progress`

**用途**: クイズプレイ履歴・学習進度

**ドキュメント構造:**

```typescript
{
  // 基本情報
  userId: string;                      // ユーザーID
  questionId: string;                  // クイズ質問ID

  // 統計
  correctCount: number;                // 正解した回数
  incorrectCount: number;              // 不正解の回数

  // スペースド・リピティション
  lastAnswered: Timestamp;             // 最後に回答した日時
  nextReviewDate?: Timestamp;          // 次の復習日
  difficulty: number;                  // 難易度 (1～10)
}
```

---

#### コレクション8: `quiz_questions`

**用途**: クイズ質問データベース

**ドキュメント構造:**

```typescript
{
  // 基本情報
  id: string;                          // 質問ID
  difficulty: number;                  // 難易度 (1～10)
  category: string;                    // カテゴリ（ブドウ、テイスティング等）

  // 質問内容
  question: string;                    // 問題文
  options: string[];                   // 選択肢配列（4個）
  correctAnswer: number;               // 正解インデックス
  explanation: string;                 // 解説
}
```

**管理:** 1000問以上を保有（ソムリエ試験レベルの難易度別構成）

---

#### コレクション9: `daily_goals`

**用途**: デイリーゴール・進捗追跡

**ドキュメント構造:**

```typescript
{
  // 基本情報
  userId: string;                      // ユーザーID
  date: string;                        // YYYY-MM-DD形式の日付

  // ゴール設定
  wineRecordingGoal: number;           // ワイン記録目標数
  quizGoal: number;                    // クイズ目標数

  // 進捗
  wineRecordingCompleted: number;      // 完了した記録数
  quizCompleted: number;               // 完了したクイズ数

  // 報酬
  xpEarned: number;                    // 獲得したXP

  // タイムスタンプ
  updatedAt: Timestamp;                // 最終更新日時
}
```

---

### セキュリティルール

**Firestore セキュリティルール の設定:**

```
ユーザーは自分のデータのみアクセス可能
└── users/{userId}/* - 所有ユーザーのみ読み取り・書き込み可

公開設定されたテイスティング記録は誰でも読み取り可能
└── tasting_records (isPublic === true) - 認証なしで読み取り可

個人設定・プライバシーデータは保護
└── users/{userId}/privacySettings - 所有ユーザーのみ読み取り・書き込み可
```

---

## ゲーミフィケーション仕様

### XP・レベルシステム

#### XP獲得ルール

| アクション | XP | 説明 |
|-----------|-----|------|
| **クイックモード記録** | 10 XP | 基本的なテイスティング記録 |
| **詳細モード記録** | 20 XP | 詳細分析を含む記録 |
| **クイズ正解** | 5 XP | クイズ1問正解 |
| **3連続正解** | 10 XP | ボーナスXP |
| **デイリーゴール達成** | 50 XP | 日次目標完了 |
| **バッジ獲得** | 100 XP | 新規バッジ獲得時 |
| **ストリーク継続** | 10 XP/日 | 1日のストリーク継続ボーナス |

#### レベル計算式

```
基本XP: 100
レベルごとの増加: 1.2倍（指数関数的増加）

必要XP = 100 × (1.2 ^ (レベル - 1))

例：
- Level 1→2: 100 XP
- Level 2→3: 120 XP
- Level 3→4: 144 XP
- Level 10→11: 619 XP
- Level 20→21: 3,834 XP
```

#### レベルマイルストーン

| マイルストーン | 報酬 |
|-------------|------|
| **レベル10到達** | 記録バッジ「十倍」 |
| **レベル25到達** | ストリークバッジ「月の嗜好家」 |
| **レベル50到達** | 探検バッジ「世界のワイン愛好家」 |
| **レベル100到達** | エリートバッジ「ワインマスター」 |

---

### バッジシステム

**総バッジ数: 66個**

#### バッジカテゴリ1: 記録バッジ (Recording) - 12ティア

**テーマ**: テイスティング記録数による進捗

| ティア | 要件 | バッジ名 |
|--------|------|---------|
| 1 | 1記録 | 🍷 ワインテイスター |
| 2 | 5記録 | 🍷🍷 記録者 |
| 3 | 10記録 | 🍷🍷🍷 探索家 |
| 4 | 25記録 | 🏆 四半期マスター |
| 5 | 50記録 | 👑 五十回の旅 |
| 6 | 100記録 | 💎 百選の人 |
| 7 | 250記録 | 🌟 四分の一千 |
| 8 | 500記録 | ✨ 半千の達人 |
| 9 | 1000記録 | 🎊 千のマイルストーン |
| 10 | 2000記録 | 👸 ワイン女王 |
| 11 | 3500記録 | 🎭 伝説のテイスター |
| 12 | 5000記録 | 👑 至高のワイン評論家 |

#### バッジカテゴリ2: ストリークバッジ (Streak) - 10ティア

**テーマ**: 連続記録日数による継続力

| ティア | 要件 | バッジ名 |
|--------|------|---------|
| 1 | 3日連続 | 🔥 ワイン初心者 |
| 2 | 7日連続 | 🔥🔥 週間ウォリアー |
| 3 | 14日連続 | 🔥🔥🔥 二週間チャンピオン |
| 4 | 30日連続 | 💥 月間マスター |
| 5 | 60日連続 | 💥💥 二月の英雄 |
| 6 | 100日連続 | 🌪️ 百日の不屈 |
| 7 | 365日連続 | 🌪️🌪️ 一年の献身 |
| 8 | 500日連続 | ⚡ 五百日の伝説 |
| 9 | 1000日連続 | 👑 千日の帝王 |
| 10 | 1000日以上 | 🏆 永遠のストリーク |

#### バッジカテゴリ3: クイズバッジ (Quiz) - 15ティア

**テーマ**: クイズの成績と連続正解

| ティア | 要件 | バッジ名 |
|--------|------|---------|
| 1 | 10問正解 | 📚 クイズ初心者 |
| 2 | 50問正解 | 📚📚 知識習得者 |
| 3 | 100問正解 | 🎯 百問の知者 |
| 4 | 250問正解 | 🎓 学識者 |
| 5 | 500問正解 | 🎓🎓 五百問マスター |
| 6 | 1000問正解 | 👓 千問博士 |
| 7 | 正解率90%+ (50問以上) | ⭐ パーフェクト|
| 8 | 10連続正解 | 🔟 連勝ストリーク |
| 9 | 25連続正解 | 🔟🔟 不敗の王 |
| 10 | 50連続正解 | 💫 五十連勝ヒーロー |
| 11 | Level 10クリア | 🎖️ 中級マスター |
| 12 | Level 15クリア | 🎖️🎖️ 上級者 |
| 13 | Level 20クリア | 🏅 究極のソムリエ |
| 14 | 全難易度でクリア | 👑 全てを制した者 |
| 15 | クイズ1000回プレイ | 🌟 千回の修行 |

#### バッジカテゴリ4: 探検バッジ (Exploration) - 29ティア

**4-1: 国別バッジ (Countries)**

| ティア | 要件 | バッジ名 |
|--------|------|---------|
| 1 | 2国 | 🌍 二国探検家 |
| 2 | 5国 | 🌍🌍 五国の旅人 |
| 3 | 10国 | 🗺️ 十国冒険者 |
| 4 | 15国 | 🗺️🗺️ 十五国マスター |
| 5 | 20国 | 🌐 二十国の王 |

**4-2: ブドウ品種バッジ (Grape Varieties)**

| ティア | 要件 | バッジ名 |
|--------|------|---------|
| 1 | 3品種 | 🍇 品種探求者 |
| 2 | 10品種 | 🍇🍇 十品種コレクター |
| 3 | 20品種 | 🍇🍇🍇 品種マニア |
| 4 | 30品種 | 💎 三十品種エキスパート |
| 5 | 50品種 | 👑 五十品種王 |

**4-3: ビンテージバッジ (Vintage Years)**

| ティア | 要件 | バッジ名 |
|--------|------|---------|
| 1 | 3年 | 📅 三年コレクター |
| 2 | 5年 | 📅📅 五年収集家 |
| 3 | 10年 | 🕰️ 十年の歴史 |

**4-4: 価格帯バッジ (Price Ranges)**

| ティア | 要件 | バッジ名 |
|--------|------|---------|
| 1 | 予算ワイン〜1000円 | 💰 お手頃ワイン愛好家 |
| 2 | 1000～5000円 | 💰💰 中価格マスター |
| 3 | 5000～15000円 | 💎 プレミアム愛好家 |
| 4 | 15000円以上 | 👑 ラグジュアリー探求家 |

---

### ストリークシステム

#### ストリーク計算ルール

**ストリーク条件:**
- 1日最低1件のテイスティング記録で「1日」とカウント
- 前日から24時間以内に新規記録があれば継続

**ストリーク管理:**
- 毎日00:00（UTC）にストリークをチェック
- 24時間以上更新がない場合、ストリークは終了
- 最長ストリーク記録を別途保持

#### ストリーク報酬

| ストリーク日数 | 毎日のボーナス |
|-------------|-----------|
| 3～7日 | 10 XP/日 |
| 8～30日 | 20 XP/日 |
| 31～100日 | 30 XP/日 |
| 101日以上 | 50 XP/日 |

#### フリーズ機能 (計画中)

ユーザーが一度のみ、ストリーク終了を防ぐためにフリーズを使用可能

---

### デイリーゴール

#### ゴール設定

ユーザーが以下のゴールをカスタマイズ可能：

| ゴール | デフォルト | 最大 |
|--------|-----------|------|
| **ワイン記録数** | 1件 | 10件 |
| **クイズ問題数** | 5問 | 50問 |

#### ゴール達成報酬

| ゴール | 報酬 |
|--------|------|
| **ワイン記録** | 目標達成で +10 XP |
| **クイズ** | 目標達成で +10 XP |
| **両方達成** | 追加ボーナス +50 XP |

#### ゴール可視化

- ホームページにゴール進捗バーを表示
- リアルタイム更新
- 達成時に通知

---

## サービス・API仕様

### 1. Authentication Service

**Firebase Authentication + Google OAuth**

#### メソッド

```typescript
// Google Oauthでサインイン（ポップアップ）
signInWithGoogle(popup: boolean = true): Promise<User>

// ログアウト
logout(): Promise<void>

// 現在のユーザー取得
getCurrentUser(): User | null

// ユーザー状態リスナー
onAuthStateChanged(callback): unsubscribe
```

---

### 2. User Service

**ユーザープロフィール・統計管理**

#### メソッド

```typescript
// ユーザープロフィール作成/初期化
createUserProfile(userId: string, data: UserData): Promise<void>

// プロフィール取得
getUserProfile(userId: string): Promise<User>

// プロフィール更新
updateUserProfile(userId: string, updates: Partial<User>): Promise<void>

// ユーザー統計取得
getUserStats(userId: string): Promise<UserStats>

// 統計更新（内部）
updateUserStats(userId: string, stats: Partial<UserStats>): Promise<void>

// 週間進捗取得
getWeeklyProgress(userId: string): Promise<DailyProgress[]>

// 月別成長取得
getMonthlyGrowth(userId: string): Promise<MonthlyGrowth[]>

// デイリーゴール管理
getDailyGoal(userId: string, date: string): Promise<DailyGoal>
updateDailyGoal(userId: string, date: string, goal: DailyGoal): Promise<void>
```

---

### 3. Wine Master Service

**ユーザーのワイン選択・管理**

#### メソッド

```typescript
// ワイン作成
createWine(userId: string, wineData: WineData): Promise<string> // returns wineId

// ワイン取得
getWineById(userId: string, wineId: string): Promise<WineMaster>

// 全ワイン取得
getAllUserWines(userId: string, options?: {
  sort?: 'date' | 'popularity' | 'name',
  limit?: number
}): Promise<WineMaster[]>

// ワイン検索
searchWines(userId: string, query: string): Promise<WineMaster[]>

// ワイン更新
updateWine(userId: string, wineId: string, updates: Partial<WineData>): Promise<void>

// ワイン削除（参照カウント確認）
deleteWine(userId: string, wineId: string): Promise<void>

// 参照カウント増加
incrementReferenceCount(userId: string, wineId: string): Promise<void>

// 参照カウント減少
decrementReferenceCount(userId: string, wineId: string): Promise<void>
```

---

### 4. Tasting Record Service

**テイスティング記録の作成・編集・削除**

#### メソッド

```typescript
// 記録作成
createRecord(userId: string, wineId: string, recordData: TastingRecordData): Promise<string>

// 記録取得
getRecordById(userId: string, recordId: string): Promise<TastingRecord>

// ワイン別記録取得
getRecordsByWine(userId: string, wineId: string): Promise<TastingRecord[]>

// 全ユーザー記録取得
getAllUserRecords(userId: string, options?: {
  sort?: 'date' | 'rating' | 'updated',
  limit?: number
}): Promise<TastingRecord[]>

// 公開記録取得
getPublicRecords(userId: string): Promise<PublicTastingRecord[]>

// 記録更新
updateRecord(userId: string, recordId: string, updates: Partial<TastingRecordData>): Promise<void>

// 記録削除（ソフトデリート）
deleteRecord(userId: string, recordId: string): Promise<void>

// 記録完全削除
permanentlyDeleteRecord(userId: string, recordId: string): Promise<void>

// プライバシー変更
updateRecordPrivacy(userId: string, recordId: string, isPublic: boolean): Promise<void>

// 画像アップロード
uploadRecordImages(userId: string, recordId: string, files: File[]): Promise<string[]>

// 画像削除
deleteRecordImage(userId: string, imageUrl: string): Promise<void>
```

---

### 5. Draft Service

**テイスティング記録のドラフト自動保存**

#### メソッド

```typescript
// ドラフト保存
saveDraft(userId: string, mode: 'quick' | 'detailed', data: Partial<TastingRecord>, wineId?: string): Promise<string>

// ドラフト取得
getDraftsByUser(userId: string): Promise<WineDraft[]>

// 特定ドラフト取得
getDraftById(userId: string, draftId: string): Promise<WineDraft>

// ドラフト復元
restoreDraft(userId: string, draftId: string): Promise<TastingRecord>

// ドラフト削除
deleteDraft(userId: string, draftId: string): Promise<void>

// 古いドラフト自動削除
cleanupOldDrafts(userId: string): Promise<void>
```

**ドラフト管理ルール:**
- 最大5ドラフト保持
- 6個目以降は古いものから削除
- 30秒ごとに自動保存

---

### 6. Gamification Service

**XP・レベル管理**

#### メソッド

```typescript
// XP獲得
awardXP(userId: string, amount: number, reason: string): Promise<number> // returns newLevel

// レベル計算
calculateLevel(xp: number): number

// レベルアップ判定
checkLevelUp(oldLevel: number, newLevel: number): boolean

// ユーザー統計取得
getUserGameStats(userId: string): Promise<GameStats>

// XPトランザクション記録
recordXPTransaction(userId: string, amount: number, reason: string): Promise<void>

// クイズモード変更
updateQuizMode(userId: string, mode: 'normal' | 'infinite'): Promise<void>
```

---

### 7. Badge Service

**バッジ管理・進捗追跡**

#### メソッド

```typescript
// バッジ獲得可否判定
checkBadgeEligibility(userId: string, badgeId: string): Promise<boolean>

// バッジ獲得
awardBadge(userId: string, badgeId: string): Promise<boolean> // returns true if new badge

// ユーザー獲得バッジ取得
getUserBadges(userId: string): Promise<Badge[]>

// バッジ進捗取得
getBadgeProgress(userId: string, badgeId: string): Promise<BadgeProgress>

// 全バッジ進捗取得
getAllBadgeProgress(userId: string): Promise<BadgeProgress[]>

// バッジ進捗更新（内部）
updateBadgeProgress(userId: string, badgeId: string, progress: number): Promise<void>
```

---

### 8. Advanced Quiz Service

**クイズ機能・スコアリング**

#### メソッド

```typescript
// 難易度別質問ロード
loadQuestions(difficulty: number, limit: number = 10): Promise<QuizQuestion[]>

// オプションシャッフル
shuffleOptions(question: QuizQuestion): QuizQuestion

// 回答判定
checkAnswer(questionId: string, selectedOption: number): Promise<{
  isCorrect: boolean,
  explanation: string,
  xpEarned: number
}>

// クイズセッション開始
startQuizSession(userId: string, difficulty: number, mode: 'normal' | 'infinite'): Promise<QuizSession>

// クイズセッション終了
endQuizSession(userId: string, sessionId: string, finalScore: QuizScore): Promise<void>

// ユーザークイズ統計
getUserQuizStats(userId: string): Promise<QuizStats>

// 難易度別成績
getPerformanceByDifficulty(userId: string): Promise<DifficultyPerformance[]>
```

---

### 9. Quiz Progress Service

**スペースド・リピティション・ハート管理**

#### メソッド

```typescript
// 回答を記録
recordAnswer(userId: string, questionId: string, isCorrect: boolean): Promise<void>

// 次の復習日を計算
calculateNextReviewDate(questionId: string, difficulty: number): Promise<Date>

// 復習対象質問取得
getQuestionsForReview(userId: string, limit: number = 10): Promise<QuizQuestion[]>

// ハートシステム（Normal Mode）
getHearts(userId: string): Promise<number>
loseHeart(userId: string): Promise<void>
recoverHearts(userId: string, amount: number): Promise<void>
recoverAllHearts(userId: string): Promise<void>

// ハート自動回復スケジューリング
scheduleHeartRecovery(userId: string): Promise<void>
```

**ハートシステム:**
- 開始時：5ハート
- 正解：ハート維持
- 不正解：ハート-1
- 0ハート：ゲーム終了
- 自動回復：30分ごとに1ハート（最大5）

---

### 10. Learning Insight Service

**AI駆動の個人向けラーニング提案**

#### メソッド

```typescript
// テイスティング記録から学習提案生成
generateTastingInsight(userId: string, recordId: string): Promise<LearningInsight>

// クイズセッション後の学習提案
generateQuizInsight(userId: string, sessionId: string, correctCount: number): Promise<LearningInsight>

// 個人進捗分析
analyzeUserProgress(userId: string): Promise<ProgressAnalysis>

// 学習推奨取得
getRecommendations(userId: string): Promise<Recommendation[]>
```

---

### 11. Notification Service

**プッシュ通知・スケジュール通知**

#### メソッド

```typescript
// 通知許可リクエスト
requestNotificationPermission(): Promise<boolean>

// 通知送信
sendNotification(title: string, options: NotificationOptions): Promise<void>

// スケジュール通知
scheduleNotification(userId: string, title: string, scheduledTime: Date): Promise<string>

// 通知キャンセル
cancelNotification(notificationId: string): Promise<void>

// 通知設定更新
updateNotificationSettings(userId: string, settings: NotificationSettings): Promise<void>
```

---

### 12. Analytics Service

**イベント追跡・分析**

#### メソッド

```typescript
// イベント記録
logEvent(eventName: string, eventData?: Record<string, any>): Promise<void>

// セッション開始
startSession(userId: string): Promise<void>

// セッション終了
endSession(userId: string): Promise<void>

// ユーザー属性設定
setUserProperty(userId: string, property: string, value: any): Promise<void>

// カスタムイベント記録
trackCustomEvent(eventName: string, details: Record<string, any>): Promise<void>
```

---

### 13. Error Tracking Service (Sentry)

**エラー・例外モニタリング**

#### メソッド

```typescript
// 初期化
initErrorTracking(dsn: string): Promise<void>

// 例外キャプチャ
captureException(error: Error, context?: Record<string, any>): Promise<void>

// メッセージキャプチャ
captureMessage(message: string, level: 'info' | 'warning' | 'error'): Promise<void>

// ユーザーコンテキスト設定
setUserContext(userId: string, userData: Record<string, any>): Promise<void>

// ブレッドクラムを追加
addBreadcrumb(message: string, data?: Record<string, any>): Promise<void>
```

---

### 14. PWA Service

**Progressive Web App機能**

#### メソッド

```typescript
// Service Worker登録
registerServiceWorker(): Promise<ServiceWorkerRegistration>

// インストール可能判定
isInstallable(): boolean

// PWAインストール
installPWA(): Promise<void>

// オフライン対応確認
isOfflineMode(): boolean

// バックグラウンド同期
syncDataInBackground(): Promise<void>
```

---

### 15. Guest Data Service

**ゲストモード・一時データ保存**

#### メソッド

```typescript
// ゲストデータ保存
saveGuestData(dataType: 'record' | 'quiz', data: any): Promise<void>

// ゲストデータ取得
getGuestData(dataType: 'record' | 'quiz'): Promise<any[]>

// ゲストデータをFirestoreに移行
migrateGuestDataToFirestore(userId: string): Promise<void>

// ゲストデータ削除
clearGuestData(): Promise<void>

// ゲストデータ存在確認
hasGuestData(): boolean
```

---

## コンポーネント仕様

### ページコンポーネント（12個）

**各ページコンポーネントの詳細はページ仕様セクションを参照**

---

### UI コンポーネント（28個）

#### 基本UI

| コンポーネント | 用途 |
|-------------|------|
| **WineCard** | ワイン情報カード（5種類バリエーション） |
| **LoadingSpinner** | ローディング状態表示 |
| **ErrorMessage** | エラーメッセージ表示 |
| **ErrorBoundary** | React エラーバウンダリー |
| **LoginPrompt** | 認証不要時のプロンプト |
| **ErrorDisplay** | エラー表示ラッパー |
| **PageTransition** | ページ遷移アニメーション |
| **Skeleton** | ロード中のプレースホルダー |

#### ナビゲーション

| コンポーネント | 用途 |
|-------------|------|
| **BottomNavigation** | モバイルフッターナビゲーション（5タブ） |

#### ゲーミフィケーション

| コンポーネント | 用途 |
|-------------|------|
| **BadgeDisplay** | バッジ表示（EarnedBadges, LevelDisplay, StreakDisplay） |
| **ThemeToggle** | ライト/ダークモード切り替え |
| **OfflineIndicator** | オフライン状態インジケーター |

#### 入力・フォーム

| コンポーネント | 用途 |
|-------------|------|
| **TagInput** | タグ入力（複数選択） |
| **GrapeVarietyInput** | ブドウ品種セレクター |
| **WineFilter** | ワイン高度フィルタリング |
| **DrawingCanvas** | キャンバス手描きツール |

#### テイスティング記録セクション

| コンポーネント | 用途 |
|-------------|------|
| **VisualAnalysisSection** | ビジュアル分析セクション |
| **AromaAnalysisSection** | アロマ分析セクション |
| **TasteAnalysisSection** | 味わい分析セクション |
| **ComponentAnalysisSection** | コンポーネント分析セクション |
| **EnvironmentalFactorsSection** | 環境要因セクション |
| **ImageUploader** | 画像アップロード |

#### 通知・設定

| コンポーネント | 用途 |
|-------------|------|
| **NotificationPrompt** | 通知許可プロンプト |
| **NotificationSettings** | 通知設定UI |

#### 分析

| コンポーネント | 用途 |
|-------------|------|
| **TastingAnalysisCharts** | Chart.js統合グラフ |

---

## ユーザーフロー

### 1. 初回ユーザーオンボーディング

```
App起動
  ↓
ログインページ表示 (unauthenticated)
  ↓ [Google でログイン]
Google OAuth ポップアップ
  ↓ [Google アカウント選択・許可]
ユーザープロフィール作成（自動）
  ↓
ホームページ表示（初期データ空）
  ↓ [ワイン記録を開始]
→ ワイン選択ページ
```

---

### 2. ワイン記録の標準フロー

```
ホーム (/)
  ↓ [新規ワイン記録]
ワイン選択 (/select-wine)
  ├─ 検索 → 既存ワイン選択
  └─ 新規作成 → ワイン情報入力
  ↓ [次へ]
テイスティング記録追加 (/add-tasting-record/:wineId)
  ├─ モード選択 (クイック or 詳細)
  ├─ 情報入力
  └─ ドラフト自動保存（30秒ごと）
  ↓ [保存]
記録一覧 (/records)
  ↓ [ワインをクリック]
ワイン詳細 (/wine-detail/:wineId)
  ├─ 概要タブ
  ├─ 記録タブ
  └─ 分析タブ
  ↓ [編集 or 新規記録]
→ テイスティング記録追加（編集）
```

---

### 3. クイズプレイフロー

```
ホーム (/)
  ↓ [クイズを開始]
クイズハブ (/quiz)
  ├─ モード選択（一般、個人、復習）
  └─ 難易度選択 (1～10 or 11～20)
  ↓ [開始]
クイズゲーム (/quiz/play/:difficulty)
  ├─ 問題表示
  ├─ [選択肢をタップ]
  ├─ 正解/不正解判定
  ├─ 解説表示
  └─ ハート管理（Normal Mode）
  ↓ [次へ] × N回
  ↓ [終了]
クイズハブ (/quiz)
  ├─ スコア表示
  ├─ XP獲得表示
  └─ バッジ獲得確認
```

---

### 4. ユーザー設定フロー

```
ホーム (/)
  ↓ [プロフィール]
プロフィール (/profile)
  ├─ ユーザー情報表示
  ├─ ゲーミフィケーション統計
  ├─ バッジ一覧
  └─ 設定セクション
    ├─ プロフィール公開設定
    ├─ デフォルト記録公開設定
    ├─ クイズモード設定
    ├─ テーマ設定
    ├─ 通知設定
    └─ ログアウト
```

---

### 5. 統計閲覧フロー

```
ホーム (/)
  ↓ [統計を見る]
統計ダッシュボード (/stats)
  ├─ ゲーミフィケーション統計
  ├─ ワイン記録統計
  ├─ 進捗チャート
  └─ クイズ統計
  ↓ [グラフをタップ]
詳細統計表示（モーダル）
```

---

### 6. 公開プロフィール閲覧フロー

```
ユーザーA が自分の公開プロフィールURL を共有
  ↓
ユーザーB がURLをクリック
  ↓
公開プロフィール (/profile/:userId)
  ├─ ユーザー情報
  ├─ 公開統計
  └─ 公開テイスティング記録
  ↓ [記録をクリック]
公開記録詳細表示
```

---

## その他の仕様

### パフォーマンス目標

| 指標 | 目標 |
|------|------|
| **初期ロード時間** | < 3秒 |
| **ページ遷移時間** | < 1秒 |
| **クイズロード** | < 500ms |
| **画像最適化** | WebP + 圧縮 |

---

### ブラウザサポート

| ブラウザ | サポート | 注記 |
|---------|---------|------|
| **Chrome** | ✅ | プライマリサポート |
| **Firefox** | ✅ | フルサポート |
| **Safari** | ✅ | iOS 含む |
| **Edge** | ⚠️ | 限定対応 |

---

### アクセシビリティ

- WCAG 2.1 AA 準拠を目指す
- キーボードナビゲーション対応
- スクリーンリーダー対応
- 色対比 4.5:1 以上

---

### レスポンシブデザイン

| デバイス | 幅 | サポート |
|---------|-----|---------|
| **モバイル** | < 768px | ✅ プライマリ |
| **タブレット** | 768px～1024px | ✅ |
| **デスクトップ** | > 1024px | ✅ |

---

### 言語対応

- **日本語** (デフォルト)
- **English** (計画中)

---

### セキュリティ・プライバシー

| 項目 | 説明 |
|------|------|
| **HTTPS** | すべての通信を暗号化 |
| **認証** | Google OAuth のみ |
| **パスワード** | 使用しない（Google に委譲） |
| **データ保護** | Firestore セキュリティルール |
| **画像保存** | Firebase Storage（暗号化） |
| **GDPR対応** | ユーザーデータ削除オプション |

---

### API キー・環境変数

```
VITE_FIREBASE_API_KEY=<key>
VITE_FIREBASE_AUTH_DOMAIN=<domain>
VITE_FIREBASE_PROJECT_ID=<project-id>
VITE_FIREBASE_STORAGE_BUCKET=<bucket>
VITE_FIREBASE_MESSAGING_SENDER_ID=<sender-id>
VITE_FIREBASE_APP_ID=<app-id>
VITE_OPENROUTER_API_KEY=<openrouter-key>
VITE_SENTRY_DSN=<sentry-dsn>
```

---

## 更新履歴

| 日付 | バージョン | 変更内容 |
|------|-----------|---------|
| 2025-12-24 | 1.0 | 初版作成。実装済み機能をドキュメント化 |

---

## 補足・今後の検討事項

### 実装済み機能
- ✅ 3ステップワイン記録ワークフロー
- ✅ 詳細テイスティング分析
- ✅ クイズシステム（20難易度）
- ✅ ゲーミフィケーション（66バッジ）
- ✅ 公開プロフィール
- ✅ 統計・分析
- ✅ ドラフト自動保存
- ✅ PWA対応

### 計画中・今後の検討
- ⏳ 個人記録ベースのカスタムクイズ
- ⏳ スペースド・リピティション復習モード
- ⏳ ストリークフリーズ機能
- ⏳ 多言語対応（English等）
- ⏳ AI画像認識（ワインラベル）
- ⏳ 高度な統計・トレンド分析
- ⏳ ワインショップパートナーシップ

---

**文書終了**
