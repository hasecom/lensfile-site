import { articleAnchor } from './api';
import { plainText } from './markdown';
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

const BEFORE = 24;
const AFTER = 56;

/** 本文の、打った言葉のまわりの抜き書き。本文に当たっていなければ null(タイトルだけに当たったときなど) */
export const excerpt = (article: HelpArticle, query: string) => {
	const q = fold(query.trim());
	// fold で文字の数が変わらないよう、先に合成済みの形にそろえる
	const text = plainText(article.body).normalize('NFC');
	const at = q ? fold(text).indexOf(q) : -1;
	if (at < 0) return null;
	const start = Math.max(0, at - BEFORE);
	const end = Math.min(text.length, at + q.length + AFTER);
	return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
};
