import { describe, expect, it } from 'vitest';
import { excerpt, matches, matchingAnchors } from './search';
import type { HelpCategory } from './types';

const article = (slug: string, title: string, body: string) => ({ slug, title, body, updated_at: null });
const categories: HelpCategory[] = [
	{ slug: 'files', name: 'ファイル', description: null, icon: 'folder', articles: [article('zip', 'ZIP にまとめる', '圧縮します'), article('trash', 'ゴミ箱', '元に戻せます')] },
	{ slug: 'text', name: 'テキスト', description: null, icon: null, articles: [article('encoding', '文字コード', 'Shift_JIS で読み直す')] },
];

describe('search', () => {
	it('タイトルと本文を、大文字・小文字を区別せずに探す', () => {
		expect(matches(categories[0].articles[0], 'zip')).toBe(true);
		expect(matches(categories[1].articles[0], 'shift_jis')).toBe(true);
		expect(matches(categories[0].articles[1], 'zip')).toBe(false);
	});

	it('欧文のアクセント記号は区別せず、濁点は区別する', () => {
		expect(matches(article('secret', 'Créer un dossier', ''), 'creer')).toBe(true);
		expect(matches(article('secret', 'Creer', ''), 'créer')).toBe(true);
		expect(matches(article('pdf', 'ガイド', ''), 'カイド')).toBe(false);
	});

	it('空の言葉はすべてに当たる', () => {
		expect(matchingAnchors(categories, '  ')).toHaveLength(3);
	});

	it('本文に当たったときだけ、まわりを抜き書きする', () => {
		expect(excerpt(categories[1].articles[0], 'shift_jis')).toBe('Shift_JIS で読み直す');
		expect(excerpt(categories[0].articles[0], 'zip')).toBeNull();
		expect(excerpt(article('c', 'C', 'Pour créer un dossier'), 'creer')).toBe('Pour créer un dossier');
		expect(excerpt(article('a', 'A', `${'あ'.repeat(40)}**ZIP**${'い'.repeat(80)}`), 'zip')).toBe(`…${'あ'.repeat(24)}ZIP${'い'.repeat(56)}…`);
	});

	it('当たった記事を #カテゴリ--記事 の名前で返す', () => {
		expect(matchingAnchors(categories, '戻')).toEqual(['files--trash']);
	});
});
