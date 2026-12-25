import { use, useEffect, useEffectEvent, useState } from 'react';
import { PageDataContext } from '@/pageData';
import { helpApiBase, type Lang } from '@/site';
import { fetchReleaseNotes } from './api';
import { groupByMajor } from './group';
import type { MajorGroup } from './types';

export type ReleaseNotesState =
	| { status: 'loading' }
	| { status: 'ready'; groups: MajorGroup[] }
	| { status: 'failed' };

/**
 * バージョンごとの記事を読み、系ごとにまとめる。HTML に入っている記事(ビルド時のもの)があればすぐ出し、
 * そのあと最新のものに入れ替える。出すものが変わったときに onLoaded に渡す(開いておくものを決めるため)
 */
export const useReleaseNotes = (lang: Lang, onLoaded: (groups: MajorGroup[]) => void) => {
	const initial = use(PageDataContext).notes;
	const [state, setState] = useState<ReleaseNotesState>(() => (initial ? { status: 'ready', groups: groupByMajor(initial) } : { status: 'loading' }));
	const loaded = useEffectEvent(onLoaded);

	useEffect(() => {
		const ctrl = new AbortController();
		if (initial) loaded(groupByMajor(initial));
		fetchReleaseNotes(lang, helpApiBase(location.hostname), ctrl.signal)
			.then((notes) => {
				if (initial && JSON.stringify(notes) === JSON.stringify(initial)) return;
				const groups = groupByMajor(notes);
				setState({ status: 'ready', groups });
				loaded(groups);
			})
			// 読めなくても、HTML に入っている記事があればそのまま出しておく
			.catch(() => { if (!ctrl.signal.aborted && !initial) setState({ status: 'failed' }); });
		return () => ctrl.abort();
	}, [lang, initial]);

	return state;
};
