import type { IconName } from '@/components/Icon';

/**
 * 画面の写真。1179×2556 の iPhone の画面そのままを 720 幅に。iPhone の枠に入れて出す(背景は描かない)。
 * 日本語だけのもの(public/assets/screens/{name}.webp)と、言語ごとにあるもの(public/assets/screens/{言語}/{name}.webp)がある
 */
export type ScreenName = 'zip-password' | 'bulk-exif' | 'bulk-convert' | LocalizedScreenName;

/** 言語ごとに撮った画面(アプリのリポジトリの App Store 用の撮影 store-screenshots の素材から) */
export type LocalizedScreenName = 'window-dock' | 'markdown-edit' | 'widget-home' | 'widget-memo';

/**
 * App Store に出している画像の番号(public/assets/store/{言語}/0{n}.webp)。
 * 見出し・背景・iPhone の枠ごと描いてあるので、枠に入れずにそのまま出す。言語ごとに別の画像
 */
export type StoreShot = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** 1枚の写真: 画面そのもの(screen)か、App Store の画像(store) */
export type Shot = { screen: ScreenName } | { store: StoreShot };

/** 比べる表の1マス: true は使える、false は使えない、文字はそのまま出す(「3つまで」など) */
export type PlanCell = boolean | string;

/** 「できること」の1行。pro はプレミアムの印を後ろに付ける */
export type SpecItem = string | { text: string; pro: true };

type Meta = { title: string; description: string };

/**
 * 言語ごとの文言。ページの部品は文言を持たず、ここから受け取る。
 * 文言を直すときは ja.ts・en.ts・fr.ts をそろえて直す(型が同じなので、どれかだけだとビルドが落ちる)
 */
export type Dict = {
	/** <html lang> とページの言語切り替えの表示 */
	langName: string;
	meta: { home: Meta; help: Meta; releases: Meta };
	common: {
		help: string;
		/** バージョンの記事へのリンク */
		releases: string;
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
		/** 見出しの下の、2.0 の新しい機能への案内(注目の機能の欄へ飛ぶ) */
		news: string;
		/** 後ろに並べるファイルの名前。写真は「{photo}_001.jpg」、ほかは files をそのまま(拡張子は md・pdf・zip) */
		sheet: { photo: string; files: string[] };
	};
	features: {
		title: string;
		lead: string;
		groups: { icon: IconName; title: string; items: string[] }[];
	};
	/**
	 * 注目の機能。タブで1つずつ見せるので、増やしても欄は長くならない。
	 * id は URL の #hl-{id} とタブの結び付けに使う(英数字とハイフン)。screens は1〜2枚
	 */
	highlights: {
		title: string;
		lead: string;
		items: {
			id: string;
			/** タブに出す短い名前 */
			tab: string;
			/** プレミアムの機能なら印を付ける */
			pro?: boolean;
			screens: (Shot & { alt: string })[];
			title: string;
			body: string;
			points: string[];
			/** 小さく添える断り書き */
			note?: string;
		}[];
	};
	gallery: {
		title: string;
		lead: string;
		screens: { store: StoreShot; caption: string }[];
	};
	plans: {
		title: string;
		lead: string;
		free: { name: string; price: string; tagline: string; items: string[] };
		premium: { name: string; price: string; note: string; tagline: string; items: string[] };
		/** 無料とプレミアムを1行ずつ比べる表。yes・no は印の読み上げ */
		compare: { title: string; yes: string; no: string; rows: { label: string; free: PlanCell; premium: PlanCell }[] };
		/** 一番下の App Store のバッジに添える一言 */
		cta: string;
	};
	spec: {
		title: string;
		/** プレミアムの印の説明。印は文の間に入るので、前と後ろに分ける */
		leadBefore: string;
		leadAfter: string;
		pro: string;
		groups: { title: string; items: SpecItem[] }[];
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
		/** 記事のページの <title> */
		articleTitle: (title: string) => string;
		/** 記事のページの上の、ヘルプとカテゴリへ戻るリンクの読み上げ */
		crumbsLabel: string;
		/** 同じカテゴリのほかの記事の見出し */
		more: (category: string) => string;
		/** 記事が見つからないとき。後ろにお問い合わせへのリンクが付く */
		missing: string;
	};
	releases: {
		title: string;
		lead: string;
		/** 系(メジャー)の見出し。1 → 「1系」 */
		major: (major: number) => string;
		count: (n: number) => string;
		/** リリース日(YYYY-MM-DD)の出し方 */
		date: (ymd: string) => string;
		failed: string;
		empty: string;
	};
};
