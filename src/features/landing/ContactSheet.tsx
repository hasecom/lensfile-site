import { useEffect, useRef, type CSSProperties } from 'react';
import { useDict } from '@/i18n';

/** 並べるファイルの種類。写真は CSS で描いた絵(アプリの見本の写真と同じ色合い)、ほかは拡張子の札 */
const ART = ['checker', 'sunset', 'forest', 'night', 'lavender', 'lemon', 'sea', 'dusk'] as const;
type Kind = (typeof ART)[number] | 'md' | 'pdf' | 'zip';

const COLS = 10;
const ROWS = 5;
/** なぞって選んだように、チェックが順に付くファイル(行・列) */
const SWEEP: [number, number][] = [[1, 5], [1, 6], [2, 6], [2, 7], [3, 7], [3, 8], [2, 8], [1, 8]];
/** レンズの倍率 */
const ZOOM = 1.9;

type Tile = { kind: Kind; name: string; size: string; row: number; col: number; pick: number };

/** 毎回同じ並びにする(書き出した HTML とブラウザで食い違わないよう、乱数は使わない) */
const buildTiles = (photo: string, files: string[]): Tile[] => {
	const tiles: Tile[] = [];
	let n = 1;
	for (let row = 0; row < ROWS; row++) {
		for (let col = 0; col < COLS; col++) {
			const i = row * COLS + col;
			const file = i % 7 === 3 ? files[(i / 7) % files.length | 0] : undefined;
			const kind: Kind = file ? (file.split('.').pop() as Kind) : ART[(i * 5 + row) % ART.length];
			const name = file ?? `${photo}_${String(n++).padStart(3, '0')}.jpg`;
			const size = `${(37 * i + 61) % 380 + 40} KB`;
			const pick = SWEEP.findIndex(([r, c]) => r === row && c === col);
			tiles.push({ kind, name, size, row, col, pick });
		}
	}
	return tiles;
};

const Grid = ({ tiles }: { tiles: Tile[] }) => (
	<ol className="sheet-grid">
		{tiles.map((t) => (
			<li
				key={`${t.row}-${t.col}`}
				className={`tile${t.pick >= 0 ? ' is-picked' : ''}`}
				style={{ '--d': t.row + t.col, '--p': t.pick } as CSSProperties}
			>
				<span className={`thumb t-${t.kind}`}>{['md', 'pdf', 'zip'].includes(t.kind) && <b>{t.kind.toUpperCase()}</b>}</span>
				<span className="tile-name">{t.name}</span>
				<span className="tile-size">{t.size}</span>
			</li>
		))}
	</ol>
);

/**
 * 最初の画面の後ろ: フォルダのグリッド表示のようにファイルを並べ、その上をレンズが漂う。
 * レンズの中には同じ並びを大きくしたものを、レンズの位置に合わせてずらして入れる(読み上げには出さない飾り)。
 * レンズはひとりでに漂い、指やマウスを動かすとそちらへ寄る。動きを減らす設定では止めたまま
 */
export const ContactSheet = () => {
	const t = useDict().hero.sheet;
	const tiles = buildTiles(t.photo, t.files);
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const sheet = ref.current;
		if (!sheet) return;
		const size = () => {
			sheet.style.setProperty('--sw', `${sheet.clientWidth}px`);
			sheet.style.setProperty('--sh', `${sheet.clientHeight}px`);
		};
		size();
		const resize = new ResizeObserver(size);
		resize.observe(sheet);

		const place = (x: number, y: number) => {
			sheet.style.setProperty('--x', `${x}px`);
			sheet.style.setProperty('--y', `${y}px`);
		};
		/** ひとりでに漂う道筋(右寄りを、ゆっくり8の字に) */
		const drift = (ms: number) => {
			const w = sheet.clientWidth, h = sheet.clientHeight;
			const wide = w > 760;
			return {
				x: w * ((wide ? 0.69 : 0.5) + (wide ? 0.14 : 0.28) * Math.sin(ms / 4300)),
				y: h * (0.45 + 0.28 * Math.sin(ms / 3100 + 1)),
			};
		};

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
		if (reduce.matches) {
			const p = drift(0);
			place(p.x, p.y);
			return () => resize.disconnect();
		}

		let frame = 0;
		let visible = true;
		let pointer: { x: number; y: number; at: number } | null = null;
		const pos = drift(0);
		const tick = (ms: number) => {
			const goal = pointer && ms - pointer.at < 2500 ? pointer : drift(ms);
			pos.x += (goal.x - pos.x) * 0.08;
			pos.y += (goal.y - pos.y) * 0.08;
			place(pos.x, pos.y);
			frame = visible ? requestAnimationFrame(tick) : 0;
		};
		const start = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick); };
		const stop = () => { cancelAnimationFrame(frame); frame = 0; };

		const onMove = (e: PointerEvent) => {
			const r = sheet.getBoundingClientRect();
			// 広い画面では、見出しの紙の上(左)まではレンズを寄せない
			const left = r.width > 760 ? r.width * 0.5 : 0;
			pointer = { x: Math.max(left, e.clientX - r.left), y: e.clientY - r.top, at: performance.now() };
		};
		const hero = sheet.closest('.hero') ?? sheet;
		hero.addEventListener('pointermove', onMove as EventListener);
		const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else stop(); });
		seen.observe(sheet);
		const onVisibility = () => (document.hidden ? stop() : start());
		document.addEventListener('visibilitychange', onVisibility);
		start();

		return () => {
			stop();
			resize.disconnect();
			seen.disconnect();
			hero.removeEventListener('pointermove', onMove as EventListener);
			document.removeEventListener('visibilitychange', onVisibility);
		};
	}, []);

	return (
		<div className="sheet" ref={ref} aria-hidden="true" style={{ '--zoom': ZOOM } as CSSProperties}>
			<Grid tiles={tiles} />
			<div className="lens">
				<div className="lens-glass"><div className="lens-view"><Grid tiles={tiles} /></div></div>
			</div>
		</div>
	);
};
