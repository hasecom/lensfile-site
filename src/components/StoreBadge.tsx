import { useDict, useLang } from '@/i18n';
import { appStoreUrl } from '@/site';

/** App Store のバッジ。Apple の配布物(public/assets/app-store-*.svg)をそのまま使い、手を加えない */
export const StoreBadge = ({ className = 'store' }: { className?: string }) => {
	const lang = useLang();
	const t = useDict();
	return (
		<a className={className} href={appStoreUrl(lang)}>
			<img src={`/assets/app-store-${lang}.svg`} alt={t.common.storeBadgeAlt} width="150" height="50" />
		</a>
	);
};
