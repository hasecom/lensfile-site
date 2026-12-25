import { use, useEffect, useState } from 'react';
import { PageDataContext } from '@/pageData';
import { helpApiBase, type Lang } from '@/site';
import { fetchHelp } from './api';
import type { HelpCategory } from './types';

export type HelpState =
	| { status: 'loading' }
	| { status: 'ready'; categories: HelpCategory[] }
	| { status: 'failed' };

/** ヘルプを読む。HTML に入っている記事(ビルド時のもの)があればすぐ出し、そのあと最新のものに入れ替える */
export const useHelp = (lang: Lang) => {
	const initial = use(PageDataContext).help;
	const [state, setState] = useState<HelpState>(initial ? { status: 'ready', categories: initial } : { status: 'loading' });

	useEffect(() => {
		const ctrl = new AbortController();
		fetchHelp(lang, helpApiBase(location.hostname), ctrl.signal)
			.then((categories) => setState({ status: 'ready', categories }))
			// 読めなくても、HTML に入っている記事があればそのまま出しておく
			.catch(() => { if (!ctrl.signal.aborted && !initial) setState({ status: 'failed' }); });
		return () => ctrl.abort();
	}, [lang, initial]);

	return state;
};
