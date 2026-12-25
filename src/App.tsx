import { LangProvider } from './i18n';
import { LandingPage } from './features/landing/LandingPage';
import { HelpPage } from './features/help/HelpPage';
import { HelpArticlePage } from './features/help/HelpArticlePage';
import { ReleasesPage } from './features/releases/ReleasesPage';
import { PageDataContext, type PageData } from './pageData';
import type { Route } from './routes';

/** ページの種類ごとに出すもの。ページを足したら routes.ts とここを直す */
const PAGES = { home: LandingPage, help: HelpPage, releases: ReleasesPage } as const;

export const App = ({ route, data }: { route: Route; data: PageData }) => {
	const Page = PAGES[route.page];
	return (
		<LangProvider lang={route.lang}>
			<PageDataContext value={data}>
				{route.article ? <HelpArticlePage {...route.article} /> : <Page />}
			</PageDataContext>
		</LangProvider>
	);
};
