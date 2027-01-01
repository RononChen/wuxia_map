'use strict';

const $ = id => document.getElementById(id);
const view = $('view'), paper = $('paper'), map = $('map'), pins = $('pins');
const tabs = Array.from(document.querySelectorAll('[data-tab]'));
const lots = Object.values(plan.lots);
const number = n => String(n).padStart(2, '0');
const label = l => number(l.id) + '　' + l.name + ' · ' + l.zone;
const metres = a => a.map(v => +v.toFixed(2)).join(' × ') + ' m';

// Sheet width, height, and the offset of the town's NW corner in drawing units.
const bounds = {
  city: [446,344,10,28], clean: [344,300,0,0], terrain: [446,344,10,28],
  streets: [372,332,10,18], courtyards: [256,187,0,0]
};
const insets = {
  2: [7,29,76.32,139.92], 18: [90,29,157.68,75.92],
  11: [90,124,71.5,44], 17: [168,124,79.65,43.875]
};
const hints = {
  city: '点选院落或从名单选择建筑。点击「定位」放大查看，拖动可平移。',
  clean: '北在上，西北角为原点。X 向东，Y 向南。点选建筑可看用地范围。',
  terrain: '陆地等高距 0.20 米，水下等深距 0.50 米。右侧剖面穿过北坊渠和前三门河。',
  streets: '朱线指向宫城，紫标是四对双向传送。宫城只可远望，26 栋建筑的外门均接入街巷。',
  courtyards: '点选锦衣卫、轿作、字画楼或酒铺，再按「定位」回到全城对应位置。'
};

let sheet, selected, zoom = 1, drag, moved = false;
function center() {
  const r = view.getBoundingClientRect(), p = paper.getBoundingClientRect();
  return [(r.left + view.clientWidth / 2 - p.left) / p.width,
          (r.top + view.clientHeight / 2 - p.top) / p.height];
}
function lotCenter() {
  const [w,h,left,top] = bounds[sheet], [x,y,a,b] = selected.lot;
  return [(x + left + a / 2) / w, (y + top + b / 2) / h];
}

function fit(z, at = center()) {
  const [w,h] = bounds[sheet];
  zoom = Math.min(12, Math.max(1, z));
  view.classList.toggle('enlarged', zoom > 1);
  const width = Math.min(view.clientWidth, view.clientHeight * w / h) * zoom;
  const height = width * h / w;
  paper.style.width = width + 'px';
  paper.style.height = height + 'px';
  paper.style.marginTop = Math.max(0, (view.clientHeight - height) / 2) + 'px';
  view.scrollLeft = at[0] * width - view.clientWidth / 2;
  view.scrollTop = at[1] * height - view.clientHeight / 2;
  $('less').disabled = zoom <= 1;
  $('more').disabled = zoom >= 12;
  const src = 'maps/' + sheet + (zoom > 1 ? '.png' : '.webp');
  if (map.getAttribute('src') !== src) map.src = src;
}

function choose(lot) {
  selected = lot;
  $('sel').value = lot.id;
  $('art').href = lot.art;
  $('thumb').src = lot.art.replace('/original/', '/preview/').replace('.png', '.webp');
  $('thumb').alt = lot.name + '原画';
  $('caption').textContent = lot.note + '。';
  $('pair').href = lot.art.split('original/')[0] + '#b' + number(lot.id);
  const stats = [
    ['用地', metres(lot.lot.slice(2))], ['面积', lot.lot[2] * lot.lot[3] + ' m²'],
    ['现用屋面', lot.old ? metres(lot.old) : '无同型实测'], ['拟用主檐', metres(lot.hall)],
    ['檐高与脊高', lot.eave + ' / ' + lot.ridge + ' m'], ['门轴 X、Y', lot.door.join('，')],
    ['入口标高', '+' + lot.Z.toFixed(2) + ' m']
  ];
  $('data').replaceChildren(...stats.map(([key,value]) => {
    const row = document.createElement('div');
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = key;
    dd.textContent = value;
    row.append(dt, dd);
    return row;
  }));
  for (const pin of pins.children) pin.setAttribute('aria-pressed', +pin.dataset.id === lot.id);
}

function show(key, lot = selected) {
  sheet = key;
  if (key === 'courtyards' && !insets[lot.id]) lot = plan.lots[2];
  const [w,h,left,top] = bounds[key];
  $('orig').href = 'maps/' + key + '.png';
  $('info').textContent = hints[key];
  for (const tab of tabs) {
    const active = tab.dataset.tab === key;
    tab.setAttribute('aria-pressed', active);
    if (active) map.alt = '北京城 · ' + tab.textContent;
  }
  pins.replaceChildren();
  for (const item of lots) {
    const rect = key === 'courtyards' ? insets[item.id] : item.lot;
    if (!rect) continue;
    const [x,y,a,b] = rect;
    const pin = document.createElement('button');
    pin.style.left = (x + left) * 100 / w + '%';
    pin.style.top = (y + top) * 100 / h + '%';
    pin.style.width = a * 100 / w + '%';
    pin.style.height = (b + (key === 'streets' ? 1 : 0)) * 100 / h + '%';
    pin.dataset.id = item.id;
    pin.title = label(item);
    pin.setAttribute('aria-label', pin.title);
    pin.onclick = e => { if (!moved || !e.detail) choose(item); };
    pins.append(pin);
  }
  choose(lot);
  fit(1, [.5,.5]);
}
function locate(lot) {
  if (sheet === 'courtyards') show('city', lot);
  else choose(lot);
  fit(3.5, lotCenter());
}
for (const tab of tabs) tab.onclick = () => show(tab.dataset.tab);
for (const lot of lots) $('sel').add(new Option(label(lot), lot.id));
$('sel').onchange = e => locate(plan.lots[e.target.value]);
$('locate').onclick = () => locate(selected);
$('fit').onclick = () => fit(1);
$('more').onclick = () => fit(zoom * 1.6);
$('less').onclick = () => fit(zoom / 1.6);

// Let mobile browsers handle finger scrolling and pinch zoom natively.
paper.onpointerdown = e => {
  moved = false;
  if (e.pointerType === 'mouse' && !e.button && zoom > 1) {
    drag = [e.clientX,e.clientY,view.scrollLeft,view.scrollTop];
  }
};
window.addEventListener('pointermove', e => {
  if (!drag) return;
  const dx = drag[0] - e.clientX, dy = drag[1] - e.clientY;
  if (Math.hypot(dx,dy) > 4) moved = true;
  if (moved) {
    view.scrollLeft = drag[2] + dx;
    view.scrollTop = drag[3] + dy;
  }
});
for (const event of ['pointerup','pointercancel','blur']) {
  window.addEventListener(event, () => { drag = null; });
}
window.addEventListener('resize', () => fit(zoom));

for (const frame of plan.frames) {
  const a = document.createElement('a'), pic = new Image(), coords = document.createElement('small');
  a.href = 'views/' + frame.key + '.png';
  a.target = '_blank';
  a.rel = 'noopener';
  pic.loading = 'lazy';
  pic.alt = '';
  pic.src = 'views/' + frame.key + '.webp';
  coords.textContent = 'X ' + frame.x + '　Y ' + frame.y;
  a.append(pic, frame.title, coords);
  $('frames').append(a);
}

let feedback;
$('share').onclick = async () => {
  const url = new URL(location.pathname, location.origin);
  url.searchParams.set('sheet', sheet);
  url.searchParams.set('b', number(selected.id));
  if (zoom > 1) {
    url.searchParams.set('z', +zoom.toFixed(3));
    url.searchParams.set('at', center().map(n => n.toFixed(4)).join(','));
  }
  try {
    await navigator.clipboard.writeText(url.href);
    const status = $('share').querySelector('span');
    status.textContent = '已复制';
    clearTimeout(feedback);
    feedback = setTimeout(() => { status.textContent = '复制链接'; }, 1800);
  } catch {
    window.prompt('复制当前图纸与建筑的链接', url.href);
  }
};

const params = new URLSearchParams(location.search);
const initial = lots.find(l => l.id === Number(params.get('b'))) || plan.lots[2];
const tab = tabs.find(t => t.dataset.tab === params.get('sheet')) || tabs[0];
show(tab.dataset.tab, initial);
if (+params.get('z') > 1) {
  const coords = (params.get('at') || '').split(',').map(Number);
  const valid = coords.length === 2 && coords.every(n => n >= 0 && n <= 1);
  fit(+params.get('z'), valid ? coords : (sheet === 'courtyards' ? [.5,.5] : lotCenter()));
}
