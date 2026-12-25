// ビルドの最後に、routes.ts のページとヘルプの記事ごとのページを HTML に書き出す(GitHub Pages はファイルを置くだけなので)。
// ヘルプとバージョン情報の記事は haseth-api から読んで HTML に入れる。読めなければビルドを止める(空のページを公開しないため)。
// 読む先は環境変数 LENSFILE_API_URL で変えられる(手元の API など)。
// dist/index.html(Vite が作ったひな形)に、ページごとの <head>・本文・言語を入れて dist/{path}index.html にする
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = path.join(root, 'dist-ssr');

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const { allRoutes, loadContent, notFoundHead, render, sitemapXml } = await import(path.join(ssr, 'entry-server.js'));

/** API が一時的に落ちていることがあるので、少し待って読み直す */
const loadWithRetry = async (tries = 3) => {
	for (let i = 1; ; i++) {
		try {
			return await loadContent(process.env.LENSFILE_API_URL || undefined);
		} catch (e) {
			if (i >= tries) throw e;
			console.warn(`retry: ${e}`);
			await new Promise((r) => setTimeout(r, i * 3000));
		}
	}
};

/** ひな形にページの中身を入れる。記事に $ があっても置き換えの記号にならないよう、関数で渡す */
const fill = (page) => template
	.replace('<!--app-lang-->', () => page.lang)
	.replace('<!--app-head-->', () => page.head)
	.replace(' class="<!--app-body-class-->"', page.bodyClass ? ` class="${page.bodyClass}"` : '')
	.replace('<!--app-html-->', () => page.html)
	.replace('<!--app-data-->', () => page.data);

const content = await loadWithRetry();
const routes = allRoutes(content);

for (const route of routes) {
	const file = path.join(dist, route.path, 'index.html');
	await mkdir(path.dirname(file), { recursive: true });
	await writeFile(file, fill(render(route, content)));
}
console.log(`prerendered ${routes.length} pages`);

// まだ書き出していない記事(公開したばかりのもの)の URL は GitHub Pages がこれを返すので、中身を空にしてブラウザで描く
await writeFile(path.join(dist, '404.html'), fill({ lang: 'ja', head: notFoundHead, bodyClass: '', html: '', data: '' }));
await writeFile(path.join(dist, 'sitemap.xml'), sitemapXml(routes, content));

await rm(ssr, { recursive: true, force: true });
