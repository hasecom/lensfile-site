import { articleAnchor } from './api';
import type { HelpArticle, HelpCategory } from './types';

/** 大文字・小文字と、欧文のアクセント記号(é と e)の違いをならす。濁点は別の字なので残す */
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase();

/** 打った言葉がタイトルか本文に入っているか(大文字・小文字とアクセント記号は区別しない) */
export const matches = (article: HelpArticle, query: string) => {
	const q = fold(query.trim());
	return !q || fold(`${article.title}\n${article.body}`).includes(q);
};

/** 当たった記事のリンク名(#カテゴリ--記事)の一覧 */
export const matchingAnchors = (categories: HelpCategory[], query: string) =>
	categories.flatMap((c) => c.articles.filter((a) => matches(a, query)).map((a) => articleAnchor(c.slug, a.slug)));
