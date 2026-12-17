import { dicts } from './i18n';
import { routes, type Route } from './routes';
import { SITE_URL } from './site';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** 同じ種類のページの、言語ごとの URL */
const alternates = (route: Route) => routes.filter((r) => r.page === route.page);

/** <body> の class(CSS の .help-page など)。バージョンの記事もヘルプと同じ紙の見た目 */
export const bodyClass = (route: Route) => (route.page === 'home' ? '' : 'help-page');

/**
 * ページごとの <head> の中身(タイトル・説明・正規 URL・言語の別版・OGP)。
 * ビルド時に scripts/prerender.js が index.html の <!--app-head--> に入れる
 */
export const headTags = (route: Route) => {
	const meta = dicts[route.lang].meta[route.page];
	const url = SITE_URL + route.path;
	const tags = [
		`<title>${esc(meta.title)}</title>`,
		`<meta name="description" content="${esc(meta.description)}">`,
		`<link rel="canonical" href="${url}">`,
		...alternates(route).map((r) => `<link rel="alternate" hreflang="${r.lang}" href="${SITE_URL + r.path}">`),
		...(route.page === 'home' ? [`<link rel="alternate" hreflang="x-default" href="${SITE_URL}/">`] : []),
		'<meta property="og:type" content="website">',
		`<meta property="og:title" content="${esc(meta.title)}">`,
		`<meta property="og:description" content="${esc(meta.description)}">`,
		`<meta property="og:url" content="${url}">`,
		`<meta property="og:image" content="${SITE_URL}/assets/icon-512.png">`,
		'<meta name="twitter:card" content="summary">',
		// トップは最初の画面の青、ヘルプ・バージョンの記事は紙の色
		`<meta name="theme-color" content="${route.page === 'home' ? '#3f5bd9' : '#f5f7fc'}">`,
		...(route.page !== 'home' ? ['<link rel="preconnect" href="https://api.hasethblog.com" crossorigin>'] : []),
	];
	return tags.join('\n');
};
