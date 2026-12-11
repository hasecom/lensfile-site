import { useContext } from 'react';
import type { Lang } from '@/site';
import type { Dict } from './types';
import { ja } from './ja';
import { en } from './en';
import { LangContext } from './context';

export const dicts: Record<Lang, Dict> = { ja, en };

/** いまのページの言語 */
export const useLang = () => useContext(LangContext);
/** いまの言語の文言 */
export const useDict = () => dicts[useContext(LangContext)];

export { LangProvider } from './LangProvider';
