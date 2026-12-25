import { use, useEffect } from 'react';
import { useDict, useLang } from '@/i18n';
import { TopBar } from '@/components/TopBar';
import { Footer } from '@/components/Footer';
import { PageDataContext } from '@/pageData';
import { contactUrl, paths } from '@/site';
import { Markdown } from './MarkdownView';
import { useHelp } from './useHelp';

/** ヘルプの1記事。まだ HTML に書き出していない記事は、404.html からここへ来て API の内容で出す */
export const HelpArticlePage = ({ category: categorySlug, slug }: { category: string; slug: string }) => {
	const lang = useLang();
	const t = useDict();
	const { langs } = use(PageDataContext);
	const state = useHelp(lang);
	const category = state.status === 'ready' ? state.categories.find((c) => c.slug === categorySlug) : undefined;
	const article = category?.articles.find((a) => a.slug === slug);
	const others = category?.articles.filter((a) => a.slug !== slug) ?? [];
	const title = article && t.help.articleTitle(article.title);
	const contact = <a href={contactUrl(lang)}>{t.common.contact}</a>;

	// 404.html から来たときと、記事のタイトルが直されていたときに合わせる
	useEffect(() => { if (title) document.title = title; }, [title]);

	return (
		<>
			<header className="wrap bar">
				<TopBar page="help" langPath={(l) => (langs?.includes(l) ? paths.article(l, categorySlug, slug) : paths.help(l))} />
			</header>
			<main className="wrap help-doc">
				<nav className="crumbs" aria-label={t.help.crumbsLabel}>
					<ol>
						<li><a href={paths.help(lang)}>{t.help.title}</a></li>
						{category && <li><a href={`${paths.help(lang)}#${category.slug}`}>{category.name}</a></li>}
					</ol>
				</nav>
				{state.status === 'loading' && <div className="skeleton" aria-hidden="true"><span /><span /><span /></div>}
				{state.status === 'failed' && <p className="help-failed">{t.help.failed} {contact}</p>}
				{state.status === 'ready' && !article && <p className="help-empty">{t.help.missing} {contact}</p>}
				{article && (
					<article>
						<h1>{article.title}</h1>
						<div className="help-body"><Markdown source={article.body} heading="h2" /></div>
					</article>
				)}
				{category && others.length > 0 && (
					<section className="help-more" aria-labelledby="help-more">
						<h2 id="help-more">{t.help.more(category.name)}</h2>
						<ul className="help-links">
							{others.map((a) => (
								<li key={a.slug}><a href={paths.article(lang, categorySlug, a.slug)}><span className="help-link-text">{a.title}</span><span className="chev" aria-hidden="true" /></a></li>
							))}
						</ul>
					</section>
				)}
			</main>
			<Footer page="help" />
		</>
	);
};
