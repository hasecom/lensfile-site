import { useDict, useLang } from '@/i18n';
import { contactUrl, paths, privacyUrl } from '@/site';
import type { PageKind } from '@/routes';
import { StoreBadge } from './StoreBadge';

/** 一番下。トップにはバッジとヘルプ・バージョン情報へのリンク、ほかのページにはトップへ戻るリンクを出す */
export const Footer = ({ page }: { page: PageKind }) => {
	const lang = useLang();
	const t = useDict();
	return (
		<footer>
			<div className="wrap">
				{page === 'home' && <StoreBadge className="store store-foot" />}
				<nav aria-label="Links">
					{page === 'home'
						? <><a href={paths.help(lang)}>{t.common.help}</a><a href={paths.releases(lang)}>{t.common.releases}</a></>
						: <a href={paths.home(lang)}>{t.help.backToTop}</a>}
					<a href={privacyUrl(lang)}>{t.common.privacy}</a>
					<a href={contactUrl(lang)}>{t.common.contact}</a>
				</nav>
				<p style={{ margin: 0 }}>{t.common.footnote}</p>
			</div>
		</footer>
	);
};
