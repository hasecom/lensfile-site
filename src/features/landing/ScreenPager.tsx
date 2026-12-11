import { useDict } from '@/i18n';
import { SCREEN_SIZE, screenSrc } from './screens';
import { useFadingCaption, usePager } from './usePager';

/** 1枚の状態。CSS(.card.is-*)で、右から入って左へ抜ける横スワイプの動きにする */
const cardClass = (i: number, current: number, previous: number) => {
	if (i === current) return 'card is-current';
	if (i === previous) return 'card is-leaving';
	return 'card is-waiting';
};

/** 最初の画面の右: iPhone の枠の中で、実際の画面をアプリで横にスワイプしたときのように1枚ずつ送る */
export const ScreenPager = () => {
	const t = useDict();
	const slides = t.hero.pager;
	const { current, previous } = usePager(slides.length);
	const caption = useFadingCaption(slides[current].caption);

	return (
		<figure className="pager" aria-label={t.hero.pagerLabel}>
			<div className="phone">
				<ol className="cards">
					{slides.map((s, i) => (
						<li key={s.screen} className={cardClass(i, current, previous)} aria-hidden={i !== current}>
							<img src={screenSrc(s.screen)} alt={s.caption} {...SCREEN_SIZE} loading={i === 0 ? undefined : 'lazy'} />
						</li>
					))}
				</ol>
			</div>
			<figcaption aria-hidden="true" style={caption.hidden ? { opacity: 0 } : undefined}>{caption.text}</figcaption>
		</figure>
	);
};
