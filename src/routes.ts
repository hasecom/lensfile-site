import type { HelpCategory } from './features/help/types';
import { paths, type Lang } from './site';

/** ページの種類。トップ・ヘルプ・バージョンの記事を、日本語・英語・フランス語で出す */
export type PageKind = 'home' | 'help' | 'releases';

export type Route = {
	/** 書き出すパス(GitHub Pages では {path}index.html になる) */
	path: string;
	lang: Lang;
	page: PageKind;
	/** ヘルプの1記事のページなら、そのカテゴリと記事の slug */
	article?: { category: string; slug: string };
};

/**
 * 決まったページ。ビルドではこれと、ヘルプの記事のページ(articleRoutes)を HTML に書き出す(scripts/prerender.js)。
 * ページを足すときは、ここと App.tsx と head.ts を直す
 */
export const routes: Route[] = [
	{ path: '/', lang: 'ja', page: 'home' },
	{ path: '/en/', lang: 'en', page: 'home' },
	{ path: '/fr/', lang: 'fr', page: 'home' },
	{ path: '/help/', lang: 'ja', page: 'help' },
	{ path: '/en/help/', lang: 'en', page: 'help' },
	{ path: '/fr/help/', lang: 'fr', page: 'help' },
	{ path: '/releases/', lang: 'ja', page: 'releases' },
	{ path: '/en/releases/', lang: 'en', page: 'releases' },
	{ path: '/fr/releases/', lang: 'fr', page: 'releases' },
];

/** ヘルプの記事ごとのページ */
export const articleRoutes = (lang: Lang, categories: HelpCategory[]): Route[] =>
	categories.flatMap((c) => c.articles.map((a): Route => ({ path: paths.article(lang, c.slug, a.slug), lang, page: 'help', article: { category: c.slug, slug: a.slug } })));

/**
 * 末尾の / や index.html の違いは同じページとみなす。知らないパスは日本語のトップ。
 * ヘルプの下は、記事があるかどうかを見ずに形だけで決める(公開したばかりの記事も 404.html から出すため)
 */
export const findRoute = (pathname: string): Route => {
	const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
	const exact = routes.find((r) => r.path === path);
	if (exact) return exact;
	const help = routes.find((r) => r.page === 'help' && path.startsWith(r.path));
	if (!help) return routes[0];
	const m = path.slice(help.path.length).match(/^([^/]+)\/([^/]+)\/$/);
	return m ? { path, lang: help.lang, page: 'help', article: { category: m[1], slug: m[2] } } : help;
};
