import type { ScreenName } from '@/i18n/types';

/** 画面の写真の場所。写真は App Store に出しているスクリーンショット(1179×2556)を 720 幅にしたもの */
export const screenSrc = (name: ScreenName) => `/assets/screens/${name}.webp`;

/** <img> に書く大きさ(読み込む前の場所取り用。縦横比だけが効く) */
export const SCREEN_SIZE = { width: 360, height: 780 } as const;
