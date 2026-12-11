import { describe, expect, it } from 'vitest';
import { parseInline, parseMarkdown } from './markdown';

describe('parseInline', () => {
	it('太字・コード・リンクを拾い、残りは文字のまま', () => {
		expect(parseInline('**設定**の `ZIP` は[こちら](https://example.com)。')).toEqual([
			{ type: 'strong', text: '設定' },
			{ type: 'text', text: 'の ' },
			{ type: 'code', text: 'ZIP' },
			{ type: 'text', text: ' は' },
			{ type: 'link', text: 'こちら', href: 'https://example.com' },
			{ type: 'text', text: '。' },
		]);
	});

	it('http(s) 以外のリンクと HTML は文字のまま', () => {
		expect(parseInline('[x](javascript:alert(1)) <b>')).toEqual([{ type: 'text', text: '[x](javascript:alert(1)) <b>' }]);
	});
});

describe('parseMarkdown', () => {
	it('空行で区切ったまとまりごとに、見出し・箇条書き・番号付き・段落にする', () => {
		const blocks = parseMarkdown('## 見出し\n\n- a\n- b\n\n1. 一\n2. 二\n\n1行目\r\n2行目');
		expect(blocks.map((b) => b.type)).toEqual(['heading', 'ul', 'ol', 'paragraph']);
		expect(blocks[3]).toEqual({ type: 'paragraph', lines: [[{ type: 'text', text: '1行目' }], [{ type: 'text', text: '2行目' }]] });
	});

	it('箇条書きと文が混ざったまとまりは段落にする', () => {
		expect(parseMarkdown('説明\n- a')[0].type).toBe('paragraph');
	});
});
