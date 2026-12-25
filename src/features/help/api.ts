import type { Lang } from '@/site';
import type { HelpCategory, HelpResponse } from './types';

/** 公開している記事だけが返る。記事のないカテゴリは返らない */
export const fetchHelp = async (lang: Lang, apiBase: string, signal?: AbortSignal): Promise<HelpCategory[]> => {
	const res = await fetch(`${apiBase}/api/public/app-help/lensfile?lang_code=${lang}`, {
		headers: { Accept: 'application/json' },
		signal,
	});
	if (!res.ok) throw new Error(`help api: ${res.status}`);
	const json = (await res.json()) as HelpResponse;
	return json.result.categories;
};

/** 1記事1ページにする前の記事へのリンク(/help/#カテゴリ--記事)。CMS・MCP・今までに貼られたリンクはこの形なので、記事のページへ移す */
export const articleAnchor = (categorySlug: string, articleSlug: string) => `${categorySlug}--${articleSlug}`;
