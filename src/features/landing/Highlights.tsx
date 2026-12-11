import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';
import { SCREEN_SIZE, screenSrc } from './screens';

/**
 * 注目の機能: タブで1つずつ切り替えて見せる。機能が増えても欄の長さは変わらない。
 * 足すときは i18n の highlights.items に1件足すだけ(画面の写真は public/assets/screens/)。
 * パネルはすべて HTML に書き出し(検索にも載る)、見えていないものは inert にして重ねておく
 */
export const Highlights = () => {
	const d = useDict();
	const t = d.highlights;
	const [current, setCurrent] = useState(0);
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);

	/** #hl-{id} で開かれたら、その機能のタブにする(ほかのページやヘルプから直接指せる) */
	useEffect(() => {
		const fromHash = () => {
			const i = t.items.findIndex((h) => `#hl-${h.id}` === window.location.hash);
			if (i >= 0) setCurrent(i);
		};
		fromHash();
		window.addEventListener('hashchange', fromHash);
		return () => window.removeEventListener('hashchange', fromHash);
	}, [t.items]);

	/** 左右の矢印・Home・End でタブを移る(WAI-ARIA のタブの作法) */
	const onKeyDown = (e: KeyboardEvent) => {
		const last = t.items.length - 1;
		const next = { ArrowRight: current === last ? 0 : current + 1, ArrowLeft: current === 0 ? last : current - 1, Home: 0, End: last }[e.key];
		if (next === undefined) return;
		e.preventDefault();
		setCurrent(next);
		tabs.current[next]?.focus();
	};

	return (
		<section aria-labelledby="highlights">
			<SectionHead id="highlights" title={t.title}>{t.lead}</SectionHead>
			<div className="hl-tabs" role="tablist" aria-label={t.title} onKeyDown={onKeyDown}>
				{t.items.map((h, i) => (
					<button
						key={h.id} ref={(el) => { tabs.current[i] = el; }}
						type="button" role="tab" id={`hl-tab-${h.id}`} aria-controls={`hl-${h.id}`}
						aria-selected={i === current} tabIndex={i === current ? 0 : -1}
						onClick={() => setCurrent(i)}
					>{h.tab}</button>
				))}
			</div>
			<div className="hl-panels">
				{t.items.map((h, i) => (
					<article
						key={h.id} id={`hl-${h.id}`} role="tabpanel" aria-labelledby={`hl-tab-${h.id}`}
						className={i === current ? 'hl-panel is-current' : 'hl-panel'} inert={i !== current}
					>
						<div className="hl-phones">
							{h.screens.map((s) => (
								<div className="phone" key={s.screen}><img src={screenSrc(s.screen)} alt={s.alt} {...SCREEN_SIZE} loading="lazy" /></div>
							))}
						</div>
						<div className="hl-body">
							{h.pro && <span className="pro">{d.spec.pro}</span>}
							<h3>{h.title}</h3>
							<p>{h.body}</p>
							<ul>{h.points.map((p) => <li key={p}>{p}</li>)}</ul>
							{h.note && <p className="hl-note">{h.note}</p>}
						</div>
					</article>
				))}
			</div>
		</section>
	);
};
