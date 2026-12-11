import { createContext } from 'react';
import type { Lang } from '@/site';

export const LangContext = createContext<Lang>('ja');
