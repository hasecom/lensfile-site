import { use, useEffect, useEffectEvent, useState } from 'react';
import { PageDataContext } from '@/pageData';
import { helpApiBase, type Lang } from '@/site';
import { articleAnchor, fetchHelp } from './api';
import type { HelpCategory } from './types';

export type HelpState =
	| { status: 'loading' }
	| { status: 'ready'; categories: HelpCategory[] }
	| { status: 'failed' };

/**
 * ヘルプを読む。HTML に入っている記事(ビルド時のもの)があればすぐ出し、そのあと最新のものに入れ替える。
 * 記事へのリンク(#カテゴリ--記事)で来ていて、その記事があれば、onLinked に一度だけその記事の名前を渡す
 */
export const useHelp = (lang: Lang, onLinked: (anchor: string) => void) => {
	const initial = use(PageDataContext).help;
	const [state, setState] = useState<HelpState>(initial ? { status: 'ready', categories: initial } : { status: 'loading' });
	const linked = useEffectEvent(onLinked);

	useEffect(() => {
		const ctrl = new AbortController();
		const hash = decodeURIComponent(location.hash.slice(1));
		const has = (categories: HelpCategory[]) => categories.some((c) => c.articles.some((a) => articleAnchor(c.slug, a.slug) === hash));
		const linkedNow = initial !== undefined && has(initial);
		if (linkedNow) linked(hash);
		fetchHelp(lang, helpApiBase(location.hostname), ctrl.signal)
			.then((categories) => {
				setState({ status: 'ready', categories });
				if (!linkedNow && has(categories)) linked(hash);
			})
			// 読めなくても、HTML に入っている記事があればそのまま出しておく
			.catch(() => { if (!ctrl.signal.aborted && !initial) setState({ status: 'failed' }); });
		return () => ctrl.abort();
	}, [lang, initial]);

	return state;
};
