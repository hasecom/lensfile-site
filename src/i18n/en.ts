import type { Dict } from './types';

const PRO = { pro: true } as const;

export const en: Dict = {
	langName: 'English',
	meta: {
		home: {
			title: 'Lensfile — See and tidy the folders you pick',
			description: 'Lensfile is an iPhone app for looking through the folders you choose, and putting them in order — on your device, or across SMB, Google Drive and OneDrive.',
		},
		help: {
			title: 'Help — Lensfile',
			description: 'How to use Lensfile: adding folders, working with files, viewing and editing text, settings, and buying Premium.',
		},
	},
	common: {
		help: 'Help',
		privacy: 'Privacy policy',
		contact: 'Contact',
		storeBadgeAlt: 'Download on the App Store',
		footnote: 'For iPhone · iOS 18 or later · Made by hasecom',
	},
	hero: {
		title: ['See and tidy', 'the folders you pick'],
		titleJoiner: ' ',
		lead: 'Lensfile is an iPhone app for looking through the folders you choose, and putting them in order. Folders on your device and folders across a network — an SMB share, Google Drive, OneDrive — are handled in the same place.',
		availability: 'For iPhone · Free',
		pagerLabel: 'Lensfile screens',
		pager: [
			{ screen: 'folders', caption: 'Your connected folders' },
			{ screen: 'grid', caption: 'Inside a folder' },
			{ screen: 'viewer', caption: 'A photo and its details' },
			{ screen: 'text', caption: 'Text display options' },
			{ screen: 'zip', caption: 'Making a ZIP' },
			{ screen: 'zip-password', caption: 'A ZIP with a password' },
		],
	},
	features: {
		title: 'Look, tidy, keep, protect',
		lead: 'Photos, videos, PDFs and text are drawn in the app itself, and a swipe takes you to the next one. A video starts playing as soon as you swipe to it.',
		groups: [
			{ icon: 'eye', title: 'Looking', items: ['Images, video, PDFs and text, shown in the app', 'Swipe for the next file; video plays by itself', 'Focus mode clears the bars and darkens the backdrop', 'Video opens in the system player, and keeps playing in the background'] },
			{ icon: 'folderCheck', title: 'Tidying', items: ['Drag a finger to select many at once, as in Photos', 'Move, copy, delete, rename', 'Make a ZIP, or unpack one', 'Pin what you use often to the top of the listing'] },
			{ icon: 'undo', title: 'Not losing things', items: ["Deleted files go to the app's own trash and can be put back", 'A history of moves and copies, with a retry for whatever failed', 'A name that is already taken is numbered, never overwritten'] },
			{ icon: 'lock', title: 'Keeping it private', items: ['Face ID or your passcode can lock the app', 'The contents are hidden in the app switcher'] },
		],
	},
	gallery: {
		title: 'The real app',
		lead: 'Screens from Lensfile running on iPhone (shown in Japanese).',
		screens: [
			{ screen: 'folders', caption: 'Connected folders: on this iPhone, the app’s own folder, and the trash' },
			{ screen: 'grid', caption: 'A folder’s contents, with progress while copying' },
			{ screen: 'viewer', caption: 'A photo with its location, size and modified date' },
			{ screen: 'text', caption: 'Text wrapping, size, font and color' },
			{ screen: 'zip', caption: 'Putting the selected files into a ZIP' },
			{ screen: 'drive', caption: 'Picking files from a Google Drive folder' },
			{ screen: 'history', caption: 'The history of moves and copies' },
			{ screen: 'premium', caption: 'Premium is a one-time $6.99 purchase' },
		],
	},
	highlights: {
		title: 'Highlights',
		lead: 'A closer look at what Lensfile does, with screens from the app (shown in Japanese).',
		items: [
			{
				id: 'secure-zip',
				tab: 'Password-protected ZIPs',
				pro: true,
				screens: [
					{ screen: 'zip-password', alt: 'Setting a password on a new ZIP: the password is entered twice, then Create' },
					{ screen: 'unzip-password', alt: 'Unpacking a password-protected ZIP: enter the password, then Unzip' },
				],
				title: 'Password-protected ZIPs, on your iPhone alone',
				body: 'Put a password on a ZIP before you hand files to someone. And when a password-protected ZIP arrives by email or chat, unpack it there and then — no computer needed.',
				points: ['The contents are encrypted with AES-256; you type the password twice, so a typo can’t lock you out', 'The password is never stored in the app — only people who know it can open the ZIP', 'An encrypted ZIP asks for its password when you open it, and several ZIPs can be unpacked at once', 'Unpacking happens on your iPhone; your files are not sent anywhere'],
				note: 'As with any ZIP, file names and the folder layout are not encrypted and can be seen without the password.',
			},
			{
				id: 'text',
				tab: 'Text',
				screens: [{ screen: 'text', alt: 'Text display options: wrapping, size, font and colour' }],
				title: 'Write and fix text where it is',
				body: 'Create a note or a settings file, or change one where it sits. A file whose characters come out garbled can be read again in the right text encoding.',
				points: ['Create a file or edit one in place, with undo and redo', 'Re-read in another text encoding when characters come out garbled, and choose the encoding to save in', 'Find and replace, one at a time or all at once', 'Pretty-print and colour JSON and XML, without changing the file'],
			},
		],
	},
	plans: {
		title: 'Free to start, one purchase if you need more',
		lead: 'There is no subscription. Start for free, and if you want to go further, buy Premium once from inside the app.',
		free: { name: 'Free', price: '$0', tagline: 'Look through and tidy the folders on your device', items: ['Up to three folders on your device', 'View photos, video, PDFs and text', 'Create and edit text, and choose its encoding', 'Move, copy, rename, the trash and the history', 'Lock the app with Face ID or your passcode'] },
		premium: { name: 'Premium', price: '$6.99', note: 'one-time', tagline: 'Everything in Free, and further', items: ['No limit on folders', 'Network folders (Google Drive, OneDrive, Dropbox, SMB)', 'Make and unpack ZIPs, with a password too', 'Favourites and shortcuts'] },
		compare: {
			title: 'Free and Premium, side by side',
			yes: 'Included',
			no: 'Not included',
			rows: [
				{ label: 'Folders on your device', free: 'Up to 3', premium: 'No limit' },
				{ label: 'Lensfile’s own folder', free: true, premium: true },
				{ label: 'Google Drive, OneDrive, Dropbox, SMB (NAS)', free: false, premium: true },
				{ label: 'View photos, video, PDFs and text', free: true, premium: true },
				{ label: 'Create, edit and re-encode text', free: true, premium: true },
				{ label: 'Move, copy, rename, trash and history', free: true, premium: true },
				{ label: 'Make and unpack ZIPs', free: false, premium: true },
				{ label: 'Password-protected ZIPs', free: false, premium: true },
				{ label: 'Favourites and shortcuts', free: false, premium: true },
				{ label: 'Lock with Face ID or passcode', free: true, premium: true },
			],
		},
		cta: 'Download it free',
	},
	spec: {
		title: 'Everything it does',
		leadBefore: 'Items marked ',
		leadAfter: ' come with the one-time Premium purchase. Everything else is free.',
		pro: 'Premium',
		groups: [
			{ title: 'Where your files are', items: ['Folders on your device (up to three for free)', { text: 'A fourth folder and beyond', ...PRO }, { text: 'Google Drive, OneDrive, Dropbox and SMB (NAS) folders — set each one up in the iOS Files app first', ...PRO }, "Lensfile's own folder, which also appears in Files, so a computer or another app can put things in and take them out"] },
			{ title: 'Opening and looking', items: ['Images, video, PDFs and text, shown in the app; swipe for the next one', 'Word, PowerPoint, Keynote and others, shown with the iOS preview', 'Double-tap an image to zoom; double-tap a video to jump 10 seconds either way', 'Full-screen video, and a choice of what happens at the end: stop, repeat, or go to the next', 'Focus mode, which clears everything but the file itself'] },
			{ title: 'Text', items: ['Create a file or edit one where it is, with undo and redo', 'Find and replace, one at a time or all at once', 'Pretty-print and colour JSON and XML, without changing the file', 'Re-read in another text encoding when characters come out garbled, and choose the encoding to save in', 'Save as a PDF, with its own size, typeface, colour and wrapping'] },
			{ title: 'Tidying', items: ['Drag a finger to select many at once', 'Pin what you use often to the top of the listing', 'Move, copy, rename — or pick up a stack and drop it on a folder', 'Bring in photos and files from your library or Files; the originals stay where they are', 'Put things back from the trash, and retry only the moves and copies that failed', { text: 'Make a ZIP, or unpack one — several at once', ...PRO }, { text: 'Make a password-protected ZIP, or unpack one', ...PRO }, { text: 'Gather the folders you use most in Favourites', ...PRO }, { text: 'Shortcuts that open a deep folder straight from the first screen', ...PRO }] },
			{ title: 'Privacy and settings', items: ['Lock the app with Face ID or your passcode, and hide it in the app switcher', 'Light or dark, and a fixed screen orientation'] },
		],
	},
	help: {
		title: 'Help',
		lead: 'How to use Lensfile. If you cannot find what you are looking for, contact us.',
		searchLabel: 'Search the help',
		searchPlaceholder: 'e.g. ZIP, trash, encoding',
		tocLabel: 'Categories',
		backToTop: 'Back to Lensfile',
		failed: 'The help could not be loaded. Wait a moment, then open the page again.',
		none: (q) => `Nothing matches “${q}”. Try other words, or contact us.`,
		count: (n) => `${n} ${n === 1 ? 'article' : 'articles'}`,
	},
};
