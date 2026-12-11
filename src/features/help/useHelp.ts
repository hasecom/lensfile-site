import { useEffect, useEffectEvent, useState } from 'react';
import type { Lang } from '@/site';
import { articleAnchor, fetchHelp } from './api';
import type { HelpCategory } from './types';

export type HelpState =
	| { status: 'loading' }
	| { status: 'ready'; categories: HelpCategory[] }
	| { status: 'failed' };

/**
 * ヘルプを読む。記事へのリンク(#カテゴリ--記事)で来ていて、その記事があれば、
 * 読めたところで onLinked にその記事の名前を渡す
 */
export const useHelp = (lang: Lang, onLinked: (anchor: string) => void) => {
	const [state, setState] = useState<HelpState>({ status: 'loading' });
	const linked = useEffectEvent(onLinked);

	useEffect(() => {
		const ctrl = new AbortController();
		fetchHelp(lang, ctrl.signal)
			.then((categories) => {
				setState({ status: 'ready', categories });
				const hash = decodeURIComponent(location.hash.slice(1));
				const exists = categories.some((c) => c.articles.some((a) => articleAnchor(c.slug, a.slug) === hash));
				if (exists) linked(hash);
			})
			.catch(() => { if (!ctrl.signal.aborted) setState({ status: 'failed' }); });
		return () => ctrl.abort();
	}, [lang]);

	return state;
};
