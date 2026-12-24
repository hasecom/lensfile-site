import { useRef, useState, type KeyboardEvent } from 'react';
import { useDict } from '@/i18n';
import { Icon } from '@/components/Icon';
import { SectionHead } from './SectionHead';

/**
 * 見る、整える、失わない、守る: フォルダの見出しのようなタブで1つずつ切り替える。
 * 中身はすべて HTML に書き出し(検索にも載る)、選んでいないものは hidden にする
 */
export const Features = () => {
	const t = useDict().features;
	const [current, setCurrent] = useState(0);
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);

	/** 左右の矢印・Home・End でタブを移る(WAI-ARIA のタブの作法) */
	const onKeyDown = (e: KeyboardEvent) => {
		const last = t.groups.length - 1;
		const next = { ArrowRight: current === last ? 0 : current + 1, ArrowLeft: current === 0 ? last : current - 1, Home: 0, End: last }[e.key];
		if (next === undefined) return;
		e.preventDefault();
		setCurrent(next);
		tabs.current[next]?.focus();
	};

	return (
		<section aria-labelledby="features">
			<SectionHead id="features" title={t.title}>{t.lead}</SectionHead>
			<div className="folder">
				<div className="folder-tabs" role="tablist" aria-label={t.title} onKeyDown={onKeyDown}>
					{t.groups.map((g, i) => (
						<button
							key={g.title} ref={(el) => { tabs.current[i] = el; }}
							type="button" role="tab" id={`ft-${i}`} aria-controls={`fp-${i}`}
							aria-selected={i === current} tabIndex={i === current ? 0 : -1}
							onClick={() => setCurrent(i)}
						><Icon name={g.icon} />{g.title}</button>
					))}
				</div>
				{t.groups.map((g, i) => (
					<div key={g.title} className="folder-sheet" role="tabpanel" id={`fp-${i}`} aria-labelledby={`ft-${i}`} hidden={i !== current}>
						<ul>{g.items.map((item) => <li key={item}>{item}</li>)}</ul>
					</div>
				))}
			</div>
		</section>
	);
};
