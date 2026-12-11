// 最初の画面の iPhone の中で、実際の画面をアプリで横にスワイプしたときのように1枚ずつ送る。下の説明も合わせて変える。
// 動きを減らす設定の人には送らない(最初の1枚だけを見せる)
(() => {
	const cards = [...document.querySelectorAll('.pager .card')];
	if (cards.length < 2) return;
	const caption = document.querySelector('.pager figcaption');
	const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
	let current = 0;
	let timer = null;

	const show = (next) => {
		cards.forEach((card, i) => {
			card.classList.toggle('is-current', i === next);
			card.classList.toggle('is-leaving', i === current && i !== next);
			card.classList.toggle('is-waiting', i !== next && i !== current);
			card.setAttribute('aria-hidden', i === next ? 'false' : 'true');
		});
		if (caption && next !== current) {
			caption.style.opacity = '0';
			setTimeout(() => { caption.textContent = cards[next].dataset.caption || ''; caption.style.opacity = ''; }, 300);
		}
		current = next;
	};

	const start = () => {
		stop();
		if (reduce.matches) return;
		timer = setInterval(() => show((current + 1) % cards.length), 3600);
	};
	const stop = () => { if (timer) clearInterval(timer); timer = null; };

	show(0);
	// 開いた直後は見出しが出るのを待ってから送り始める
	setTimeout(start, 1600);
	reduce.addEventListener('change', start);
	// 見えていないあいだは止める
	document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
})();
