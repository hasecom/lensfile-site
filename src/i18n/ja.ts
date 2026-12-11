import type { Dict } from './types';

const PRO = { pro: true } as const;

export const ja: Dict = {
	langName: '日本語',
	meta: {
		home: {
			title: 'Lensfile — 選んだフォルダを、見て整える',
			description: 'Lensfile は、あなたが選んだフォルダの中身を見て、整えるための iPhone アプリです。端末の中も、SMB・Google Drive・OneDrive も同じ画面で。情報は一切収集しません。',
		},
		help: {
			title: 'ヘルプ — Lensfile',
			description: 'Lensfile の使い方。フォルダの追加、ファイルの操作、見る・テキストの編集、設定、購入について。',
		},
	},
	common: {
		help: 'ヘルプ',
		privacy: 'プライバシーポリシー',
		contact: 'お問い合わせ',
		storeBadgeAlt: 'App Store からダウンロード',
		footnote: 'iPhone 用・iOS 18 以上 · 開発: hasecom',
	},
	hero: {
		title: ['選んだフォルダを、', '見て整える'],
		titleJoiner: '',
		lead: 'Lensfile は、あなたが選んだフォルダの中身を見て、整えるための iPhone アプリです。端末の中のフォルダも、SMB 共有や Google Drive、OneDrive といったネットワーク上のフォルダも、同じ画面で扱えます。',
		availability: 'iPhone 用・無料',
		pagerLabel: 'Lensfile の画面',
		pager: [
			{ screen: 'folders', caption: 'つないだフォルダの一覧' },
			{ screen: 'grid', caption: 'フォルダの中身' },
			{ screen: 'viewer', caption: '写真を開いて、情報を見る' },
			{ screen: 'text', caption: 'テキストの表示を整える' },
			{ screen: 'zip', caption: 'ZIP にまとめる' },
		],
	},
	features: {
		title: '見る、整える、失わない、守る',
		lead: '写真・動画・PDF・テキストはアプリの中でそのまま表示し、横にスワイプして次へ進めます。動画はスワイプで着いた時点から再生されます。',
		groups: [
			{ icon: 'eye', title: '見る', items: ['画像・動画・PDF・テキストをアプリ内で表示', '横スワイプで次のファイルへ。動画は自動で再生', '集中モードで余計な表示を消し、背景を暗くして見る', '動画は標準のプレーヤーで全画面に。バックグラウンド再生にも対応'] },
			{ icon: 'folderCheck', title: '整える', items: ['写真アプリのように、指でなぞってまとめて選択', '移動・複製・削除・名前の変更', 'ZIP にまとめる、ZIP を展開する', 'よく使うものはピン留めして一覧の先頭に'] },
			{ icon: 'undo', title: '失わない', items: ['削除したファイルはアプリのゴミ箱へ。元の場所に戻せます', '移動・複製の履歴を残し、失敗したものだけやり直せます', '名前が重なるときは上書きせず、番号を付けて残します'] },
			{ icon: 'lock', title: '守る', items: ['Face ID・パスコードでアプリを保護', 'アプリ切り替え画面で中身を隠す', '解析も広告もありません'] },
		],
	},
	gallery: {
		title: '実際の画面',
		lead: 'iPhone で動いている Lensfile の画面です。',
		screens: [
			{ screen: 'folders', caption: 'つないだフォルダ。端末の中、このアプリのフォルダ、ゴミ箱' },
			{ screen: 'grid', caption: 'フォルダの中身を並べて見る。複製は進み具合が出ます' },
			{ screen: 'viewer', caption: '写真を開いて、場所・サイズ・更新日を見る' },
			{ screen: 'text', caption: 'テキストの折り返し・文字サイズ・書体・色を選ぶ' },
			{ screen: 'zip', caption: '選んだファイルを ZIP にまとめる' },
			{ screen: 'drive', caption: 'Google ドライブのフォルダから選ぶ' },
			{ screen: 'history', caption: '移動・複製の履歴' },
			{ screen: 'premium', caption: 'プレミアムは300円の買い切り' },
		],
	},
	plans: {
		title: '無料で始めて、必要なら買い切り',
		lead: 'サブスクリプションはありません。',
		free: { name: '無料', price: '0円', items: ['ローカルのフォルダを3つまで', 'プレミアムの機能のほかは、すべて使えます'] },
		premium: { name: 'プレミアム', price: '300円', note: '買い切り', items: ['フォルダの数の制限なし', 'ネットワーク上のフォルダ（Google ドライブ・OneDrive・Dropbox・SMB）', 'お気に入り・ショートカット', 'ZIP の圧縮・解凍（パスワード付きも）'] },
	},
	spec: {
		title: 'できること',
		leadBefore: '',
		leadAfter: ' の印があるものは、買い切りのプレミアムで使えます。印のないものは、すべて無料です。',
		pro: 'プレミアム',
		groups: [
			{ title: 'つなげる場所', items: ['端末の中のフォルダ（無料は3つまで）', { text: '4つ目からのフォルダ', ...PRO }, { text: 'Google ドライブ・OneDrive・Dropbox・SMB（NAS）のフォルダ。各アプリを iOS の「ファイル」で使える状態にしておきます', ...PRO }, 'Lensfile 自身のフォルダ。iOS の「ファイル」にも出るので、パソコンやほかのアプリから出し入れできます'] },
			{ title: '開いて見る', items: ['画像・動画・PDF・テキストをアプリの中で表示し、横にスワイプして次へ', 'Word・PowerPoint・Keynote などは、iOS のプレビューで表示', '画像は2回叩いて拡大。動画は2回叩いて10秒先・10秒前へ', '動画の全画面再生と、再生し終えたときの動き（止まる・繰り返す・次へ）', '集中モードで、周りの表示を消して中身だけを見る'] },
			{ title: 'テキスト', items: ['新しく作る・その場で編集する。取り消しとやり直し', '検索と置換（1件ずつ・まとめて）', 'JSON・XML の整形と色分け。ファイルは書き換えません', '文字化けしたら文字コードを選んで読み直す。保存する文字コードも選べます', '文字サイズ・書体・色・折り返しを選んで、PDF にして保存'] },
			{ title: '整理する', items: ['指でなぞって、まとめて選ぶ', 'よく使うファイルやフォルダをピン留めして、一覧の先頭に', '移動・複製・名前の変更。束にして指で運び、フォルダの上で離して移すこともできます', '写真ライブラリや「ファイル」から取り込む（元はそのまま残ります）', 'ゴミ箱から元に戻す。移動・複製の履歴から、失敗したものだけ送り直す', { text: 'ZIP にまとめる・解凍する（複数の ZIP もまとめて）', ...PRO }, { text: 'パスワードを付けて ZIP にまとめる・パスワード付きの ZIP を解凍する', ...PRO }, { text: 'よく使うフォルダをお気に入りにまとめる', ...PRO }, { text: '奥のフォルダを最初の画面から直接開くショートカット', ...PRO }] },
			{ title: '守る・設定', items: ['Face ID・パスコードでアプリを保護。アプリ切り替え画面では中身を隠す', 'ライト・ダークの切り替えと、画面の向きの固定', 'ファイルの中身や名前を外に送らない。利用状況も集めません'] },
		],
	},
	privacy: {
		title: '情報を一切集めません',
		body: 'Lensfile は、あなたのファイルや使い方の情報を開発者に送りません。解析ツールも広告も入れていません。設定や一覧の表示に使う情報は、端末の中にだけ残ります。',
		moreBefore: '詳しくは',
		moreLink: 'プライバシーポリシー',
		moreAfter: 'をご覧ください。',
	},
	help: {
		title: 'ヘルプ',
		lead: 'Lensfile の使い方をまとめています。探している記事が見つからないときは、お問い合わせください。',
		searchLabel: 'ヘルプを探す',
		searchPlaceholder: '例: ZIP、ゴミ箱、文字コード',
		tocLabel: 'カテゴリ',
		backToTop: 'Lensfile のトップへ',
		failed: 'ヘルプを読み込めませんでした。少し待ってから、ページを開き直してください。',
		none: (q) => `「${q}」に当たる記事はありません。言い方を変えて探すか、お問い合わせください。`,
		count: (n) => `${n}件`,
	},
};
