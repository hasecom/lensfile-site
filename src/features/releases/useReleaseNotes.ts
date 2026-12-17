import { useEffect, useEffectEvent, useState } from 'react';
import type { Lang } from '@/site';
import { fetchReleaseNotes } from './api';
import { groupByMajor } from './group';
import type { MajorGroup } from './types';

export type ReleaseNotesState =
	| { status: 'loading' }
	| { status: 'ready'; groups: MajorGroup[] }
	| { status: 'failed' };

/** バージョンごとの記事を読み、系ごとにまとめる。読めたところで onLoaded に渡す(開いておくものを決めるため) */
export const useReleaseNotes = (lang: Lang, onLoaded: (groups: MajorGroup[]) => void) => {
	const [state, setState] = useState<ReleaseNotesState>({ status: 'loading' });
	const loaded = useEffectEvent(onLoaded);

	useEffect(() => {
		const ctrl = new AbortController();
		fetchReleaseNotes(lang, ctrl.signal)
			.then((notes) => {
				const groups = groupByMajor(notes);
				setState({ status: 'ready', groups });
				loaded(groups);
			})
			.catch(() => { if (!ctrl.signal.aborted) setState({ status: 'failed' }); });
		return () => ctrl.abort();
	}, [lang]);

	return state;
};
