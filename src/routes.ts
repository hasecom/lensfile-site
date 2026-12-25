import type { Lang } from './site';

/** ページの種類。トップ・ヘルプ・バージョンの記事を、日本語・英語・フランス語で出す */
export type PageKind = 'home' | 'help' | 'releases';

export type Route = {
	/** 書き出すパス(GitHub Pages では {path}index.html になる) */
	path: string;
	lang: Lang;
	page: PageKind;
};

/**
 * サイトの全ページ。ビルドではここにあるものだけを HTML に書き出す(scripts/prerender.js)。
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

/** 末尾の / や index.html の違いは同じページとみなす。知らないパスは日本語のトップ */
export const findRoute = (pathname: string): Route => {
	const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
	return routes.find((r) => r.path === path) ?? routes[0];
};
