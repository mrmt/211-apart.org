# 211-apart.org
web contents for https://211-apart.org

Cloudflare Workers (static assets) でホスティング。設定は `cloudflare.config.ts` (cf CLI)、公開コンテンツは `public/`。

`main` へ push すると Cloudflare Workers Builds が自動デプロイする。

```sh
pnpm exec cf dev     # ローカル確認
pnpm exec cf deploy  # 手動デプロイ
```
