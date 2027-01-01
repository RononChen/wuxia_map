'use strict';
const byId = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const albumDir = document.body.dataset.album || './beijing-02';
const overview = typeof galleryOverview === 'undefined' ? album : galleryOverview;
const editions = Object.fromEntries(all('[data-zoom]').map(b => [b.dataset.zoom, b.textContent]));
const bookTitle = document.title;
const variants = ['pair','slide','old','new'];
function imagePath(item, edition, original=false) {
  const art = item.art?.[edition];
  if (art) {
    const file = original ? 'original/' + art.file : 'preview/' + art.file.replace(/\.[^.]+$/,'.webp');
    return (art.folder || albumDir) + '/' + file;
  }
  const previous = edition === 'old' && item.previous;
  const folder = previous ? '../beijing-02' : albumDir;
  return folder + (original ? '/original/' : '/preview/') +
    item.id + '-' + (previous || edition) + (original ? '.jpg' : '.webp');
}
const number = i => String(i).padStart(2,'0');
const plates = byId('plates'), lens = byId('lightbox'), viewport = byId('viewport');
let index = 0, filter = '全部', shown = 'new', scale = 1, timer;
const current = () => album[index];
function imageRatio(key) {
  const size = current().art?.[key].size || (key === 'new' && current().size);
  return size ? size[0]/size[1] : 16/9;
}
const catalogLinks = new Map();

function message(contents) {
  clearTimeout(timer);
  byId('message').textContent = contents;
  timer = setTimeout(() => { byId('message').textContent = ''; }, 2100);
}

function catalog() {
  byId('count').textContent = number(album.length);
  for (const group of ['全部', ...new Set(overview.map(item => item.group))]) {
    const button = document.createElement('button');
    const count = document.createElement('small');
    count.textContent = overview.filter(item => group === '全部' || item.group === group).length;
    button.dataset.group = group;
    button.append(group, count);
    button.addEventListener('click', () => showGroup(group));
    byId('filters').append(button);
  }
  overview.forEach((item,i) => {
    const link = document.createElement('a');
    const thumb = new Image(544,306);
    const label = document.createElement('span');
    thumb.alt = ''; thumb.loading = 'lazy'; thumb.src = albumDir + '/thumb/' + item.id + '.webp';
    label.textContent = item.name;
    link.href = (overview === album ? '' : './') + '#b' + item.id;
    link.append(thumb,label);
    if (overview === album) link.addEventListener('click', ev => {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      moveTo(i, true);
    });
    catalogLinks.set(item.id,link);
    byId('list').append(link);
  });
  showGroup('全部');
}
function showGroup(group) {
  filter = group;
  for (const button of all('#filters button')) button.setAttribute('aria-pressed', button.dataset.group === filter);
  for (const item of overview) {
    catalogLinks.get(item.id).hidden = filter !== '全部' && filter !== item.group;
  }
}
function updateMode(mode) {
  plates.dataset.mode = mode;
  for (const button of all('[data-mode]')) button.setAttribute('aria-pressed',button.dataset.mode === mode);
  for (const a of all('.plate')) a.tabIndex = mode === 'slide' ? -1 : 0;
}
function localDetails(open) {
  const box = byId('details');
  box.hidden = !open;
  byId('inspect').setAttribute('aria-expanded',open);
  byId('crops').replaceChildren();
  if (!open) return;
  const item = current();
  byId('pick').textContent = item.verdict || ('选稿建议 · ' + (item.pick === 'new' ? '采用' : '保留') + editions[item.pick]);
  byId('review').textContent = item.review;
  for (const [title,aspect,width,left,top,side='new'] of item.details) {
    const button = document.createElement('button'), frame = document.createElement('span');
    const img = new Image();
    img.alt = ''; img.src = imagePath(item,side,true);
    frame.style.aspectRatio = aspect;
    if (item.art) frame.style.maxWidth = Math.round(220*aspect)+'px';
    Object.assign(img.style,{width:width+'%',left:left+'%',top:top+'%'});
    frame.append(img);
    button.append(frame,title);
    button.addEventListener('click',()=>openLight(side));
    byId('crops').append(button);
  }
}
function paint(i, mode) {
  index = i;
  const item = current();
  document.title = item.name + ' · ' + bookTitle;
  plates.classList.toggle('portrait',imageRatio('new') < 1);
  byId('building').textContent = item.name;
  byId('theme').textContent = item.theme;
  byId('position').textContent = number(i+1);
  byId('focus').textContent = item.focus;
  if (item.labels) {
    for (const [side,label] of Object.entries(item.labels)) {
      editions[side] = label;
      for (const b of all('[data-mode="'+side+'"], [data-zoom="'+side+'"]')) b.textContent = label;
    }
  }
  for (const a of all('.plate')) {
    const key = a.dataset.edition;
    const img = a.querySelector('img');
    a.href = imagePath(item,key,true);
    img.src = imagePath(item,key);
    if (item.art) a.querySelector('.stamp').textContent = item.art[key].stamp;
    else if (item.round) a.querySelector('.stamp').textContent = key === 'old' ? '旧稿 · ' + item.round : '新稿 · 第三轮';
    const label = item.art?.[key].stamp || editions[key];
    img.alt = item.name + ' · ' + label + '原画';
    a.title = '放大查看' + label;
  }
  for (const [id,link] of catalogLinks) {
    if (overview === album && id === item.id) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  }
  if (overview === album && filter !== '全部' && item.group !== filter) showGroup('全部');
  byId('range').value = 50;
  plates.style.setProperty('--cut','50%');
  localDetails(!byId('details').hidden);
  updateMode(mode);
}
function hashFor(i,mode) {
  return '#b' + album[i].id + (mode === 'pair' ? '' : '-' + mode);
}
function fromURL() {
  const match = location.hash.match(/^#b(\d+)(?:-(old|new|slide))?$/);
  const i = match ? album.findIndex(item => item.id === match[1]) : -1;
  paint(i < 0 ? 0 : i,match?.[2] || 'pair');
}
function moveTo(i,returnTop=false) {
  const next = (album.length+i)%album.length, mode = plates.dataset.mode;
  const hash = hashFor(next,mode);
  if (hash !== location.hash) history.pushState(null,'',hash);
  paint(next,mode);
  if (returnTop || byId('viewer').getBoundingClientRect().top < -15) {
    window.scrollTo(0,0);
    byId('viewer').focus({preventScroll:true});
  }
}

function zoomSize(fx=0.5,fy=0.5) {
  const w = viewport.clientWidth, h = viewport.clientHeight;
  if (!w || !h) return;
  const ratio = imageRatio(shown);
  const base = Math.min(w,h * ratio);
  const width = Math.round(base*scale);
  for (const id of ['full','canvas']) {
    byId(id).style.width = width+'px';
    byId(id).style.height = Math.round(width/ratio)+'px';
  }
  viewport.scrollLeft = fx*viewport.scrollWidth-w/2;
  viewport.scrollTop = fy*viewport.scrollHeight-h/2;
  viewport.style.cursor = scale === 1 ? 'zoom-in' : 'grab';
  byId('size').querySelector('span').textContent = scale+'×';
}
function changeEdition(key) {
  const changedShape = Math.abs(imageRatio(shown)/imageRatio(key)-1) > .01;
  shown=key;
  const item=current();
  byId('zoom-title').textContent = item.art ? item.name + ' · ' + item.art[key].stamp : item.name;
  const src = imagePath(item,key,true), full = byId('full');
  full.alt = item.name + ' · ' + (item.art?.[key].stamp || editions[key]) + '原图';
  full.src = src;
  byId('original').href = src;
  for (const button of all('[data-zoom]')) button.setAttribute('aria-pressed',button.dataset.zoom===key);
  if (lens.open && changedShape) zoomSize();
}
function openLight(key) {
  changeEdition(key);
  scale=1;
  lens.showModal();
  zoomSize();
}
for (const a of all('.plate')) a.addEventListener('click',ev=>{
  if(ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
  ev.preventDefault();openLight(a.dataset.edition);
});
byId('open-slide').addEventListener('click',()=>openLight('new'));
byId('exit').addEventListener('click',()=>lens.close());
byId('size').addEventListener('click',()=>{
  const fx=(viewport.scrollLeft+viewport.clientWidth/2)/viewport.scrollWidth;
  const fy=(viewport.scrollTop+viewport.clientHeight/2)/viewport.scrollHeight;
  scale = scale === 4 ? 1 : scale*2;
  zoomSize(fx,fy);
});
for(const b of all('[data-zoom]')) b.addEventListener('click',()=>changeEdition(b.dataset.zoom));
viewport.addEventListener('click',ev=>{
  if (dragged) {dragged=false;return;}
  const box=byId('full').getBoundingClientRect();
  const fx=(ev.clientX-box.left)/box.width, fy=(ev.clientY-box.top)/box.height;
  if(fx<0 || fx>1 || fy<0 || fy>1) {lens.close();return;}
  scale = scale===1 ? 2 : 1;zoomSize(fx,fy);
});
let start=null, dragged=false;
viewport.addEventListener('pointerdown',ev=>{
  dragged=false;
  if(scale===1 || ev.pointerType!=='mouse' || ev.button!==0) return;
  start=[ev.clientX,ev.clientY,viewport.scrollLeft,viewport.scrollTop];
  viewport.setPointerCapture(ev.pointerId);
});
viewport.addEventListener('pointermove',ev=>{
  if(!start) return;
  const dx=start[0]-ev.clientX,dy=start[1]-ev.clientY;
  if(Math.abs(dx)+Math.abs(dy)>4) dragged=true;
  if(dragged) {viewport.scrollLeft=start[2]+dx;viewport.scrollTop=start[3]+dy;}
});
viewport.addEventListener('lostpointercapture',()=>{start=null;});
window.addEventListener('resize',()=>{if(lens.open)zoomSize();});
byId('range').addEventListener('input',ev=>plates.style.setProperty('--cut',ev.target.value+'%'));
byId('inspect').addEventListener('click',()=>localDetails(byId('details').hidden));
byId('back').addEventListener('click',()=>moveTo(index-1));
byId('ahead').addEventListener('click',()=>moveTo(index+1));
byId('show-index').addEventListener('click',()=>{
  byId('index').scrollIntoView({block:'start'});byId('index').focus({preventScroll:true});
});
for(const button of all('[data-mode]')) {
  button.addEventListener('click',()=>{
    const mode = button.dataset.mode;
    if (!variants.includes(mode)) return;
    updateMode(mode);history.replaceState(null,'',hashFor(index,mode));
  });
}
byId('copy').addEventListener('click',async()=>{
  const address = new URL(location.href);
  address.hash = hashFor(index,plates.dataset.mode);
  try {
    await navigator.clipboard.writeText(address.href);
    message('已复制' + current().name + '的链接');
  } catch {
    byId('address').value=address.href;
    byId('fallback').showModal();byId('address').select();
  }
});
document.addEventListener('keydown',ev=>{
  if(ev.metaKey||ev.ctrlKey||ev.altKey||ev.target.tagName==='INPUT'||byId('fallback').open) return;
  if(ev.key!=='ArrowLeft' && ev.key!=='ArrowRight')return;
  ev.preventDefault();
  if (lens.open) changeEdition(shown==='old'?'new':'old');
  else moveTo(index+(ev.key==='ArrowRight'?1:-1));
});
window.addEventListener('popstate',()=>{
  if (lens.open) lens.close();
  fromURL();
});
catalog();
fromURL();
