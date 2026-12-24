import { Fragment } from 'react';
import { useDict } from '@/i18n';
import { StoreBadge } from '@/components/StoreBadge';
import { TopBar } from '@/components/TopBar';
import { ContactSheet } from './ContactSheet';

/** 最初の画面: 後ろにファイルの並びとレンズ、手前の紙に見出し・説明・App Store のバッジ */
export const Hero = () => {
	const t = useDict();
	return (
		<header className="hero">
			<ContactSheet />
			<div className="wrap bar"><TopBar page="home" /></div>
			<div className="wrap hero-body">
				<div className="hero-card">
					{/* 句の途中で折り返さないよう、句ごとに span にする(CSS で inline-block) */}
					<h1>{t.hero.title.map((phrase, i) => (
						<Fragment key={phrase}>{i > 0 && t.hero.titleJoiner}<span>{phrase}</span></Fragment>
					))}</h1>
					<p className="lead">{t.hero.lead}</p>
					<div className="get"><StoreBadge /><span>{t.hero.availability}</span></div>
					<a className="hero-news" href="#highlights">{t.hero.news}</a>
				</div>
			</div>
		</header>
	);
};
