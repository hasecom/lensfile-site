import { useEffect, useState } from 'react';

/** 次の画面へ送るまでの時間 */
const INTERVAL_MS = 3600;
/** 開いた直後は見出しが出るのを待ってから送り始める */
const FIRST_DELAY_MS = 1600;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)');

/**
 * count 枚を1枚ずつ順に送る。動きを減らす設定の人と、タブが見えていないあいだは送らない。
 * current がいま見せている番号、previous が直前に見せていた番号(横へ抜けていく1枚)
 */
export const usePager = (count: number) => {
	const [state, setState] = useState({ current: 0, previous: 0 });

	useEffect(() => {
		if (count < 2) return;
		const reduce = prefersReducedMotion();
		let timer: number | undefined;
		const stop = () => { window.clearInterval(timer); timer = undefined; };
		const start = () => {
			stop();
			if (reduce.matches || document.hidden) return;
			timer = window.setInterval(() => setState((s) => ({ current: (s.current + 1) % count, previous: s.current })), INTERVAL_MS);
		};
		const onVisibility = () => (document.hidden ? stop() : start());

		const first = window.setTimeout(start, FIRST_DELAY_MS);
		reduce.addEventListener('change', start);
		document.addEventListener('visibilitychange', onVisibility);
		return () => {
			window.clearTimeout(first);
			stop();
			reduce.removeEventListener('change', start);
			document.removeEventListener('visibilitychange', onVisibility);
		};
	}, [count]);

	return state;
};

/** 下の説明は、いったん消してから書き換えて出す(CSS の transition: opacity と合わせる) */
const CAPTION_FADE_MS = 300;

export const useFadingCaption = (text: string) => {
	const [shownText, setShownText] = useState(text);
	// 新しい説明が来たら、書き換えるまでのあいだは消しておく
	const hidden = text !== shownText;

	useEffect(() => {
		if (!hidden) return;
		const t = window.setTimeout(() => setShownText(text), CAPTION_FADE_MS);
		return () => window.clearTimeout(t);
	}, [text, hidden]);

	return { text: shownText, hidden };
};
