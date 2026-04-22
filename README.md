# monorepo-template

AWS Amplify Gen2 + React (Vite / Tailwind / PWA) のモノレポ初期セットアップ用テンプレート。

## 技術スタック

| カテゴリ | 採用技術 |
|---------|---------|
| モノレポ | npm workspaces(`apps/*`, `packages/*`) |
| バックエンド | AWS Amplify Gen2(Auth / Data / Storage) |
| フロントエンド | React 18 + Vite 5 + TypeScript |
| スタイリング | Tailwind CSS + Heroicons + Base UI |
| 認証UI | Amplify UI React(Cognito) |
| PWA | vite-plugin-pwa |

## フォルダ構成

```
monorepo-template/
├── amplify/              # Amplify Gen2 バックエンド定義
│   ├── auth/             # Cognito 認証リソース
│   ├── data/             # AppSync / GraphQL schema
│   ├── storage/          # S3 bucket 定義
│   └── backend.ts        # Amplify エントリポイント
├── apps/                 # 実行アプリ(npm workspace)
│   └── web/              # React + Vite + PWA アプリ
│       ├── public/       # 静的アセット
│       ├── src/
│       │   ├── components/   # 画面共通コンポーネント
│       │   │   └── ui/       # Base UI ラッパ等の汎用 UI(必要に応じて追加)
│       │   ├── lib/          # 外部 API / SDK のラッパ
│       │   ├── pages/        # ルーティング単位のページ
│       │   ├── App.tsx       # ルーティング定義
│       │   └── main.tsx      # エントリポイント
│       ├── index.html
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
├── packages/             # 共有ライブラリ(npm workspace)
│   └── shared/           # 複数 app で共有する型・ユーティリティ
├── docs/                 # プロジェクト仕様書(Markdown)
│   └── ui-ux-guide.md    # 汎用 UI/UX ガイドラインの骨子
├── package.json          # ルート workspace 設定
├── tsconfig.base.json    # 全 workspace 継承用の共通 TS 設定
└── .gitignore
```

## フォルダ構成ルール

### アプリ・パッケージの配置

- **実行アプリ** は `apps/<name>/` に配置(例: `apps/web`, `apps/admin`, `apps/mobile`)
- **共有ライブラリ** は `packages/<name>/` に配置(例: `packages/shared`, `packages/ui`, `packages/config`)
- フォルダ名は **kebab-case** / 単数形を基本とする
- 各 workspace の `package.json` の `name` は `@template/<folder-name>` の scope 付きで命名(新規プロジェクトでは `@template` を任意の scope に変更して使用)

### TypeScript 設定

- 共通コンパイラオプションは [tsconfig.base.json](tsconfig.base.json) に集約
- 各 workspace の `tsconfig.json` は `"extends": "../../tsconfig.base.json"` で継承

### Amplify バックエンド

- Amplify のリソースは `amplify/` 配下に集約
- Lambda 関数を追加する場合は `amplify/functions/<function-name>/` に 1 フォルダ 1 関数で配置し、[amplify/backend.ts](amplify/backend.ts) に登録
- 追加の IAM 権限や CDK レベルの調整は `amplify/backend.ts` で行う

### ドキュメント

- 仕様書・設計書などの Markdown は `docs/` 配下に配置
- UI/UX ガイドは [docs/ui-ux-guide.md](docs/ui-ux-guide.md) を起点にプロジェクト固有の節を追記する

## セットアップ

```bash
# 依存インストール
npm install

# Amplify サンドボックス起動(amplify_outputs.json が生成される)
npm run sandbox

# フロントエンド起動(別ターミナル)
npm run dev:web
```

## 主なスクリプト

| コマンド | 内容 |
|---------|------|
| `npm run dev:web` | `apps/web` の Vite 開発サーバー起動 |
| `npm run build:web` | `apps/web` の本番ビルド |
| `npm run typecheck:web` | `apps/web` の型チェック |
| `npm run typecheck:amplify` | `amplify/` の型チェック |
| `npm run sandbox` | Amplify サンドボックス起動 |

## このテンプレートを使い始めるとき

1. ルートの `package.json` の `name` をプロジェクト名に変更
2. `@template` scope を任意の scope(例: `@myapp`)に一括置換
   - `package.json`(root / apps/web / packages/shared)
   - `apps/web/package.json` の dependencies 内 `@template/shared`
3. `apps/web/index.html`、[apps/web/vite.config.ts](apps/web/vite.config.ts) 内の `アプリ名` 等の placeholder を置換
4. [apps/web/src/components/AppLayout.tsx](apps/web/src/components/AppLayout.tsx) 内の `アプリ名` を置換
5. [docs/ui-ux-guide.md](docs/ui-ux-guide.md) の §1 設計原則 / §5.3 アクセントカラー / §8 画面別ガイドライン等、プロジェクト固有部分を追記
6. 必要に応じて `amplify/data/resource.ts` にモデルを追加、`apps/web/src/pages/` に画面を追加
