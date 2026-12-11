import type { ReactNode } from 'react';

/** 各欄の見出しと説明。id は見出しの id で、section の aria-labelledby から指す */
export const SectionHead = ({ id, title, children }: { id: string; title: string; children?: ReactNode }) => (
	<div className="head"><h2 id={id}>{title}</h2>{children && <p>{children}</p>}</div>
);
