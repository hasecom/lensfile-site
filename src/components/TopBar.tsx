import { dicts, useDict, useLang } from '@/i18n';
import { paths, type Lang } from '@/site';
import type { PageKind } from '@/routes';

const LANGS: Lang[] = ['ja', 'en'];

type Props = {
	page: PageKind;
	/** 言語を替えたときの行き先。渡さなければ、同じ種類のページ */
	langPath?: (lang: Lang) => string;
};

/** 上の帯: ロゴ・ヘルプ・バージョン情報・言語の切り替え。言語を替えても同じページの別の言語へ移る */
export const TopBar = ({ page, langPath = paths[page] }: Props) => {
	const lang = useLang();
	const t = useDict();
	return (
		<>
			<a className="brand" href={paths.home(lang)}><img src="/assets/icon-64.png" alt="" width="32" height="32" />Lensfile</a>
			<div className="bar-end">
				<a className="bar-link" href={paths.help(lang)} aria-current={page === 'help' ? 'page' : undefined}>{t.common.help}</a>
				<a className="bar-link" href={paths.releases(lang)} aria-current={page === 'releases' ? 'page' : undefined}>{t.common.releases}</a>
				<nav className="lang" aria-label="Language">
					{LANGS.map((l) => (l === lang
						? <span key={l} aria-current="true">{dicts[l].langName}</span>
						: <a key={l} href={langPath(l)} hrefLang={l}>{dicts[l].langName}</a>))}
				</nav>
			</div>
		</>
	);
};
