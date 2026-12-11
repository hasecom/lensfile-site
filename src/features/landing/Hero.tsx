import { Fragment } from 'react';
import { useDict } from '@/i18n';
import { StoreBadge } from '@/components/StoreBadge';
import { TopBar } from '@/components/TopBar';
import { ScreenPager } from './ScreenPager';

/** 最初の画面: 見出し・説明・App Store のバッジと、右に iPhone の画面 */
export const Hero = () => {
	const t = useDict();
	return (
		<header className="hero">
			<div className="wrap">
				<div className="bar"><TopBar page="home" /></div>
				<div className="hero-body">
					<div>
						{/* 句の途中で折り返さないよう、句ごとに span にする(CSS で inline-block) */}
						<h1>{t.hero.title.map((phrase, i) => (
							<Fragment key={phrase}>{i > 0 && t.hero.titleJoiner}<span>{phrase}</span></Fragment>
						))}</h1>
						<p className="lead">{t.hero.lead}</p>
						<div className="get"><StoreBadge /><span>{t.hero.availability}</span></div>
					</div>
					<div className="hero-visual">
						<ScreenPager />
						<img className="hero-badge" src="/assets/icon-180.png" alt="" width="88" height="88" />
					</div>
				</div>
			</div>
		</header>
	);
};
