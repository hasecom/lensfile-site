/** haseth-api の公開 API(GET /api/public/app-release-notes/{service}?lang_code=)が返すもの */
export type ReleaseNote = {
	/** 1.2 や 1.2.3 */
	version: string;
	major: number;
	minor: number;
	patch: number;
	title: string | null;
	/** Markdown(CMS で書いたもの。画像は haseth-api の URL) */
	body: string;
	/** YYYY-MM-DD */
	released_on: string | null;
	updated_at: string | null;
};

export type ReleaseNotesResponse = {
	result: { service: string; lang_code: string; notes: ReleaseNote[] };
};

/** 系(メジャー)ごとのまとまり。新しい系から、中も新しい版から並ぶ */
export type MajorGroup = { major: number; notes: ReleaseNote[] };
