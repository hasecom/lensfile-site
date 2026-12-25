import { routes } from './routes';
import { SITE_URL } from './site';

/** 全ページの sitemap.xml。ビルド時に書き出す */
export const sitemapXml = () => [
	'<?xml version="1.0" encoding="UTF-8"?>',
	'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
	...routes.map((r) => `\t<url><loc>${SITE_URL}${r.path}</loc></url>`),
	'</urlset>',
	'',
].join('\n');
