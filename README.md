# 桜ネイルサロン Website

名古屋市北区・上飯田の「桜ネイルサロン」公式サイトです。
Next.js App Router、TypeScript、Tailwind CSS v4で構築しています。

## 開発

```bash
npm install
cp .env.example .env.local
npm run dev
```

`.env.local` の `NEXT_PUBLIC_SITE_URL` は開発時（`npm run dev` / `npm run build`）に
canonical URL、OGP、JSON-LD、sitemap、robots.txt へ反映されます。
デプロイ時（`npm run deploy` / `npm run preview`）は `.env.local` に関係なく、
常に `.env.production` の本番URLが使われます。

## 検証

```bash
npm run lint
npm run build
npm run preview  # ビルド結果を http://localhost:8787 で確認（wrangler dev）
```

`output: "export"`（静的エクスポート）のため `next start` は使えません。

## デプロイ

Cloudflare Workers（Static Assets）へデプロイします。手順の詳細は
[__docs__/cloudflare-deploy.md](__docs__/cloudflare-deploy.md) を参照してください。

```bash
npm run deploy
```

本番URL（`https://www.sakura-nail-salon.com`）は `.env.production` の
`NEXT_PUBLIC_SITE_URL` に設定済みで、ビルド時に自動で使用されます。
URLを変更する際は `.env.production` を更新して再デプロイしてください。

## 依存関係の更新

`main` へマージすると、Cloudflare Workers Builds が本番へ自動デプロイします。
依存関係は次の流れで少しずつ更新します。

- Dependabot が毎月 1 回、更新 PR を作ります（設定: `.github/dependabot.yml`）
  - 「Next.js（`next` / `eslint-config-next`）」と「その他のマイナー・パッチ更新」の 2 本に分かれます
  - 公開直後の版は避けるため、パッチは 3 日・マイナーは 7 日・Next.js のメジャーは 30 日経ってから PR になります
  - Next.js 以外のメジャー更新（ESLint・TypeScript など）は自動では来ません。
    Next.js のメジャー版 PR が来たときに、まとめて対応します
- PR は次の手順で確認してマージします
  1. PR の Checks「Workers Builds: sakura-nail-salon」の Details にある Preview URL をスマホで開き、
     トップの表示・予約ボタン・地図を確認する
  2. 問題なければマージし、本番（https://www.sakura-nail-salon.com ）も同じ点を確認する
- 不具合が出たら、Cloudflare ダッシュボード → **Workers & Pages** → `sakura-nail-salon` →
  **Deployments** で、戻したい版の「⋯」→ **Rollback** を選びます（すぐに切り替わります）。
  そのあと原因の PR を revert してください

本サイトは静的エクスポートのため、Next.js のサーバー機能向けの脆弱性は影響しません。
そのため Dependabot のセキュリティアラートと、Next.js のアップグレード催促機能
（`next.config.ts` の `experimental.agentUpgrade`）は無効にしています。
フォームなどのサーバー機能（`__docs__/cloudflare-deploy.md` の方式 B）を導入するときは、
どちらも有効に戻してください。

## SEO の方針（地名キーワード）

- タイトルと見出しの主役は「名古屋市北区」「上飯田」。ここに他の地名を足さない
- 「大曽根」はアクセス情報（地下鉄で2駅・車で約5分）として、説明文・アクセス欄・FAQ・構造化データに補助的に入れる
- 地名だけを変えたページ（大曽根用のページなど）は作らない。Google にドアウェイページと見なされるのを避けるため

## 予約・店舗情報

予約リンクはHOT PEPPER Beautyの桜ネイルサロン予約ページへ接続しています。
料金・営業時間・店舗情報を変更した場合は、`src/app/page.tsx` 内の表示情報と
構造化データをあわせて更新してください。
