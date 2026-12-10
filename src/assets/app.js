(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* mobile nav */
  const toggle = $('.nav-toggle');
  const nav = $('#site-nav');
  if (toggle && nav) {
    const set = (open) => { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); };
    toggle.addEventListener('click', () => set(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  }

  /* projects: collapsible list on mobile, highlight current */
  const ptoggle = $('.proj-toggle');
  const plist = $('#proj-list');
  if (ptoggle && plist) {
    const setP = (open) => { plist.classList.toggle('open', open); ptoggle.setAttribute('aria-expanded', String(open)); };
    ptoggle.addEventListener('click', () => setP(!plist.classList.contains('open')));
    plist.addEventListener('click', (e) => { if (e.target.closest('a')) setP(false); });
    const mark = () => $$('a', plist).forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === location.hash)));
    window.addEventListener('hashchange', mark);
    mark();
  }

  /* pagination: 6 cards per page. Without JS every card stays visible. */
  const PAGE_SIZE = 6;
  const makePager = (el, scrollTo) => {
    let page = 1;
    let items = [];
    const draw = () => {
      const pages = Math.max(1, Math.ceil(items.length / PAGE_SIZE));
      page = Math.min(page, pages);
      items.forEach((c, i) => { c.hidden = Math.floor(i / PAGE_SIZE) + 1 !== page; });
      el.hidden = pages <= 1;
      if (pages <= 1) { el.innerHTML = ''; return; }
      const btn = (label, n, opts = {}) => `<button type="button" class="page-btn${opts.current ? ' current' : ''}" data-page="${n}"${opts.current ? ' aria-current="page"' : ''}${opts.disabled ? ' disabled' : ''} aria-label="${opts.aria || 'Page ' + n}">${label}</button>`;
      let html = btn('Previous', page - 1, { disabled: page === 1, aria: 'Previous page' });
      for (let n = 1; n <= pages; n++) html += btn(n, n, { current: n === page });
      html += btn('Next', page + 1, { disabled: page === pages, aria: 'Next page' });
      el.innerHTML = html;
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-page]');
      if (!b || b.disabled) return;
      page = Number(b.dataset.page);
      draw();
      scrollTo?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
    return {
      set(list, reset = true) { items = list; if (reset) page = 1; draw(); },
      range() { const from = (page - 1) * PAGE_SIZE; return [items.length ? from + 1 : 0, Math.min(items.length, from + PAGE_SIZE)]; },
    };
  };

  /* home: search + series filter + pagination */
  const grid = $('#grid');
  if (grid) {
    const cards = $$('.card', grid);
    const chips = $$('.chip');
    const q = $('#q');
    const status = $('#status');
    const empty = $('#empty');
    const pager = makePager($('#pager'), $('#posts'));
    let series = 'all';
    let count = cards.length;

    const showStatus = () => {
      const [from, to] = pager.range();
      status.textContent = count > PAGE_SIZE ? `Showing ${from}-${to} of ${count} posts` : `${count} ${count === 1 ? 'post' : 'posts'}`;
    };
    const apply = () => {
      const term = (q.value || '').trim().toLowerCase();
      const matched = cards.filter((c) => (series === 'all' || c.dataset.series === series) && (!term || c.dataset.search.includes(term)));
      cards.forEach((c) => { if (!matched.includes(c)) c.hidden = true; });
      count = matched.length;
      pager.set(matched);
      showStatus();
      empty.hidden = count !== 0;
    };
    $('#pager').addEventListener('click', showStatus);

    chips.forEach((chip) => chip.addEventListener('click', () => {
      series = chip.dataset.filter;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      apply();
    }));
    q.addEventListener('input', apply);
    $('#reset')?.addEventListener('click', () => {
      q.value = ''; series = 'all';
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === 'all')));
      apply();
    });
    apply();
  }

  /* series pages: pagination only */
  const sgrid = $('[data-paginate]');
  if (sgrid) {
    const pager = makePager($('[data-pager]'), sgrid.closest('section'));
    pager.set($$('.card', sgrid));
  }

  /* post: slide viewer */
  const viewer = $('.viewer');
  if (viewer) {
    const track = $('.slides', viewer);
    const dots = $$('.dot', viewer);
    const label = $('[data-current]', viewer);
    const total = dots.length;
    const index = () => Math.max(0, Math.min(total - 1, Math.round(track.scrollLeft / track.clientWidth)));
    const go = (i) => {
      const n = Math.max(0, Math.min(total - 1, i));
      track.scrollTo({ left: n * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    const sync = () => {
      const i = index();
      dots.forEach((d, n) => (n === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
      label.textContent = String(i + 1);
    };
    let t = 0;
    track.addEventListener('scroll', () => { cancelAnimationFrame(t); t = requestAnimationFrame(sync); }, { passive: true });
    dots.forEach((d, n) => d.addEventListener('click', () => go(n)));
    $$('[data-dir]', viewer).forEach((b) => b.addEventListener('click', () => go(index() + Number(b.dataset.dir))));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index() - 1); }
    });
    window.addEventListener('resize', () => go(index()));
  }

  /* post: copy link */
  const copy = $('[data-copy]');
  if (copy) {
    const text = $('span', copy);
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(location.href);
        text.textContent = 'Link copied';
      } catch {
        text.textContent = 'Copy failed. Copy it from the address bar.';
      }
      setTimeout(() => (text.textContent = 'Copy link'), 2200);
    });
  }
})();
