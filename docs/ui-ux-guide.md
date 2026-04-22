# UI/UX ガイドライン (汎用ベース)

本ドキュメントはテンプレートリポジトリに付属する **汎用 UI/UX ガイドラインの骨子** です。
個別プロジェクトで採用する際は、以下の §1 設計原則や §5.3 アクセントカラー、§8 画面別ガイドライン、§9 フィードバック仕様など、業務要件に応じた節を追記してください。

---

## 1. 設計原則 (プロジェクト別に記述)

本テンプレートでは空にしています。プロジェクトごとに 3〜5 項目程度の設計原則(例: ターゲットユーザー、優先する操作性、避けたい UI パターンなど)を箇条書きで記述してください。

---

## 2. 技術スタック(UI関連)

| カテゴリ | ライブラリ | バージョン | 用途 |
|---------|-----------|-----------|------|
| スタイリング | **Tailwind CSS** | ^3.4 | ユーティリティファーストCSS |
| アイコン | **Heroicons** (`@heroicons/react`) | ^2.2 | Tailwind公式チーム製SVGアイコン |
| UIコンポーネント | **Base UI** (`@base-ui/react`) | ^1.4 | ヘッドレスUIコンポーネント |
| 認証UI | **Amplify UI React** | ^6.5 | Cognito認証画面のみ |

### 2.1 Heroicons 使用規約

- **スタイル**: `outline`(24px)を標準とする。強調が必要な箇所のみ `solid`(20px)を使用
- **サイズ**: Tailwind の `h-6 w-6`(24px)を基本、小さいコンテキストでは `h-5 w-5`(20px)
- **インポート形式**:
  ```tsx
  // outline(標準)
  import { HomeIcon } from '@heroicons/react/24/outline';
  // solid(強調・アクティブ状態)
  import { HomeIcon as HomeIconSolid } from '@heroicons/react/24/solid';
  ```

### 2.2 Base UI 使用規約

- **用途**: ブラウザ標準では不十分なフォームコントロール(数値入力、ダイアログ、セレクトなど)に限定して使用
- **スタイリング**: Base UI はヘッドレス(スタイルなし)のため、すべて Tailwind クラスで装飾する
- **カスタムコンポーネント**: `src/components/ui/` 配下に Base UI をラップした共通コンポーネントを作成し、各ページから利用する

---

## 3. ターゲットデバイス・画面仕様

テンプレートはタブレット PWA 前提で初期値を設定しています。PC・スマートフォン向けなどで使う場合は本節を書き換えてください。

| 項目 | 仕様 |
|------|------|
| 対象端末 | iPad(10.2〜12.9インチ)/ Android タブレット(10〜11インチ) |
| 最小対応幅 | **768px**(タブレット縦持ち) |
| 推奨利用向き | **横持ち**(サイドバーナビゲーションとの相性を考慮) |
| タッチターゲット | 最小 **48×48px** |
| PWA | ホーム画面に追加して利用。フルスクリーンモード |

---

## 4. レイアウト構造

### 4.1 全体構成

```
┌──────────────────────────────────────────────┐
│ サイドバー │ ヘッダー                          │
│ (開閉可能) │──────────────────────────────────│
│            │                                  │
│  アイコン  │  メインコンテンツ                  │
│  + ラベル  │                                  │
│            │                                  │
│ ────────── │                                  │
│ ログアウト │                                  │
└──────────────────────────────────────────────┘
```

### 4.2 サイドバー

| 状態 | 幅 | 表示内容 |
|------|-----|---------|
| **開** | `w-56`(224px) | アイコン + テキストラベル |
| **閉** | `w-16`(64px) | アイコンのみ |

- 背景色: `bg-white` + `border-r border-slate-200`
- テキスト: `text-slate-700`
- アクティブ項目: `bg-slate-900 font-semibold text-white`
- ホバー: `bg-slate-100`
- 下部区切り線: `border-t border-slate-200`
- 開閉アニメーション: `transition-[width] duration-200`
- 下部にユーザーID表示(`text-slate-500`)とログアウトボタンを配置

### 4.3 ヘッダー

- 高さ: `h-14`(56px)
- 背景: `bg-white` + 下線 `border-b border-slate-200`
- 左: アプリタイトル(プロジェクト毎に差し替え)
- 右: ログインユーザーID

### 4.4 メインコンテンツ

- パディング: `px-6 py-8`
- スクロール: `overflow-y-auto`(コンテンツ領域のみスクロール、サイドバー・ヘッダーは固定)

---

## 5. カラーシステム

### 5.1 ベースカラー

| 用途 | カラー | Tailwind クラス |
|------|--------|----------------|
| 背景(メイン) | ライトグレー | `bg-slate-50` |
| 背景(カード) | 白 | `bg-white` |
| 背景(サイドバー) | 白 | `bg-white`(右端に `border-slate-200` のボーダー) |
| テキスト(通常) | ダークグレー | `text-slate-900` |
| テキスト(補助) | ミディアムグレー | `text-slate-500` |
| ボーダー | ライトグレー | `border-slate-200` |

### 5.2 セマンティックカラー(状態表示)

| 状態 | 用途 | 背景 | テキスト/ボーダー |
|------|------|------|------------------|
| **OK / 成功** | 保存完了、判定OK | `bg-emerald-50` | `text-emerald-700` / `border-emerald-300` |
| **NG / エラー** | 入力エラー、判定NG | `bg-red-50` | `text-red-700` / `border-red-300` |
| **警告** | 注意喚起 | `bg-amber-50` | `text-amber-700` / `border-amber-300` |
| **情報** | ヒント、補足説明 | `bg-sky-50` | `text-sky-700` / `border-sky-300` |

### 5.3 アクセントカラー (プロジェクト別に記述)

ナビゲーションメニュー、主要アクションボタン等で使うアクセントカラーをプロジェクト毎に定義してください。

### 5.4 コントラスト要件

- テキストと背景のコントラスト比: **WCAG AA 以上(4.5:1)**
- OK/NG 等の状態表示は色だけに頼らず、テキスト・アイコンを併用

---

## 6. タイポグラフィ

### 6.1 フォントファミリー

```
font-family: "Noto Sans JP", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic Medium", Meiryo, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

各OSに標準搭載されている日本語フォントを優先指定し、外部CDNに依存せず高速に表示できるようにする。

### 6.2 フォントサイズ階層

| レベル | 用途 | Tailwind | サイズ目安 |
|--------|------|----------|-----------|
| **特大** | 強調したい数値・メッセージ | `text-5xl` 〜 `text-6xl` | 48〜60px |
| **大** | ホームのメニューボタン等 | `text-3xl` | 30px |
| **見出し1** | ページタイトル | `text-2xl font-bold` | 24px |
| **見出し2** | セクション見出し | `text-xl font-semibold` | 20px |
| **本文** | 通常テキスト | `text-base` | 16px |
| **補足** | ラベル、キャプション | `text-sm` | 14px |
| **極小** | タイムスタンプ、メタ情報 | `text-xs` | 12px |

### 6.3 数値表示

- 数値(金額・計測値・カウント等)は桁ズレ防止のため `tabular-nums` を適用: `className="tabular-nums"`
- 単位は数値より小さいサイズで右寄せ

---

## 7. コンポーネント仕様

### 7.1 ボタン

| 種類 | 用途 | スタイル |
|------|------|---------|
| **プライマリ** | 保存、確定 | `bg-slate-800 text-white` / 大きめパディング |
| **セカンダリ** | キャンセル、戻る | `border border-slate-300 bg-white text-slate-700` |
| **成功** | OK確定 | `bg-emerald-600 text-white` |
| **危険** | 削除、無効化 | `bg-red-600 text-white` |
| **ゴースト** | 補助的な操作 | `text-slate-600 hover:bg-slate-100` |

共通:
- 最小高さ: `min-h-[48px]`(タッチターゲット確保)
- 角丸: `rounded-lg`
- フォーカスリング: `focus:ring-2 focus:ring-slate-400 focus:ring-offset-2`
- disabled: `opacity-50 cursor-not-allowed`

### 7.2 カード

```
bg-white rounded-xl shadow-sm border border-slate-200 p-6
```

- 情報グループの区切りに使用
- 強調したいカードは `shadow-lg rounded-2xl` を使用

### 7.3 入力フォーム

- テキスト入力: `h-12 rounded-lg border border-slate-300 px-4`
- ラベル: 入力フィールド上に `text-sm font-semibold text-slate-700` で配置

### 7.4 バッジ・ステータス表示

| バッジ | スタイル例 |
|--------|-----------|
| OK | `bg-emerald-100 text-emerald-800 text-sm font-semibold px-3 py-1 rounded-full` |
| NG | `bg-red-100 text-red-800 ...` |
| 注意 | `bg-amber-100 text-amber-700 ...` |

### 7.5 モーダル / ダイアログ

- オーバーレイ: `bg-black/50`
- パネル: `bg-white rounded-2xl shadow-xl max-w-lg mx-auto`
- 閉じるボタン: 右上に `XMarkIcon`
- 破壊的操作の確認: タイトルに警告アイコン + 赤いアクションボタン

### 7.6 テーブル / リスト

- ヘッダー行: `bg-slate-50 text-sm font-semibold text-slate-600`
- データ行: `border-b border-slate-100` + ホバー `hover:bg-slate-50`
- 行高さ: 最小 `48px`(タッチ操作対応)

### 7.7 ローディング

- スピナー: `animate-spin` + Heroicons `ArrowPathIcon`
- スケルトン: `bg-slate-200 animate-pulse rounded`

---

## 8. 画面別ガイドライン (プロジェクト別に記述)

画面ごとの構成ルールはプロジェクト毎に追記してください。

---

## 9. フィードバック・状態表示

### 9.1 トースト / メッセージ

- 成功: 画面上部にスライドイン、3秒で自動消去、緑系
- エラー: 画面上部に固定表示、手動で閉じるまで残る、赤系
- 処理中: スピナー + テキスト、操作をブロック

プロジェクト固有の状態(例: 判定結果、信頼度など)は必要に応じてここに追記してください。

---

## 10. アクセシビリティ

| 項目 | 要件 |
|------|------|
| コントラスト比 | WCAG AA(4.5:1)以上 |
| タッチターゲット | 最小 48×48px |
| タッチ間隔 | 隣接するタップ要素間に最低 8px の余白 |
| フォーカス表示 | `focus:ring-2` でキーボード操作時も視認可能 |
| 色に頼らない | 状態表示は色+アイコン+テキストで伝達 |
| aria ラベル | アイコンのみのボタンには `aria-label` を必須とする |

---

## 11. アイコン一覧(Heroicons 標準マッピング)

プロジェクト内で汎用的に使うアイコンの推奨マッピング:

| 用途 | Heroicons 名 | スタイル |
|------|-------------|---------|
| ホーム | `HomeIcon` | outline |
| 保存 | `CheckIcon` | outline |
| 削除/閉じる | `XMarkIcon` | outline |
| 編集 | `PencilSquareIcon` | outline |
| 追加 | `PlusIcon` | outline |
| 警告 | `ExclamationTriangleIcon` | solid |
| 成功 | `CheckCircleIcon` | solid |
| エラー | `XCircleIcon` | solid |
| 情報 | `InformationCircleIcon` | outline |
| フィルタ | `FunnelIcon` | outline |
| ダウンロード | `ArrowDownTrayIcon` | outline |
| ログアウト | `ArrowRightStartOnRectangleIcon` | outline |
| メニュー開閉 | `Bars3Icon` / `ChevronLeftIcon` | outline |
| ローディング | `ArrowPathIcon` + `animate-spin` | outline |

プロジェクト固有のアイコン(業務ドメイン固有の概念)は本節に追記してください。
