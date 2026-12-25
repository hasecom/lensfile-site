import { dicts } from './i18n';
import { plainText } from './features/help/markdown';
import type { PageData } from './pageData';
import { routes, type Route } from './routes';
import { paths, SITE_URL } from './site';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** 同じページの、言語ごとの URL。ヘルプの記事は、その記事がある言語だけ */
const alternates = ({ page, article }: Route, data: PageData) => (article
	? (data.langs ?? []).map((lang) => ({ lang, path: paths.article(lang, article.category, article.slug) }))
	: routes.filter((r) => r.page === page));

const DESCRIPTION_MAX = 120;

/** ページのタイトルと説明。ヘルプの記事は、記事のタイトルと本文の書き出しから作る */
export const pageMeta = (route: Route, data: PageData) => {
	const meta = dicts[route.lang].meta[route.page];
	const article = route.article && data.help?.find((c) => c.slug === route.article?.category)?.articles.find((a) => a.slug === route.article?.slug);
	if (!article) return meta;
	const text = plainText(article.body);
	return {
		title: dicts[route.lang].help.articleTitle(article.title),
		description: text.length > DESCRIPTION_MAX ? `${text.slice(0, DESCRIPTION_MAX - 1).trimEnd()}…` : text,
	};
};

/** 404.html の <head>。どの URL でも同じものが返るので、検索には出さない */
export const notFoundHead = '<title>Lensfile</title>\n<meta name="robots" content="noindex">';

/** <body> の class(CSS の .help-page など)。バージョンの記事もヘルプと同じ紙の見た目 */
export const bodyClass = (route: Route) => (route.page === 'home' ? '' : 'help-page');

/**
 * ページごとの <head> の中身(タイトル・説明・正規 URL・言語の別版・OGP)。
 * ビルド時に scripts/prerender.js が index.html の <!--app-head--> に入れる
 */
export const headTags = (route: Route, data: PageData = {}) => {
	const meta = pageMeta(route, data);
	const url = SITE_URL + route.path;
	const tags = [
		`<title>${esc(meta.title)}</title>`,
		`<meta name="description" content="${esc(meta.description)}">`,
		`<link rel="canonical" href="${url}">`,
		...alternates(route, data).map((r) => `<link rel="alternate" hreflang="${r.lang}" href="${SITE_URL + r.path}">`),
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
