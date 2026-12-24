import { useEffect, useRef, useState } from 'react';
import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';
import { ShotImage } from './ShotImage';
import { shotKey } from './screens';

/**
 * 注目の機能: 右に機能を1つずつ縦に並べ、読んでいる機能の画面を左に出す(広い画面では左が止まったまま入れ替わる)。
 * 足すときは i18n の highlights.items に1件足すだけ(画面の写真は public/assets/screens/、App Store の画像は public/assets/store/)。
 * それぞれの機能は id="hl-{id}" なので、/#hl-{id} で直接指せる。狭い画面では、画面を機能ごとに本文の上に出す
 */
export const Highlights = () => {
	const d = useDict();
	const t = d.highlights;
	const [current, setCurrent] = useState(0);
	const stories = useRef<(HTMLElement | null)[]>([]);

	/** 画面の真ん中の帯にかかっている機能を、いま読んでいる機能にする */
	useEffect(() => {
		const seen = new IntersectionObserver((entries) => {
			for (const e of entries) {
				if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.index));
			}
		}, { rootMargin: '-45% 0px -45% 0px' });
		stories.current.forEach((el) => el && seen.observe(el));
		return () => seen.disconnect();
	}, [t.items]);

	return (
		<section aria-labelledby="highlights" className="hl">
			<SectionHead id="highlights" title={t.title}>{t.lead}</SectionHead>
			<div className="hl-scroll">
				<div className="hl-stage" aria-hidden="true">
					{t.items.map((h, i) => (
						<div key={h.id} className={`hl-frame${i === current ? ' is-current' : ''}${i < current ? ' is-past' : ''}`}>
							{h.screens.map((s) => <ShotImage key={shotKey(s)} shot={s} alt="" />)}
						</div>
					))}
				</div>
				<div className="hl-stories">
					{t.items.map((h, i) => (
						<article
							key={h.id} id={`hl-${h.id}`} data-index={i}
							ref={(el) => { stories.current[i] = el; }}
							className={`hl-story${i === current ? ' is-current' : ''}`}
						>
							<div className="hl-inline">
								{h.screens.map((s) => <ShotImage key={shotKey(s)} shot={s} alt={s.alt} />)}
							</div>
							{h.pro && <span className="pro">{d.spec.pro}</span>}
							<h3>{h.title}</h3>
							<p>{h.body}</p>
							<ul>{h.points.map((p) => <li key={p}>{p}</li>)}</ul>
							{h.note && <p className="hl-note">{h.note}</p>}
						</article>
					))}
				</div>
			</div>
		</section>
	);
};
