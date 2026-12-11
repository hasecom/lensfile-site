// ビルドの最後に、routes.ts の全ページを HTML に書き出す(GitHub Pages はファイルを置くだけなので)。
// dist/index.html(Vite が作ったひな形)に、ページごとの <head>・本文・言語を入れて dist/{path}index.html にする
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssr = path.join(root, 'dist-ssr');

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const { render, routes } = await import(path.join(ssr, 'entry-server.js'));

for (const route of routes) {
	const page = render(route.path);
	const html = template
		.replace('<!--app-lang-->', page.lang)
		.replace('<!--app-head-->', page.head)
		.replace(' class="<!--app-body-class-->"', page.bodyClass ? ` class="${page.bodyClass}"` : '')
		.replace('<!--app-html-->', page.html);
	const file = path.join(dist, route.path, 'index.html');
	await mkdir(path.dirname(file), { recursive: true });
	await writeFile(file, html);
	console.log(`prerendered ${route.path}`);
}

await rm(ssr, { recursive: true, force: true });
