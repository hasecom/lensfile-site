import type { ReactNode } from 'react';
import type { Lang } from '@/site';
import { LangContext } from './context';

/** ページの言語を下の部品に渡す。部品は useLang・useDict で受け取る */
export const LangProvider = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
	<LangContext.Provider value={lang}>{children}</LangContext.Provider>
);
