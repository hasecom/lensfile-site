/**
 * ヘルプの本文(Markdown)を読む。CMS で書いたものなので HTML は通さず、使う書式だけを拾う。
 * - ブロック: 段落(改行は <br>)・見出し(##〜####、h4 で出す)・箇条書き(- *)・番号付き(1.)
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

const BULLET = /^\s*[-*]\s+/;
const NUMBER = /^\s*\d+\.\s+/;

export const parseMarkdown = (src: string): Block[] =>
	src.replace(/\r\n?/g, '\n').split(/\n{2,}/).filter((b) => b.trim() !== '').map((block): Block => {
		const lines = block.split('\n');
		const heading = block.match(/^#{2,4}\s+(.+)$/);
		if (heading && lines.length === 1) return { type: 'heading', content: parseInline(heading[1]) };
		if (lines.every((l) => BULLET.test(l))) return { type: 'ul', items: lines.map((l) => parseInline(l.replace(BULLET, ''))) };
		if (lines.every((l) => NUMBER.test(l))) return { type: 'ol', items: lines.map((l) => parseInline(l.replace(NUMBER, ''))) };
		return { type: 'paragraph', lines: lines.map(parseInline) };
	});
