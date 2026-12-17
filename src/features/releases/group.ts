import type { MajorGroup, ReleaseNote } from './types';

/** 記事へのリンク(#v1.2)。サイト・CMS で同じ形を使う */
export const noteAnchor = (version: string) => `v${version}`;
/** 系へのリンク(#major-1) */
export const majorAnchor = (major: number) => `major-${major}`;

const newer = (a: ReleaseNote, b: ReleaseNote) => b.major - a.major || b.minor - a.minor || b.patch - a.patch;

/** 系(メジャー)ごとにまとめる。API の並びに頼らず、ここでも新しい版から並べる */
export const groupByMajor = (notes: ReleaseNote[]): MajorGroup[] => {
	const groups = new Map<number, ReleaseNote[]>();
	[...notes].sort(newer).forEach((n) => groups.set(n.major, [...(groups.get(n.major) ?? []), n]));
	return [...groups.entries()].map(([major, items]) => ({ major, notes: items }));
};

/**
 * 最初から開いておくもの。いちばん新しい版と、その系だけ。
 * 記事へのリンク(#v1.2)で来たときは、その版とその系も開く
 */
export const initiallyOpen = (groups: MajorGroup[], hash: string): Set<string> => {
	const open = new Set<string>();
	const latest = groups[0]?.notes[0];
	if (latest) open.add(majorAnchor(latest.major)).add(noteAnchor(latest.version));
	const linked = groups.flatMap((g) => g.notes).find((n) => noteAnchor(n.version) === hash);
	if (linked) open.add(majorAnchor(linked.major)).add(noteAnchor(linked.version));
	return open;
};
