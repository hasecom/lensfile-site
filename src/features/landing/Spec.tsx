import { useDict } from '@/i18n';
import type { SpecItem } from '@/i18n/types';
import { SectionHead } from './SectionHead';

const Pro = () => <span className="pro">{useDict().spec.pro}</span>;

const Item = ({ item }: { item: SpecItem }) => (
	typeof item === 'string' ? <li>{item}</li> : <li>{item.text} <Pro /></li>
);

const itemKey = (item: SpecItem) => (typeof item === 'string' ? item : item.text);

/** できること: アプリの一覧のように、分類ごとに行で並べる。プレミアムのものには印を付ける */
export const Spec = () => {
	const t = useDict().spec;
	return (
		<section aria-labelledby="all">
			<SectionHead id="all" title={t.title}>{t.leadBefore}<Pro />{t.leadAfter}</SectionHead>
			<div className="spec">
				{t.groups.map((g) => (
					<div className="spec-group" key={g.title}>
						<h3>{g.title}</h3>
						<ul>{g.items.map((item) => <Item key={itemKey(item)} item={item} />)}</ul>
					</div>
				))}
			</div>
		</section>
	);
};
