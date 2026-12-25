/** サイト全体で使う値。URL や ID はここだけで持つ */

export type Lang = 'ja' | 'en' | 'fr';

export const SITE_URL = 'https://lensfile.hasethblog.com';

const APP_STORE_ID = 'id6837634060';

/** 日本語は日本のストア、英語・フランス語は国を付けず、見る人の国のストアを開く */
export const appStoreUrl = (lang: Lang) =>
	lang === 'ja' ? `https://apps.apple.com/jp/app/${APP_STORE_ID}` : `https://apps.apple.com/app/${APP_STORE_ID}`;

/** プライバシーポリシーとお問い合わせは it.hasethblog.com に置く(本文は CMS の固定ページ)。プライバシーポリシーのフランス語版はないので英語版へ */
export const privacyUrl = (lang: Lang) => `https://it.hasethblog.com/${lang === 'fr' ? 'en' : lang}/apps/lensfile/privacy`;
export const contactUrl = (lang: Lang) => `https://it.hasethblog.com/${lang}/contact?topic=lensfile`;

/** 日本語はルート、ほかの言語は /{言語}/ の下に置く */
const base = (lang: Lang) => (lang === 'ja' ? '/' : `/${lang}/`);

/** このサイトの中のパス */
export const paths = {
	home: (lang: Lang) => base(lang),
	help: (lang: Lang) => `${base(lang)}help/`,
	/** ヘルプの1記事 */
	article: (lang: Lang, category: string, article: string) => `${paths.help(lang)}${category}/${article}/`,
	releases: (lang: Lang) => `${base(lang)}releases/`,
};

/** 本番の haseth-api。ビルド時はここから読む */
export const API_URL = 'https://api.hasethblog.com';

/**
 * ヘルプとバージョンの記事を読む haseth-api。
 * 手元(localhost や LAN の IP)で開いたときは、同じホストで動かしているローカルの API(:8091)を読む
 */
export const helpApiBase = (hostname: string) => {
	const local = ['localhost', '127.0.0.1'].includes(hostname) || /^(192\.168|10)\./.test(hostname);
	return local ? `http://${hostname}:8091` : API_URL;
};
