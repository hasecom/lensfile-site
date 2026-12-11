import type { IconName } from '@/components/Icon';

/** 画面の写真(public/assets/screens/{name}.webp)。1179×2556 の iPhone の画面そのまま */
export type ScreenName = 'folders' | 'grid' | 'viewer' | 'text' | 'zip' | 'drive' | 'history' | 'premium';

/** 「できること」の1行。pro はプレミアムの印を後ろに付ける */
export type SpecItem = string | { text: string; pro: true };

type Meta = { title: string; description: string };

/**
 * 言語ごとの文言。ページの部品は文言を持たず、ここから受け取る。
 * 文言を直すときは ja.ts と en.ts の両方を直す(型が同じなので、片方だけだとビルドが落ちる)
 */
export type Dict = {
	/** <html lang> とページの言語切り替えの表示 */
	langName: string;
	meta: { home: Meta; help: Meta };
	common: {
		help: string;
		privacy: string;
		contact: string;
		storeBadgeAlt: string;
		/** 一番下の行(対応機種・開発者) */
		footnote: string;
	};
	hero: {
		/** 1句ずつ行を変えるので、句ごとに分ける */
		title: string[];
		/** 句のあいだに入れる文字(英語は空白) */
		titleJoiner: string;
		lead: string;
		availability: string;
		pagerLabel: string;
		/** iPhone の枠の中で送る画面と、その下に出す説明 */
		pager: { screen: ScreenName; caption: string }[];
	};
	features: {
		title: string;
		lead: string;
		groups: { icon: IconName; title: string; items: string[] }[];
	};
	gallery: {
		title: string;
		lead: string;
		screens: { screen: ScreenName; caption: string }[];
	};
	plans: {
		title: string;
		lead: string;
		free: { name: string; price: string; items: string[] };
		premium: { name: string; price: string; note: string; items: string[] };
	};
	spec: {
		title: string;
		/** プレミアムの印の説明。印は文の間に入るので、前と後ろに分ける */
		leadBefore: string;
		leadAfter: string;
		pro: string;
		groups: { title: string; items: SpecItem[] }[];
	};
	privacy: {
		title: string;
		body: string;
		/** 「詳しくは[プライバシーポリシー]をご覧ください」の前・リンク・後ろ */
		moreBefore: string;
		moreLink: string;
		moreAfter: string;
	};
	help: {
		title: string;
		lead: string;
		searchLabel: string;
		searchPlaceholder: string;
		tocLabel: string;
		backToTop: string;
		failed: string;
		none: (query: string) => string;
		count: (n: number) => string;
	};
};
