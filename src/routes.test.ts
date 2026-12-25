import { describe, expect, it } from 'vitest';
import { findRoute, routes } from './routes';
import { headTags } from './head';
import { dicts } from './i18n';

describe('findRoute', () => {
	it('末尾の / と index.html の違いは同じページ', () => {
		expect(findRoute('/en/help')).toMatchObject({ lang: 'en', page: 'help' });
		expect(findRoute('/fr/help/')).toMatchObject({ lang: 'fr', page: 'help' });
		expect(findRoute('/help/index.html')).toMatchObject({ lang: 'ja', page: 'help' });
		expect(findRoute('/nothing/')).toMatchObject({ lang: 'ja', page: 'home' });
	});
});

describe('headTags', () => {
	it.each(routes)('$path にタイトル・正規 URL・言語の別版が入る', (route) => {
		const head = headTags(route);
		expect(head).toContain(`<title>${dicts[route.lang].meta[route.page].title}</title>`);
		expect(head).toContain(`<link rel="canonical" href="https://lensfile.hasethblog.com${route.path}">`);
		expect(head.match(/hreflang="(ja|en|fr)"/g)).toHaveLength(3);
	});
});
