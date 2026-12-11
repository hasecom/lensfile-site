import { useState } from 'react';
import { useDict, useLang } from '@/i18n';
import { Icon } from '@/components/Icon';
import { TopBar } from '@/components/TopBar';
import { Footer } from '@/components/Footer';
import { contactUrl } from '@/site';
import { articleAnchor } from './api';
import { Markdown } from './MarkdownView';
import { matches, matchingAnchors } from './search';
import { useHelp } from './useHelp';
import type { HelpCategory } from './types';

const Skeleton = () => (
	<div className="skeleton" aria-hidden="true"><span /><span /><span /><span /></div>
);

type ListProps = {
	categories: HelpCategory[];
	query: string;
	open: Set<string>;
	onToggle: (anchor: string, open: boolean) => void;
};

/** カテゴリごとに記事を並べる。記事は押すと開く。検索に当たらない記事とカテゴリは隠す */
const CategoryList = ({ categories, query, open, onToggle }: ListProps) => {
	const t = useDict().help;
	return (
		<>
			{categories.map((c) => {
				const anyHit = c.articles.some((a) => matches(a, query));
				return (
					<section className="help-cat" id={c.slug} aria-labelledby={`h-${c.slug}`} key={c.slug} hidden={!anyHit}>
						<header>
							<span className="help-cat-icon"><Icon name={c.icon ?? ''} /></span>
							<div><h2 id={`h-${c.slug}`}>{c.name}</h2><p>{c.description ?? t.count(c.articles.length)}</p></div>
						</header>
						{c.articles.map((a) => {
							const anchor = articleAnchor(c.slug, a.slug);
							return (
								<details className="help-article" id={anchor} key={a.slug} hidden={!matches(a, query)}
									open={open.has(anchor)} onToggle={(e) => onToggle(anchor, e.currentTarget.open)}>
									<summary><h3>{a.title}</h3><span className="chev" aria-hidden="true" /></summary>
									<div className="help-body"><Markdown source={a.body} /></div>
								</details>
							);
						})}
					</section>
				);
			})}
		</>
	);
};

/** ヘルプ。haseth-api の公開 API から、公開している記事を読んで並べる */
export const HelpPage = () => {
	const lang = useLang();
	const t = useDict();
	const [query, setQuery] = useState('');
	const [open, setOpen] = useState<Set<string>>(new Set());
	// 記事へのリンクで来たら、その記事を開いて見せる
	const state = useHelp(lang, (anchor) => {
		setOpen((s) => new Set(s).add(anchor));
		requestAnimationFrame(() => document.getElementById(anchor)?.scrollIntoView());
	});
	const categories = state.status === 'ready' ? state.categories : [];
	const contact = <a href={contactUrl(lang)}>{t.common.contact}</a>;

	// 打った言葉を含む記事だけを残し、当たった記事は開いておく
	const search = (value: string) => {
		setQuery(value);
		if (value.trim()) setOpen(new Set(matchingAnchors(categories, value)));
	};
	const toggle = (anchor: string, isOpen: boolean) => setOpen((s) => {
		if (s.has(anchor) === isOpen) return s;
		const next = new Set(s);
		if (isOpen) next.add(anchor); else next.delete(anchor);
		return next;
	});

	const noHits = state.status === 'ready' && query.trim() !== '' && matchingAnchors(categories, query).length === 0;
	const rootClass = `help${state.status === 'loading' ? ' is-loading' : ''}${state.status === 'failed' ? ' is-failed' : ''}`;

	return (
		<>
			<header className="wrap bar"><TopBar page="help" /></header>
			<main className="wrap">
				<div className="help-head">
					<h1>{t.help.title}</h1>
					<p>{t.help.lead}</p>
					<label className="help-search"><span className="visually-hidden">{t.help.searchLabel}</span>
						<Icon name="search" />
						<input id="help-search" type="search" placeholder={t.help.searchPlaceholder} autoComplete="off"
							value={query} onChange={(e) => search(e.target.value)} />
					</label>
				</div>
				<div id="help" className={rootClass}>
					<nav className="help-toc" aria-label={t.help.tocLabel}>
						<ol id="help-toc">
							{categories.map((c) => (
								<li key={c.slug}><a href={`#${c.slug}`}><Icon name={c.icon ?? ''} /><span>{c.name}</span></a></li>
							))}
						</ol>
					</nav>
					<div>
						<div id="help-list" className="help-list" aria-live="polite">
							{state.status === 'loading' && <Skeleton />}
							{state.status === 'failed' && <p className="help-failed">{t.help.failed} {contact}</p>}
							{state.status === 'ready' && <CategoryList categories={categories} query={query} open={open} onToggle={toggle} />}
						</div>
						<p id="help-empty" className="help-empty" hidden={!noHits}>{noHits && <>{t.help.none(query.trim())} {contact}</>}</p>
					</div>
				</div>
			</main>
			<Footer page="help" />
		</>
	);
};
