import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { routes, type Route } from './routes';
import { bodyClass, headTags } from './head';
import { fetchHelp } from './features/help/api';
import { fetchReleaseNotes } from './features/releases/api';
import { pageDataTag, type PageData } from './pageData';
import { sitemapXml } from './sitemap';
import { API_URL } from './site';

export { routes, sitemapXml };

/** ページの HTML に入れる記事を haseth-api から読む */
const loadPageData = async (route: Route, apiBase: string): Promise<PageData> => {
	switch (route.page) {
		case 'help': return { help: await fetchHelp(route.lang, apiBase) };
		case 'releases': return { notes: await fetchReleaseNotes(route.lang, apiBase) };
		default: return {};
	}
};

/** ビルド時に1ページずつ HTML にする(scripts/prerender.js から呼ぶ) */
export const render = async (path: string, apiBase = API_URL) => {
	const route = routes.find((r) => r.path === path);
	if (!route) throw new Error(`unknown route: ${path}`);
	const data = await loadPageData(route, apiBase);
	return {
		lang: route.lang,
		bodyClass: bodyClass(route),
		head: headTags(route),
		html: renderToString(<StrictMode><App route={route} data={data} /></StrictMode>),
		data: pageDataTag(data),
	};
};
