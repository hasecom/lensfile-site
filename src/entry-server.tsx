import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { routes } from './routes';
import { bodyClass, headTags } from './head';

export { routes };

/** ビルド時に1ページずつ HTML にする(scripts/prerender.js から呼ぶ) */
export const render = (path: string) => {
	const route = routes.find((r) => r.path === path);
	if (!route) throw new Error(`unknown route: ${path}`);
	return {
		lang: route.lang,
		bodyClass: bodyClass(route),
		head: headTags(route),
		html: renderToString(<StrictMode><App route={route} /></StrictMode>),
	};
};
