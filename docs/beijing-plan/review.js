// 同一套选稿控件用于离线规划图和公开图册。预览状态与规划落位分离。
function mountReview(proofs, locateJewels) {
  const el = id => document.getElementById(id);
  const grid = el('jewels');
  const proofBar = el('proofs');
  const query = new URLSearchParams(location.search);
  let current = proofs.find(p => p.id === query.get('art')) || proofs[0];
  const buttons = [];
  const areas = {whole:'整栋', roof:'主楼屋顶', east:'东院接檐', shop:'临街柜面'};
  grid.innerHTML = `
    <div class="j-head">
      <div><span class="j-kicker">西城　10　 /　 原画待选</span><h2>宣武珠宝行</h2></div>
      <div class="j-tools" role="group" aria-label="选稿取景"></div>
    </div>
    <p class="j-sub">A、B 是两种门面。Flow 01、02 沿用 A 的提示词和参考图。点击画面可放大切换。</p>
    <div class="j-grid"></div>
    <div class="j-foot"><span>方案与提示词　Antigravity　 ·　 出图　OpenAI ImageGen / Google Flow</span>
    <a href="#tabs" id="j-return">返回 10 号地块 ↑</a></div>
    <dialog aria-labelledby="j-title" id="j-light">
      <div class="j-band"><strong id="j-title"></strong>
        <a id="j-png" target="_blank" rel="noopener">原图 ↗</a>
        <button type="button" id="j-close" autofocus>关闭</button></div>
      <div class="j-large"><img alt=""></div>
      <div class="j-pager" role="group" aria-label="切换大图"></div>
    </dialog>`;
  const dlg = el('j-light');
  const big = dlg.querySelector('img');
  const pager = dlg.querySelector('.j-pager');
  const tool = grid.querySelector('.j-tools');
  const button = (parent, title, run) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = title; b.onclick = run;
    parent.append(b);
    return b;
  };
  const mark = (collection, target) => {
    for (const b of collection) b.setAttribute('aria-pressed', b === target);
  };
  function area(id) {
    grid.dataset.area = id;
    mark(tool.children, tool.querySelector('[data-area="'+id+'"]'));
  }
  for (const [key, title] of Object.entries(areas)) {
    button(tool, title, () => area(key)).dataset.area = key;
  }
  area(Object.hasOwn(areas, query.get('area')) ? query.get('area') : 'whole');
  function select(p) {
    current = p;
    if (proofBar.hidden) return;
    const pos = proofs.indexOf(p);
    mark(buttons, buttons[pos]);
    el('art').href = p.art;
    el('thumb').src = p.preview || p.art;
    el('thumb').alt = '宣武珠宝行 · ' + p.label + ' · ' + p.title;
    el('credit').textContent = p.tool + '　/　' + p.title + ' · 待选';
    el('caption').textContent = p.note;
  }
  function zoom(p) {
    const pos = proofs.indexOf(p);
    select(p);
    el('j-title').textContent = p.label + '　·　' + p.title;
    el('j-png').href = p.art;
    big.alt = '宣武珠宝行 · ' + p.label + ' · ' + p.title;
    big.src = p.art;
    mark(pager.children, pager.children[pos]);
    if (!dlg.open) dlg.showModal();
  }
  proofs.forEach(p => {
    const b = button(proofBar, p.label, () => select(p));
    const mini = new Image();
    mini.alt = ''; mini.loading = 'lazy'; mini.src = p.preview || p.art;
    b.prepend(mini); b.title = p.title; buttons.push(b);
    const card = document.createElement('figure');
    card.dataset.type = p.id;
    card.innerHTML = `
      <figcaption><b>${p.label}</b> ${p.title}<a href="${p.art}" target="_blank" rel="noopener" aria-label="${p.label} 原图">原图 ↗</a></figcaption>
      <button type="button" class="j-image" aria-label="放大 ${p.label} ${p.title}"><img loading="lazy" alt="${p.title}" src="${p.preview || p.art}"></button>
      <p>${p.note}</p>`;
    card.querySelector('.j-image').onclick = () => zoom(p);
    grid.querySelector('.j-grid').append(card);
    button(pager, p.label, () => zoom(p));
  });
  el('j-close').onclick = () => dlg.close();
  dlg.onclick = e => { if (e.target === dlg) dlg.close(); };
  dlg.onkeydown = e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const n = proofs.length;
    zoom(proofs[(proofs.indexOf(current) + (e.key === 'ArrowLeft' ? -1 : 1) + n) % n]);
  };
  el('j-return').onclick = () => locateJewels();
  el('j-jump').onclick = () => locateJewels();
  const link = el('pair'), normal = link.textContent;
  return {
    get id() { return current.id; },
    get area() { return grid.dataset.area; },
    show(lot, otherLink) {
      const jewel = lot.id === 10;
      proofBar.hidden = !jewel;
      link.textContent = jewel ? '四稿同看 · 屋顶与门面 ↓' : normal;
      link.href = jewel ? '#jewels' : otherLink;
      link.target = jewel ? '_self' : '_blank';
      el('brief').textContent = jewel
        ? '总规暂按 A 案预排。切换原画只影响预览，用地和视线数据保持不变。'
        : '用地包含院墙、门前台阶和附属空间。尺寸依照现状测量、泉州标尺和原画推算，放样时还需复核。';
      if (jewel) return select(current);
      el('art').href = lot.art;
      el('thumb').src = lot.art.includes('/original/') ? lot.art.replace('/original/', '/preview/').replace('.png','.webp') : lot.art;
      el('thumb').alt = lot.name + '原画';
      el('credit').textContent = '提示词由 Antigravity 提供，原画由 OpenAI ImageGen 生成。';
      el('caption').textContent = lot.note + '。';
    }
  };
}
