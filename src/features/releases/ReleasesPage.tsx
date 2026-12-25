import { use, useState } from 'react';
import { useDict, useLang } from '@/i18n';
import { TopBar } from '@/components/TopBar';
import { Footer } from '@/components/Footer';
import { contactUrl } from '@/site';
import { PageDataContext } from '@/pageData';
import { Markdown } from '@/features/help/MarkdownView';
import { groupByMajor, initiallyOpen, majorAnchor, noteAnchor } from './group';
import { useReleaseNotes } from './useReleaseNotes';
import type { MajorGroup } from './types';

const Skeleton = () => (
	<div className="skeleton" aria-hidden="true"><span /><span /><span /></div>
);

type ListProps = {
	groups: MajorGroup[];
	open: Set<string>;
	onToggle: (anchor: string, open: boolean) => void;
};

/** 系(1系・2系…)ごとのアコーディオンの中に、版ごとのアコーディオンを並べる */
const MajorList = ({ groups, open, onToggle }: ListProps) => {
	const t = useDict().releases;
	return (
		<>
			{groups.map((g) => {
				const id = majorAnchor(g.major);
				return (
					<details className="rel-major" id={id} key={id} open={open.has(id)} onToggle={(e) => onToggle(id, e.currentTarget.open)}>
						<summary>
							<h2>{t.major(g.major)}</h2>
							<span className="rel-count">{t.count(g.notes.length)}</span>
							<span className="chev" aria-hidden="true" />
						</summary>
						<div className="rel-notes">
							{g.notes.map((n) => {
								const anchor = noteAnchor(n.version);
								return (
									<details className="help-article rel-note" id={anchor} key={anchor} open={open.has(anchor)} onToggle={(e) => onToggle(anchor, e.currentTarget.open)}>
										<summary>
											<h3><span className="rel-version">{n.version}</span>{n.title && <span className="rel-title">{n.title}</span>}</h3>
											{n.released_on && <time className="rel-date" dateTime={n.released_on}>{t.date(n.released_on)}</time>}
											<span className="chev" aria-hidden="true" />
										</summary>
										<div className="help-body"><Markdown source={n.body} /></div>
									</details>
								);
							})}
						</div>
					</details>
				);
			})}
		</>
	);
};

/** バージョンごとの記事。haseth-api の公開 API から、公開している記事を読んで並べる */
export const ReleasesPage = () => {
	const lang = useLang();
	const t = useDict();
	const initial = use(PageDataContext).notes;
	const [open, setOpen] = useState<Set<string>>(() => initiallyOpen(groupByMajor(initial ?? []), ''));
	// 記事へのリンク(#v1.2)で来たら、その記事を開いて、描いたあとでそこまで送る
	const state = useReleaseNotes(lang, (groups) => {
		const hash = decodeURIComponent(location.hash.slice(1));
		setOpen((s) => new Set([...s, ...initiallyOpen(groups, hash)]));
		if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
	});
	const toggle = (anchor: string, isOpen: boolean) => setOpen((s) => {
		if (s.has(anchor) === isOpen) return s;
		const next = new Set(s);
		if (isOpen) next.add(anchor); else next.delete(anchor);
		return next;
	});
	const contact = <a href={contactUrl(lang)}>{t.common.contact}</a>;

	return (
		<>
			<header className="wrap bar"><TopBar page="releases" /></header>
			<main className="wrap">
				<div className="help-head">
					<h1>{t.releases.title}</h1>
					<p>{t.releases.lead}</p>
				</div>
				<div id="releases" className="releases" aria-live="polite">
					{state.status === 'loading' && <Skeleton />}
					{state.status === 'failed' && <p className="help-failed">{t.releases.failed} {contact}</p>}
					{state.status === 'ready' && state.groups.length === 0 && <p className="help-empty">{t.releases.empty}</p>}
					{state.status === 'ready' && <MajorList groups={state.groups} open={open} onToggle={toggle} />}
				</div>
			</main>
			<Footer page="releases" />
		</>
	);
};
