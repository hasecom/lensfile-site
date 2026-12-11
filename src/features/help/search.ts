import { articleAnchor } from './api';
import type { HelpArticle, HelpCategory } from './types';

/** 打った言葉がタイトルか本文に入っているか(大文字・小文字は区別しない) */
export const matches = (article: HelpArticle, query: string) => {
	const q = query.trim().toLowerCase();
	return !q || `${article.title}\n${article.body}`.toLowerCase().includes(q);
};

/** 当たった記事のリンク名(#カテゴリ--記事)の一覧 */
export const matchingAnchors = (categories: HelpCategory[], query: string) =>
	categories.flatMap((c) => c.articles.filter((a) => matches(a, query)).map((a) => articleAnchor(c.slug, a.slug)));
