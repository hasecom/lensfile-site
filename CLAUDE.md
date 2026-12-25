# CLAUDE.md

Lensfile(iOS アプリ)の紹介サイト。`https://lensfile.hasethblog.com`(GitHub Pages)。

## 構成

Vite + React 19 + TypeScript。ビルド時に全ページを HTML に書き出し(プリレンダー)、ブラウザでは動き(画面送り・ヘルプの検索・記事を最新にする)だけを付ける。サーバはない。

```
src/
  site.ts            URL・App Store の ID・ヘルプ API の場所(値はここだけで持つ)
  routes.ts          全ページ(パス・言語・種類)。ビルドは決まったページ(routes)とヘルプの記事ごとのページ(articleRoutes)を書き出す
  pageData.ts        ビルド時に読んだ記事を HTML に入れ、ブラウザで読み戻す
  sitemap.ts         sitemap.xml(routes.ts のページとヘルプの記事)
  head.ts            ページごとの <head>(タイトル・説明・canonical・hreflang・OGP)
  App.tsx            ページの種類 → 部品
  main.tsx           ブラウザの入口(書き出した HTML に hydrate、dev では描く)
  entry-server.tsx   ビルド時の入口(scripts/prerender.js から呼ぶ)
  style.css          見た目はすべてここ(素の CSS。クラス名で部品と結ぶ)
  i18n/              文言。ja.ts・en.ts・fr.ts(型は types.ts の Dict)。部品は useDict() で受け取る
  components/        どのページにも出るもの(上の帯・一番下・App Store のバッジ・アイコン)
  features/landing/  トップ(紹介)。LandingPage.tsx が欄の順番を決める
  features/help/     ヘルプ。haseth-api の公開 API を読む(api.ts)、本文の Markdown(markdown.ts)、検索(search.ts)
  features/releases/ バージョン情報(/releases/)。haseth-api の公開 API を読み、系(メジャー)ごとにまとめる(group.ts)。本文の Markdown はヘルプと同じ部品
public/              そのまま出すもの(CNAME・アイコン・画面の写真・App Store のバッジ)
scripts/prerender.js routes.ts のページとヘルプの記事ごとのページを dist/{path}index.html に書き出す
```

## 直すとき

- **文言**は `src/i18n/ja.ts`・`en.ts`・`fr.ts` をそろえて直す(型が同じなので、どれかだけだと型チェックで落ちる)。部品に文言を直接書かない
- **フランス語**(`/fr/`): アプリの画面は日本語と英語だけなので、App Store の画像は英語のものを使い、ヘルプのボタン名も英語の表記のまま書く。プライバシーポリシーは英語版へリンクする
- **見た目**は `src/style.css`。部品の class 名を変えたら CSS も合わせる
- **ページを足す**: `routes.ts` に足し、`App.tsx` の `PAGES` と `i18n/types.ts` の `meta` を足す
- **写真**は2種類(`i18n/types.ts` の `Shot`)。部品は `features/landing/ShotImage.tsx`
  - App Store の画像: `public/assets/store/{ja,en}/0{n}.webp`(アプリのリポジトリ `store-screenshots/{ja,en}-6.1/` の 1179×2556 を 720 幅に)。枠・見出しごと描いてあるので枠に入れない。最初の画面の送り・「Lensfile 2.0」の欄はこれだけを使う。番号は `StoreShot`
  - 画面そのもの: `public/assets/screens/{name}.webp`(iPhone の画面そのまま 1179×2556 を 720 幅に)。iPhone の枠に入れて出す(背景は描かない)。名前は `ScreenName`
    - 言語ごとに撮ったものは `public/assets/screens/{ja,en}/{name}.webp`(`LocalizedScreenName`)。フランス語は英語の画面を使う。素材はアプリの App Store 用の撮影(6.9 インチ 1320×2868。下を少し切って比を合わせる)
    - 注目の機能の写真はこちら(青い背景の App Store の画像はページの地から浮くので使わない)
- **注目の機能**(トップの、スクロールに合わせて左の画面が入れ替わる欄)を足すときは `i18n/ja.ts`・`en.ts`・`fr.ts` の `highlights.items` に1件足す(写真は1〜2枚、プレミアムなら `pro: true`)。部品は変えない。`/#hl-{id}` でその機能へリンクできる
- **最初の画面**の後ろのファイルの並びとレンズは `features/landing/ContactSheet.tsx`(絵は CSS の `.t-*`)。ファイル名は `hero.sheet`。動きを減らす設定では止める
- 見出しの書体は Dela Gothic One(`--display`)、本文は Zen Kaku Gothic New。どちらも `index.html` で Google Fonts から読む
- **App Store のバッジ**は Apple の配布物そのまま(`public/assets/app-store-{ja,en,fr}.svg`)。色や形を変えない
- プライバシーポリシーとお問い合わせはこのサイトに置かず、it.hasethblog.com へリンクする(本文は CMS の固定ページ)
- ヘルプの記事は haseth-api で持ち、CMS「アプリのヘルプ」か MCP(`*_app_help_*`)で直す。サイトのコードは変えない
  - 公開 API: `GET https://api.hasethblog.com/api/public/app-help/lensfile?lang_code=ja|en|fr`
  - 1記事1ページ(`/help/{カテゴリ}/{記事}/`)。`/help/` は一覧と検索。前の形のリンク `/help/#{カテゴリ}--{記事}` は記事のページへ移す
  - 公開したばかりでまだ書き出していない記事は、GitHub Pages が返す `404.html` からブラウザで API を読んで出す(次のビルドで HTML になる)
  - カテゴリか記事の slug を変えると URL が変わる(前の URL からは移らない)
  - localhost・LAN の IP で開くと、同じホストの :8091(ローカルの haseth-api)を読む
- ヘルプとバージョン情報の記事は、ビルド時に API から読んで HTML に入れる(検索エンジンと AI に本文を読ませるため)。ブラウザでも読み直すので、見る人には常に最新が出る。HTML の方は毎日の定期ビルドで追いつく(すぐ直したいときは Actions の Deploy を手で動かす)
  - API が読めないとビルドは止まる。手元の API で試すときは `LENSFILE_API_URL=http://localhost:8091 npm run build`
- バージョン情報の記事と画像も haseth-api で持ち、CMS「アプリのバージョン」で直す。サイトのコードは変えない
  - 公開 API: `GET https://api.hasethblog.com/api/public/app-release-notes/lensfile?lang_code=ja|en|fr`(新しい版から)
  - 画像は `/api/public/app-release-notes/images/{uuid}`。本文には1行に `![説明](URL)` だけを書く
  - 1系・2系…のアコーディオンに版を並べ、いちばん新しい版とその系だけを最初から開く。記事へのリンクは `/releases/#v{版}`

## コマンド

```bash
npm run dev        # 開発サーバ(:8766)。<head> は最低限
npm run build      # 型チェック → ビルド → プリレンダー(dist/)
npm run preview    # dist/ を :8766 で出す(本番と同じ HTML を確かめる)
npm run lint
npm test           # vitest(Markdown・検索・ページと <head>)
```

変更のあとは `npm run lint && npm test && npm run build` を通す。

## 公開

- `main` に入ると GitHub Actions(`.github/workflows/deploy.yml`)がビルドして Pages に出す。PR ではビルドとテストだけ
- `.github/workflows/` を含む push は SSH(`git@github.com:hasecom/lensfile-site.git`)で行う(HTTPS のトークンに workflow 権限がない)
- 作業は `main` からブランチを切って PR を出す
