import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { findRoute } from './routes';
import { bodyClass } from './head';
import { dicts } from './i18n';
import { readPageData } from './pageData';
import './style.css';

const route = findRoute(location.pathname);
const container = document.getElementById('root')!;
const app = <StrictMode><App route={route} data={readPageData()} /></StrictMode>;

if (container.hasChildNodes()) {
	// ビルドで書き出した HTML に、動き(画面送り・ヘルプの読み込みと検索)を付ける
	hydrateRoot(container, app);
} else {
	// 開発サーバ(npm run dev)では HTML が空なので、ここで描いて <head> の最低限も合わせる
	document.documentElement.lang = route.lang;
	document.body.className = bodyClass(route);
	document.title = dicts[route.lang].meta[route.page].title;
	createRoot(container).render(app);
}
