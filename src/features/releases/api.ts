import { helpApiBase, type Lang } from '@/site';
import type { ReleaseNote, ReleaseNotesResponse } from './types';

/** 公開している記事だけが、新しい版から返る */
export const fetchReleaseNotes = async (lang: Lang, signal?: AbortSignal): Promise<ReleaseNote[]> => {
	const res = await fetch(`${helpApiBase(location.hostname)}/api/public/app-release-notes/lensfile?lang_code=${lang}`, {
		headers: { Accept: 'application/json' },
		signal,
	});
	if (!res.ok) throw new Error(`release notes api: ${res.status}`);
	const json = (await res.json()) as ReleaseNotesResponse;
	return json.result.notes;
};
