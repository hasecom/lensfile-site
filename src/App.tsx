import { LangProvider } from './i18n';
import { LandingPage } from './features/landing/LandingPage';
import { HelpPage } from './features/help/HelpPage';
import { ReleasesPage } from './features/releases/ReleasesPage';
import type { Route } from './routes';

/** ページの種類ごとに出すもの。ページを足したら routes.ts とここを直す */
const PAGES = { home: LandingPage, help: HelpPage, releases: ReleasesPage } as const;

export const App = ({ route }: { route: Route }) => {
	const Page = PAGES[route.page];
	return <LangProvider lang={route.lang}><Page /></LangProvider>;
};
