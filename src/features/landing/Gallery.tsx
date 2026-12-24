import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';
import { ShotImage } from './ShotImage';

/** App Store の画像: 横に並べて、指で送って見る(1枚目と2枚目で1台の iPhone になる) */
export const Gallery = () => {
	const t = useDict().gallery;
	return (
		<section aria-labelledby="screens">
			<SectionHead id="screens" title={t.title}>{t.lead}</SectionHead>
			<ol className="gallery">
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
