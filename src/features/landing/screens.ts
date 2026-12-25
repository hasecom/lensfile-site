import type { Lang } from '@/site';
import type { LocalizedScreenName, ScreenName, Shot, StoreShot } from '@/i18n/types';

const LOCALIZED: readonly LocalizedScreenName[] = ['window-dock', 'markdown-edit', 'widget-home', 'widget-memo'];

/** 画面の写真の場所。iPhone の画面そのまま(1179×2556)を 720 幅にしたもの。言語ごとに撮ったものはその言語の画面を出す(フランス語は英語の画面) */
export const screenSrc = (lang: Lang, name: ScreenName) =>
	(LOCALIZED as readonly string[]).includes(name) ? `/assets/screens/${lang === 'fr' ? 'en' : lang}/${name}.webp` : `/assets/screens/${name}.webp`;

/** App Store の画像の場所。6.1 インチ用(1179×2556)を 720 幅にしたもの。日本語と英語で別、フランス語は英語の画像を使う */
export const storeSrc = (lang: Lang, n: StoreShot) => `/assets/store/${lang === 'fr' ? 'en' : lang}/0${n}.webp`;

/** <img> に書く大きさ(読み込む前の場所取り用。縦横比だけが効く。画面の写真も App Store の画像も同じ比) */
export const SCREEN_SIZE = { width: 360, height: 780 } as const;

/** 同じ欄に並べるときの key */
export const shotKey = (s: Shot) => ('screen' in s ? s.screen : `store-${s.store}`);
