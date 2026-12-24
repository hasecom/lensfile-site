import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';
import { ShotImage } from './ShotImage';

/** App Store の画像: 藍の帯に横一列に並べ、指で送って見る(1枚目と2枚目は隙間なく並べて1台の iPhone にする) */
export const Gallery = () => {
	const t = useDict().gallery;
	return (
		<section aria-labelledby="screens" className="reel">
			<div className="wrap"><SectionHead id="screens" title={t.title}>{t.lead}</SectionHead></div>
			<ol className="reel-track">
				{t.screens.map((s) => (
					<li key={s.store}>
						<figure>
							<ShotImage shot={s} alt="" />
							<figcaption>{s.caption}</figcaption>
						</figure>
					</li>
				))}
			</ol>
		</section>
	);
};
