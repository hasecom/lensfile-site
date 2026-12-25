import { useLang } from '@/i18n';
import type { Shot } from '@/i18n/types';
import { SCREEN_SIZE, screenSrc, storeSrc } from './screens';

/** 1枚の写真。画面そのものは iPhone の枠(.phone)に入れ、App Store の画像は枠ごと描いてあるので角を丸めるだけ(.shot) */
export const ShotImage = ({ shot, alt, lazy = true }: { shot: Shot; alt: string; lazy?: boolean }) => {
	const lang = useLang();
	const loading = lazy ? 'lazy' : undefined;
	if ('screen' in shot) {
		return <div className="phone"><img src={screenSrc(lang, shot.screen)} alt={alt} {...SCREEN_SIZE} loading={loading} /></div>;
	}
	return <div className="shot"><img src={storeSrc(lang, shot.store)} alt={alt} {...SCREEN_SIZE} loading={loading} /></div>;
};
