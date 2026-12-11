import { dicts, useDict, useLang } from '@/i18n';
import { paths, type Lang } from '@/site';
import type { PageKind } from '@/routes';

const LANGS: Lang[] = ['ja', 'en'];

type Props = { page: PageKind };

/** 上の帯: ロゴ・ヘルプ・言語の切り替え。言語を替えても同じページの別の言語へ移る */
export const TopBar = ({ page }: Props) => {
	const lang = useLang();
	const t = useDict();
	return (
		<>
			<a className="brand" href={paths.home(lang)}><img src="/assets/icon-64.png" alt="" width="32" height="32" />Lensfile</a>
			<div className="bar-end">
				<a className="bar-link" href={paths.help(lang)} aria-current={page === 'help' ? 'page' : undefined}>{t.common.help}</a>
				<nav className="lang" aria-label="Language">
					{LANGS.map((l) => (l === lang
						? <span key={l} aria-current="true">{dicts[l].langName}</span>
						: <a key={l} href={paths[page](l)} hrefLang={l}>{dicts[l].langName}</a>))}
				</nav>
			</div>
		</>
	);
};
