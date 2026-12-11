import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';

/** 無料とプレミアム(買い切り) */
export const Plans = () => {
	const t = useDict().plans;
	return (
		<section aria-labelledby="plans">
			<SectionHead id="plans" title={t.title}>{t.lead}</SectionHead>
			<div className="plans">
				<article className="plan free">
					<h3>{t.free.name}</h3>
					<p className="price">{t.free.price}</p>
					<ul>{t.free.items.map((item) => <li key={item}>{item}</li>)}</ul>
				</article>
				<article className="plan premium">
					<h3>{t.premium.name}</h3>
					<p className="price">{t.premium.price}<small>{t.premium.note}</small></p>
					<ul>{t.premium.items.map((item) => <li key={item}>{item}</li>)}</ul>
				</article>
			</div>
		</section>
	);
};
