import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { articleRoutes, routes, type Route } from './routes';
import { bodyClass, headTags } from './head';
import { fetchHelp } from './features/help/api';
import type { HelpCategory } from './features/help/types';
import { fetchReleaseNotes } from './features/releases/api';
import type { ReleaseNote } from './features/releases/types';
import { pageDataTag, type PageData } from './pageData';
import { API_URL, type Lang } from './site';

export { notFoundHead } from './head';
export { sitemapXml } from './sitemap';

type Content = Map<Lang, { help: HelpCategory[]; notes: ReleaseNote[] }>;

/** 全言語の記事を haseth-api から読む。API には回数の上限があるので、ページごとではなくここで一度だけ読む */
export const loadContent = async (apiBase = API_URL): Promise<Content> => {
	const langs = [...new Set(routes.map((r) => r.lang))];
	return new Map(await Promise.all(langs.map(async (lang) => {
		const [help, notes] = await Promise.all([fetchHelp(lang, apiBase), fetchReleaseNotes(lang, apiBase)]);
		return [lang, { help, notes }] as const;
	})));
};

/** 書き出す全ページ */
export const allRoutes = (content: Content): Route[] =>
	[...routes, ...[...content].flatMap(([lang, { help }]) => articleRoutes(lang, help))];

const hasArticle = (help: HelpCategory[], { category, slug }: NonNullable<Route['article']>) =>
	help.some((c) => c.slug === category && c.articles.some((a) => a.slug === slug));

/** ページの HTML に入れる記事。使わない本文は空にして、どのページも軽くする */
const pageData = (route: Route, content: Content): PageData => {
	const { help, notes } = content.get(route.lang)!;
	const { article } = route;
	if (article) {
		return {
			help: help.filter((c) => c.slug === article.category)
				.map((c) => ({ ...c, articles: c.articles.map((a) => (a.slug === article.slug ? a : { ...a, body: '' })) })),
			langs: [...content].filter(([, v]) => hasArticle(v.help, article)).map(([lang]) => lang),
		};
	}
	switch (route.page) {
		case 'help': return { help: help.map((c) => ({ ...c, articles: c.articles.map((a) => ({ ...a, body: '' })) })) };
		case 'releases': return { notes };
		default: return {};
	}
};

/** ビルド時に1ページずつ HTML にする(scripts/prerender.js から呼ぶ) */
export const render = (route: Route, content: Content) => {
	const data = pageData(route, content);
	return {
		lang: route.lang,
		bodyClass: bodyClass(route),
		head: headTags(route, data),
		html: renderToString(<StrictMode><App route={route} data={data} /></StrictMode>),
		data: pageDataTag(data),
	};
};
