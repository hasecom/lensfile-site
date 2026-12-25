/**
 * ヘルプの本文(Markdown)を読む。CMS で書いたものなので HTML は通さず、使う書式だけを拾う。
 * - ブロック: 段落(改行は <br>)・見出し(##〜####、h4 で出す)・箇条書き(- *)・番号付き(1.)・画像(1行に ![説明](https://...) だけ。手元の API の http も通す)
 * - 行の中: **太字**・`コード`・[文字](https://...)
 */

export type Inline =
	| { type: 'text'; text: string }
	| { type: 'strong'; text: string }
	| { type: 'code'; text: string }
	| { type: 'link'; text: string; href: string };

export type Block =
	| { type: 'heading'; content: Inline[] }
	| { type: 'ul' | 'ol'; items: Inline[][] }
	| { type: 'images'; images: { src: string; alt: string }[] }
	| { type: 'paragraph'; lines: Inline[][] };

const INLINE = /\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g;

export const parseInline = (src: string): Inline[] => {
	const out: Inline[] = [];
	let last = 0;
	for (const m of src.matchAll(INLINE)) {
		if (m.index > last) out.push({ type: 'text', text: src.slice(last, m.index) });
		if (m[1] !== undefined) out.push({ type: 'strong', text: m[1] });
		else if (m[2] !== undefined) out.push({ type: 'code', text: m[2] });
		else out.push({ type: 'link', text: m[3], href: m[4] });
		last = m.index + m[0].length;
	}
	if (last < src.length) out.push({ type: 'text', text: src.slice(last) });
	return out;
};

const inlineText = (nodes: Inline[]) => nodes.map((n) => n.text).join('');

/** 書式を外した本文。見出しと画像は除く(検索の結果に出す説明・ヘルプの検索の抜き書きに使う) */
export const plainText = (src: string) => parseMarkdown(src).flatMap((b) => {
	switch (b.type) {
		case 'paragraph': return b.lines.map(inlineText);
		case 'ul': case 'ol': return b.items.map(inlineText);
		default: return [];
	}
}).join(' ');

const BULLET = /^\s*[-*]\s+/;
const IMAGE = /^\s*!\[([^\]]*)\]\((https?:\/\/[^\s)]+)\)\s*$/;
const NUMBER = /^\s*\d+\.\s+/;

export const parseMarkdown = (src: string): Block[] =>
	// 見出しのすぐ下に空行なしで続けて書いても、見出しは1つのまとまりにする
	src.replace(/\r\n?/g, '\n').replace(/^(#{2,4}\s+.+)$/gm, '\n$1\n').split(/\n{2,}/).map((b) => b.replace(/^\n+|\n+$/g, '')).filter((b) => b.trim() !== '').map((block): Block => {
		const lines = block.split('\n');
		const heading = block.match(/^#{2,4}\s+(.+)$/);
		if (heading && lines.length === 1) return { type: 'heading', content: parseInline(heading[1]) };
		if (lines.every((l) => IMAGE.test(l))) {
			return { type: 'images', images: lines.map((l) => { const m = l.match(IMAGE)!; return { src: m[2], alt: m[1] }; }) };
		}
		if (lines.every((l) => BULLET.test(l))) return { type: 'ul', items: lines.map((l) => parseInline(l.replace(BULLET, ''))) };
		if (lines.every((l) => NUMBER.test(l))) return { type: 'ol', items: lines.map((l) => parseInline(l.replace(NUMBER, ''))) };
		return { type: 'paragraph', lines: lines.map(parseInline) };
	});
