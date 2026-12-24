import { useDict } from '@/i18n';
import { StoreBadge } from '@/components/StoreBadge';
import type { PlanCell } from '@/i18n/types';
import { SectionHead } from './SectionHead';

/** 比べる表の1マス: true は使える、false は使えない、文字はそのまま(「3つまで」など) */
const Cell = ({ value, yes, no }: { value: PlanCell; yes: string; no: string }) => {
	if (value === true) return <span className="mark yes" role="img" aria-label={yes} />;
	if (value === false) return <span className="mark no" role="img" aria-label={no} />;
	return <span className="cell-text">{value}</span>;
};

/** 無料とプレミアム(買い切り): 2枚の札で要点。1つずつ比べる表は、開いたときだけ出す */
export const Plans = () => {
	const t = useDict().plans;
	return (
		<section aria-labelledby="plans">
			<SectionHead id="plans" title={t.title}>{t.lead}</SectionHead>
			<div className="plans">
				<article className="plan free">
					<h3>{t.free.name}</h3>
					<p className="price">{t.free.price}</p>
					<p className="plan-tagline">{t.free.tagline}</p>
					<ul>{t.free.items.map((item) => <li key={item}>{item}</li>)}</ul>
				</article>
				<article className="plan premium">
					<h3>{t.premium.name}</h3>
					<p className="price">{t.premium.price}<small>{t.premium.note}</small></p>
					<p className="plan-tagline">{t.premium.tagline}</p>
					<ul>{t.premium.items.map((item) => <li key={item}>{item}</li>)}</ul>
				</article>
			</div>

			<details className="compare">
				<summary>{t.compare.title}<span className="chev" aria-hidden="true" /></summary>
				<table>
					<thead>
						<tr><td /><th scope="col">{t.free.name}</th><th scope="col" className="is-premium">{t.premium.name}</th></tr>
					</thead>
					<tbody>
						{t.compare.rows.map((r) => (
							<tr key={r.label}>
								<th scope="row">{r.label}</th>
								<td><Cell value={r.free} yes={t.compare.yes} no={t.compare.no} /></td>
								<td className="is-premium"><Cell value={r.premium} yes={t.compare.yes} no={t.compare.no} /></td>
							</tr>
						))}
					</tbody>
				</table>
			</details>

			<div className="plans-get">
				<p>{t.cta}</p>
				<StoreBadge />
			</div>
		</section>
	);
};
