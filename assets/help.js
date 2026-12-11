// ヘルプのページ。haseth-api の公開 API から、公開している記事を読んで並べる。
// 本文は Markdown。CMS で書いたものなので、HTML は通さず、使う書式だけを組み立てる
(() => {
	const root = document.getElementById('help');
	if (!root) return;
	const lang = document.documentElement.lang === 'en' ? 'en' : 'ja';
	// 手元(localhost や LAN の IP)で開いたときは、同じホストで動かしているローカルの API を読む
	const local = ['localhost', '127.0.0.1'].includes(location.hostname) || /^(192\.168|10)\./.test(location.hostname);
	const api = local ? `http://${location.hostname}:8091` : 'https://api.hasethblog.com';
	const T = {
		ja: {
			failed: 'ヘルプを読み込めませんでした。少し待ってから、ページを開き直してください。',
			contact: 'お問い合わせ',
			none: (q) => `「${q}」に当たる記事はありません。言い方を変えて探すか、お問い合わせください。`,
			count: (n) => `${n}件`,
		},
		en: {
			failed: 'The help could not be loaded. Wait a moment, then open the page again.',
			contact: 'Contact us',
			none: (q) => `Nothing matches “${q}”. Try other words, or contact us.`,
			count: (n) => `${n} ${n === 1 ? 'article' : 'articles'}`,
		},
	}[lang];
	const contactUrl = `https://it.hasethblog.com/${lang}/contact?topic=lensfile`;

	// アプリと同じ絵(SF Symbols の名前)に近いものを出す。知らない名前は点にする
	const ICONS = {
		folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
		'square.and.arrow.down': '<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/>',
		eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
		'square.and.pencil': '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
		gearshape: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
		cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L21 8H6"/>',
	};
	const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] ?? '<circle cx="12" cy="12" r="4"/>'}</svg>`;

	const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
	// 行の中: **太字**・`コード`・[文字](https://...)
	const inline = (s) => esc(s)
		.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
		.replace(/`([^`]+)`/g, '<code>$1</code>')
		.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
	// 段落・見出し(##・###)・箇条書き(- と 1.)
	const markdown = (src) => src.replace(/\r\n?/g, '\n').split(/\n{2,}/).map((block) => {
		const lines = block.split('\n');
		const h = block.match(/^(#{2,4})\s+(.+)$/);
		if (h && lines.length === 1) return `<h4>${inline(h[2])}</h4>`;
		if (lines.every((l) => /^\s*[-*]\s+/.test(l))) return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*[-*]\s+/, ''))}</li>`).join('')}</ul>`;
		if (lines.every((l) => /^\s*\d+\.\s+/.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\s*\d+\.\s+/, ''))}</li>`).join('')}</ol>`;
		return `<p>${lines.map(inline).join('<br>')}</p>`;
	}).join('');

	const toc = document.getElementById('help-toc');
	const list = document.getElementById('help-list');
	const empty = document.getElementById('help-empty');
	const search = document.getElementById('help-search');

	const render = (categories) => {
		toc.innerHTML = categories.map((c) => `<li><a href="#${c.slug}">${icon(c.icon)}<span>${esc(c.name)}</span></a></li>`).join('');
		list.innerHTML = categories.map((c) => `
			<section class="help-cat" id="${c.slug}" aria-labelledby="h-${c.slug}">
				<header><span class="help-cat-icon">${icon(c.icon)}</span><div><h2 id="h-${c.slug}">${esc(c.name)}</h2><p>${c.description ? esc(c.description) : T.count(c.articles.length)}</p></div></header>
				${c.articles.map((a) => `
				<details class="help-article" id="${c.slug}--${a.slug}" data-text="${esc((a.title + '\n' + a.body).toLowerCase())}">
					<summary><h3>${esc(a.title)}</h3><span class="chev" aria-hidden="true"></span></summary>
					<div class="help-body">${markdown(a.body)}</div>
				</details>`).join('')}
			</section>`).join('');
		root.classList.remove('is-loading');
		// 記事へのリンク(#カテゴリ--記事)で来たら、その記事を開いて見せる
		const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
		if (target) {
			if (target.tagName === 'DETAILS') target.open = true;
			target.scrollIntoView();
		}
	};

	// 打った言葉を含む記事だけを残す。当たった記事は開いておく
	const filter = () => {
		const q = search.value.trim().toLowerCase();
		let shown = 0;
		list.querySelectorAll('.help-cat').forEach((cat) => {
			let any = false;
			cat.querySelectorAll('.help-article').forEach((a) => {
				const hit = !q || a.dataset.text.includes(q);
				a.hidden = !hit;
				if (q) a.open = hit;
				any ||= hit;
				shown += hit ? 1 : 0;
			});
			cat.hidden = !any;
		});
		empty.hidden = shown > 0;
		if (!shown) empty.innerHTML = `${esc(T.none(search.value.trim()))} <a href="${contactUrl}">${T.contact}</a>`;
	};
	search.addEventListener('input', filter);

	fetch(`${api}/api/public/app-help/lensfile?lang_code=${lang}`, { headers: { Accept: 'application/json' } })
		.then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
		.then((json) => render(json.result.categories))
		.catch(() => {
			root.classList.remove('is-loading');
			root.classList.add('is-failed');
			list.innerHTML = `<p class="help-failed">${esc(T.failed)} <a href="${contactUrl}">${T.contact}</a></p>`;
		});
})();
