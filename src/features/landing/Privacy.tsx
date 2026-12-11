import { useDict, useLang } from '@/i18n';
import { Icon } from '@/components/Icon';
import { privacyUrl } from '@/site';
import { SectionHead } from './SectionHead';

/** 情報を集めないこと。詳しくは it.hasethblog.com のプライバシーポリシーへ */
export const Privacy = () => {
	const lang = useLang();
	const t = useDict().privacy;
	return (
		<section aria-labelledby="privacy">
			<SectionHead id="privacy" title={t.title} />
			<div className="privacy">
				<Icon name="shield" strokeWidth={1.8} />
				<div>
					<p>{t.body}</p>
					<p>{t.moreBefore}<a href={privacyUrl(lang)}>{t.moreLink}</a>{t.moreAfter}</p>
				</div>
			</div>
		</section>
	);
};
