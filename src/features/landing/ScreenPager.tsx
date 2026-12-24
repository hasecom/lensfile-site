import { useDict, useLang } from '@/i18n';
import { SCREEN_SIZE, storeSrc } from './screens';
import { useFadingCaption, usePager } from './usePager';

/** 1枚の状態。CSS(.card.is-*)で、右から入って左へ抜ける横スワイプの動きにする */
const cardClass = (i: number, current: number, previous: number) => {
	if (i === current) return 'card is-current';
	if (i === previous) return 'card is-leaving';
	return 'card is-waiting';
};

/** 最初の画面の右: App Store の画像を、アプリで横にスワイプしたときのように1枚ずつ送る(画像に iPhone の枠が描いてあるので枠には入れない) */
export const ScreenPager = () => {
	const t = useDict();
	const lang = useLang();
	const slides = t.hero.pager;
	const { current, previous } = usePager(slides.length);
	const caption = useFadingCaption(slides[current].caption);

	return (
		<figure className="pager" aria-label={t.hero.pagerLabel}>
			<div className="shot">
				<ol className="cards">
					{slides.map((s, i) => (
						<li key={s.store} className={cardClass(i, current, previous)} aria-hidden={i !== current}>
							<img src={storeSrc(lang, s.store)} alt={s.caption} {...SCREEN_SIZE} loading={i === 0 ? undefined : 'lazy'} />
						</li>
					))}
				</ol>
			</div>
			<figcaption aria-hidden="true" style={caption.hidden ? { opacity: 0 } : undefined}>{caption.text}</figcaption>
		</figure>
	);
};
