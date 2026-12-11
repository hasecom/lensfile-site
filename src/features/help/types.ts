/** haseth-api の公開 API(GET /api/public/app-help/{service}?lang_code=)が返すもの */
export type HelpArticle = {
	slug: string;
	title: string;
	/** Markdown(CMS で書いたもの) */
	body: string;
	updated_at: string | null;
};

export type HelpCategory = {
	slug: string;
	name: string;
	description: string | null;
	/** アプリと同じ SF Symbols の名前(components/Icon.tsx に近い絵があれば出す) */
	icon: string | null;
	articles: HelpArticle[];
};

export type HelpResponse = {
	result: { service: string; lang_code: string; categories: HelpCategory[] };
};
