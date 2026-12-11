import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';
import { SCREEN_SIZE, screenSrc } from './screens';

/** 実際の画面: iPhone の枠に入れて横に並べ、指で送って見る */
export const Gallery = () => {
	const t = useDict().gallery;
	return (
		<section aria-labelledby="screens">
			<SectionHead id="screens" title={t.title}>{t.lead}</SectionHead>
			<ol className="gallery">
				{t.screens.map((s) => (
					<li key={s.screen}>
						<figure>
							<div className="phone"><img src={screenSrc(s.screen)} alt="" {...SCREEN_SIZE} loading="lazy" /></div>
							<figcaption>{s.caption}</figcaption>
						</figure>
					</li>
				))}
			</ol>
		</section>
	);
};
