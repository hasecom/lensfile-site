import { describe, expect, it } from 'vitest';
import { groupByMajor, initiallyOpen } from './group';
import type { ReleaseNote } from './types';

const note = (version: string): ReleaseNote => {
	const [major, minor, patch = 0] = version.split('.').map(Number);
	return { version, major, minor, patch, title: null, body: '', released_on: null, updated_at: null };
};

describe('groupByMajor', () => {
	it('系ごとに、新しい系・新しい版から並べる(1.10 は 1.9 より新しい)', () => {
		const groups = groupByMajor(['1.9', '2.0', '1.10', '1.10.1', '2.1'].map(note));
		expect(groups.map((g) => [g.major, g.notes.map((n) => n.version)])).toEqual([
			[2, ['2.1', '2.0']],
			[1, ['1.10.1', '1.10', '1.9']],
		]);
	});

	it('記事がなければ空', () => {
		expect(groupByMajor([])).toEqual([]);
	});
});

describe('initiallyOpen', () => {
	const groups = groupByMajor(['1.0', '1.1', '2.0', '2.1'].map(note));

	it('いちばん新しい版とその系だけを開く', () => {
		expect([...initiallyOpen(groups, '')]).toEqual(['major-2', 'v2.1']);
	});

	it('記事へのリンクで来たら、その版と系も開く', () => {
		expect([...initiallyOpen(groups, 'v1.0')].sort()).toEqual(['major-1', 'major-2', 'v1.0', 'v2.1']);
		expect([...initiallyOpen(groups, 'v9.9')]).toEqual(['major-2', 'v2.1']);
	});

	it('記事がなければ何も開かない', () => {
		expect(initiallyOpen([], '').size).toBe(0);
	});
});
