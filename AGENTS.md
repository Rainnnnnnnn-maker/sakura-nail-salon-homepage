<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## コミットの分け方

コミットはアトミックコミット（1コミット＝1つの目的）で積む。

- ドキュメント（`*.md`）とソースコードは別々のコミットにする
- ソースも目的ごとに分ける（例：メタ情報の変更とページ本文の追加、依存関係の更新とコードの変更）
- push する前に、ソースを含む各コミットが単体で lint とビルドを通ることを確かめる
