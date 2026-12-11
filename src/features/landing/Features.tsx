import { useDict } from '@/i18n';
import { Icon } from '@/components/Icon';
import { SectionHead } from './SectionHead';

/** 見る、整える、失わない、守る */
export const Features = () => {
	const t = useDict().features;
	return (
		<section aria-labelledby="features">
			<SectionHead id="features" title={t.title}>{t.lead}</SectionHead>
			<div className="groups">
				{t.groups.map((g) => (
					<article className="group" key={g.title}>
						<h3><Icon name={g.icon} />{g.title}</h3>
						<ul>{g.items.map((item) => <li key={item}>{item}</li>)}</ul>
					</article>
				))}
			</div>
		</section>
	);
};
