import type { HelpCategory } from './features/help/types';
import type { Route } from './routes';
import { SITE_URL, type Lang } from './site';

/** 記事の更新日(YYYY-MM-DD) */
const lastmod = (route: Route, content: Map<Lang, { help: HelpCategory[] }>) => content.get(route.lang)?.help
	.find((c) => c.slug === route.article?.category)?.articles
	.find((a) => a.slug === route.article?.slug)?.updated_at?.slice(0, 10);

/** 全ページの sitemap.xml。ビルド時に書き出す */
export const sitemapXml = (routes: Route[], content: Map<Lang, { help: HelpCategory[] }>) => [
	'<?xml version="1.0" encoding="UTF-8"?>',
	'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
	...routes.map((r) => {
		const date = lastmod(r, content);
		return `\t<url><loc>${SITE_URL}${r.path}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`;
	}),
	'</urlset>',
	'',
].join('\n');
