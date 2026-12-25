import { describe, expect, it } from 'vitest';
import { pageDataTag } from './pageData';
import { articleRoutes, routes } from './routes';
import { sitemapXml } from './sitemap';

describe('pageDataTag', () => {
	it('本文に </script> があってもタグが閉じず、読み戻すと同じ', () => {
		const data = { help: [{ slug: 'a', name: 'A', description: null, icon: null, articles: [{ slug: 'b', title: 'B', body: '</script><b>$&', updated_at: null }] }] };
		const tag = pageDataTag(data);
		expect(tag.match(/<\/script>/g)).toHaveLength(1);
		expect(JSON.parse(tag.replace(/^<script[^>]*>|<\/script>$/g, ''))).toEqual(data);
	});
	it('記事のないページには何も入れない', () => expect(pageDataTag({})).toBe(''));
});

describe('sitemapXml', () => {
	it('全ページの URL と、記事の更新日が入る', () => {
		const help = [{ slug: 'files', name: 'F', description: null, icon: null, articles: [{ slug: 'zip', title: 'Z', body: '', updated_at: '2026-12-25T13:00:24+09:00' }] }];
		const xml = sitemapXml([...routes, ...articleRoutes('ja', help)], new Map([['ja', { help }]]));
		routes.forEach((r) => expect(xml).toContain(`<loc>https://lensfile.hasethblog.com${r.path}</loc>`));
		expect(xml).toContain('<loc>https://lensfile.hasethblog.com/help/files/zip/</loc><lastmod>2026-12-25</lastmod>');
	});
});
