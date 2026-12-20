const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isPureEn = (txt) => /^[\x00-\x7F]+$/.test(txt);

// ====== 1. Điều hướng 5 slide ======
const slides = Array.from(document.querySelectorAll('.slide'));
let currentSlideId = 's1';

function goSlide(id) {
  if (!slides.some((s) => s.id === id)) return;
  currentSlideId = id;
  slides.forEach((s) => s.classList.toggle('is-active', s.id === id));
  if (history.replaceState) history.replaceState(null, '', '#' + id);
}

document.querySelectorAll('[data-go]').forEach((btn) => {
  btn.addEventListener('click', () => goSlide(btn.dataset.go));
});

const initialHash = location.hash.replace('#', '');
if (slides.some((s) => s.id === initialHash)) goSlide(initialHash);

// ====== 2. Hiệu ứng tuyết rơi ======
const snowLayer = document.querySelector('.snow-layer');
if (snowLayer) {
  const count = window.innerWidth < 640 ? 22 : 34;
  for (let i = 0; i < count; i++) {
    const f = document.createElement('span');
    f.className = 'sf';
    f.style.setProperty('--x', (Math.random() * 100).toFixed(1) + '%');
    f.style.setProperty('--s', (11 + Math.random() * 16).toFixed(1) + 'px');
    f.style.setProperty('--o', (0.45 + Math.random() * 0.45).toFixed(2));
    f.style.setProperty('--d', (8 + Math.random() * 9).toFixed(1) + 's');
    f.style.setProperty('--dl', (-Math.random() * 16).toFixed(1) + 's');
    f.style.setProperty('--sw', ((Math.random() - 0.5) * 65).toFixed(1) + 'px');
    snowLayer.appendChild(f);
  }
}

// ====== 3. Hiệu ứng xa gần (parallax) nốt nhạc & ngôi sao ======
const depthLayer = document.querySelector('.depth-layer');
const depthNodes = [];
if (depthLayer) {
  const items = [
    { src: 'images/stickers/star.png', x: '7%', y: '14%', w: 26, op: 0.48, fl: 'blur(1.4px)', sc: 0.85, depth: 0.015 },
    { src: 'images/stickers/music-note.png', x: '88%', y: '16%', w: 24, op: 0.46, fl: 'blur(1.2px)', sc: 0.85, depth: 0.018 },
    { src: 'images/stickers/star.png', x: '22%', y: '78%', w: 22, op: 0.42, fl: 'blur(1.5px)', sc: 0.8, depth: 0.012 },
    { src: 'images/stickers/music-note.png', x: '76%', y: '72%', w: 28, op: 0.52, fl: 'blur(1px)', sc: 0.9, depth: 0.02 },
    { src: 'images/stickers/star.png', x: '15%', y: '38%', w: 36, op: 0.72, fl: 'none', sc: 1, depth: 0.032 },
    { src: 'images/stickers/music-note.png', x: '82%', y: '44%', w: 34, op: 0.72, fl: 'none', sc: 1, depth: 0.035 },
    { src: 'images/stickers/star.png', x: '66%', y: '12%', w: 40, op: 0.82, fl: 'drop-shadow(0 0 10px #FFE07D)', sc: 1.1, depth: 0.048 },
    { src: 'images/stickers/music-note.png', x: '10%', y: '68%', w: 42, op: 0.82, fl: 'drop-shadow(0 0 10px #FFE07D)', sc: 1.12, depth: 0.052 }
  ];
  items.forEach((it, idx) => {
    const img = document.createElement('img');
    img.className = 'depth-el';
    img.src = it.src;
    img.alt = '';
    img.style.setProperty('--x', it.x);
    img.style.setProperty('--y', it.y);
    img.style.setProperty('--w', it.w + 'px');
    img.style.setProperty('--op', it.op);
    img.style.setProperty('--fl', it.fl);
    img.style.setProperty('--sc', it.sc);
    img.style.setProperty('--r', ((idx % 2 === 0 ? -1 : 1) * 10) + 'deg');
    img.style.setProperty('--dur', (4.5 + (idx % 3) * 1.1) + 's');
    img.style.setProperty('--dl', (-idx * 0.6) + 's');
    depthLayer.appendChild(img);
    depthNodes.push({ el: img, depth: it.depth });
  });

  if (!prefersReduced) {
    window.addEventListener('pointermove', (e) => {
      const cx = e.clientX - window.innerWidth / 2;
      const cy = e.clientY - window.innerHeight / 2;
      for (const n of depthNodes) {
        n.el.style.setProperty('--px', (cx * n.depth).toFixed(1) + 'px');
        n.el.style.setProperty('--py', (cy * n.depth).toFixed(1) + 'px');
      }
    }, { passive: true });
  }
}

// ====== 4. Memories: 4 quý đổi chỗ ảnh & chữ ======
const QUARTERS = [
  {
    title: 'Sinh nhật quý 1',
    cap: 'Sinh nhật quý 1',
    msg: 'Tụi mình đã đi qua 3 tháng đầu năm thật trọn vẹn và đầy ơn phước Chúa ban.',
    src: 'images/q1.jpg'
  },
  {
    title: 'Sinh nhật quý 2',
    cap: 'Sinh nhật quý 2',
    msg: 'Sinh nhật quý 2 cũng là thời gian cho tụi mình thông công với nhau.',
    src: 'images/q2.jpg'
  },
  {
    title: 'Sinh nhật quý 3',
    cap: 'Sinh nhật quý 3',
    msg: 'Khoảng thời gian này tụi mình được gây dựng nhiều hơn qua việc học Thánh Kinh hè và được đi trại tại Đà Lạt thơ mộng.',
    src: 'images/q3.jpg'
  },
  {
    title: 'Jonathan',
    cap: 'Jonathan',
    msg: 'Quý 4 đây cũng là khoảng thời gian tụi mình ngồi nhìn lại 1 năm qua tụi mình đã làm được những gì, mối liên hệ, phục vụ. Nhìn lại 1 năm ơn phước Chúa ban cho và tận hưởng kỳ lễ Giáng sinh an lành.',
    src: 'images/q4.jpg'
  }
];

let qIdx = 0;
let qAnimating = false;
const p4Grid = document.getElementById('p4Grid');
const p4PhotoSlot = document.getElementById('p4PhotoSlot');
const p4TextSlot = document.getElementById('p4TextSlot');
const memImg = document.getElementById('memImg');
const memCap = document.getElementById('memCap');
const memTitle = document.getElementById('memTitle');
const memMsg = document.getElementById('memMsg');
const qDots = document.querySelectorAll('.q-dots .d');

function renderQuarter(i) {
  const nextIdx = (i + QUARTERS.length) % QUARTERS.length;
  if (nextIdx === qIdx || qAnimating) return;
  qAnimating = true;
  qIdx = nextIdx;
  const q = QUARTERS[qIdx];
  const swapLayout = qIdx % 2 === 1;
  const pol = memImg.closest('.polaroid');

  const firstPhoto = p4PhotoSlot.getBoundingClientRect();
  const firstText = p4TextSlot.getBoundingClientRect();

  p4PhotoSlot.classList.add('p4-slot-swap', 'p4-slot-fade');
  p4TextSlot.classList.add('p4-slot-swap', 'p4-slot-fade');

  p4Grid.classList.toggle('is-swapped', swapLayout);
  const lastPhoto = p4PhotoSlot.getBoundingClientRect();
  const lastText = p4TextSlot.getBoundingClientRect();

  const dxPhoto = firstPhoto.left - lastPhoto.left;
  const dyPhoto = firstPhoto.top - lastPhoto.top;
  const dxText = firstText.left - lastText.left;
  const dyText = firstText.top - lastText.top;

  if (!prefersReduced) {
    p4PhotoSlot.style.transition = 'none';
    p4TextSlot.style.transition = 'none';
    p4PhotoSlot.style.transform = `translate3d(${dxPhoto.toFixed(1)}px, ${dyPhoto.toFixed(1)}px, 0) scale(0.96)`;
    p4TextSlot.style.transform = `translate3d(${dxText.toFixed(1)}px, ${dyText.toFixed(1)}px, 0) scale(0.96)`;
    void p4PhotoSlot.offsetWidth;
  }

  setTimeout(() => {
    memImg.src = q.src;
    memImg.alt = `Ảnh nhóm ${q.title}`;
    memCap.textContent = q.cap;
    memTitle.textContent = q.title;
    memMsg.textContent = q.msg;
    memTitle.classList.toggle('en-font', isPureEn(q.title));
    memCap.classList.toggle('en-font', isPureEn(q.cap));
    qDots.forEach((d, di) => d.classList.toggle('act', di === qIdx));
    if (pol) {
      pol.classList.remove('q-enter-0', 'q-enter-1', 'q-enter-2', 'q-enter-3');
      void pol.offsetWidth;
      pol.style.transform = `rotate(${swapLayout ? 2.5 : -2.5}deg)`;
      if (!prefersReduced) pol.classList.add(`q-enter-${qIdx % 4}`);
    }
    memTitle.classList.remove('q-text-in');
    memMsg.classList.remove('q-text-in');
    void memTitle.offsetWidth;
    if (!prefersReduced) {
      memTitle.classList.add('q-text-in');
      memMsg.classList.add('q-text-in');
    }
    p4PhotoSlot.classList.remove('p4-slot-fade');
    p4TextSlot.classList.remove('p4-slot-fade');
  }, prefersReduced ? 0 : 100);

  requestAnimationFrame(() => {
    if (!prefersReduced) {
      p4PhotoSlot.style.transition = 'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease';
      p4TextSlot.style.transition = 'transform 0.68s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease';
    }
    p4PhotoSlot.style.transform = 'translate3d(0, 0, 0) scale(1)';
    p4TextSlot.style.transform = 'translate3d(0, 0, 0) scale(1)';
    setTimeout(() => { qAnimating = false; }, prefersReduced ? 0 : 700);
  });
}

document.getElementById('qPrev').addEventListener('click', () => renderQuarter(qIdx - 1));
document.getElementById('qNext').addEventListener('click', () => renderQuarter(qIdx + 1));
qDots.forEach((d) => d.addEventListener('click', () => renderQuarter(Number(d.dataset.q))));

// ====== 5. Gallery 3D (20 ảnh + 18 lời chúc) ======
const PHOTOS = [
  { cap: 'sinh nhật quý 1 quá lè dui', src: 'images/gallery/g01.jpg' },
  { cap: 'Jonatha đi đám cứi', src: 'images/gallery/g02.jpg' },
  { cap: '(Đội này mạnh , mạnh ai nấy kéo)', src: 'images/gallery/g03.jpg' },
  { cap: 'Đi hát lễ thui nè', src: 'images/gallery/g04.jpg' },
  { cap: 'Bá nha năm sau phải vô địch', src: 'images/gallery/g05.jpg' },
  { cap: 'Ăn mừng sau NTP Cup nè', src: 'images/gallery/g06.jpg' },
  { cap: 'Chương trình gì hong nhớ tên nữaa', src: 'images/gallery/g07.jpg' },
  { cap: 'Tuần 1 TKH Sẵn sàng', src: 'images/gallery/g08.jpg' },
  { cap: 'Ăn tối day 1 nha', src: 'images/gallery/g09.jpg' },
  { cap: 'Cũng là ăn tối', src: 'images/gallery/g10.jpg' },
  { cap: 'TKH tuần thứ mấy quên gòi', src: 'images/gallery/g11.jpg' },
  { cap: 'Cảm giác được săn đón', src: 'images/gallery/g12.jpg' },
  { cap: 'Không thể quên những slide AI', src: 'images/gallery/g13.jpg' },
  { cap: 'Méc cô mấy bạn này trốn học', src: 'images/gallery/g14.jpg' },
  { cap: 'Kỷ niệm đà lạt', src: 'images/gallery/g15.jpg' },
  { cap: 'Không thể quên cái đêm định mệnh ấy', src: 'images/gallery/g16.jpg' },
  { cap: 'Tặng quà 20/11 nè', src: 'images/gallery/g17.jpg' },
  { cap: 'jonathan team building', src: 'images/gallery/g18.jpg' },
  { cap: 'Ky niem la thu giet chet chung ta', src: 'images/gallery/g19.jpg' },
  { cap: 'Bữa cuối dalat', src: 'images/gallery/g20.jpg' }
];

const WISHES = [
  'Jonathan tuyệt quá!',
  'Merry Christmas',
  'Always together',
  'Giáng sinh an lành',
  'Best team ever',
  'Cảm ơn cả nhà!',
  'Happy New Year',
  'Mãi mãi gắn kết',
  'Giô-na-than mãi đỉnh!',
  'Chúa luôn ban phước cho bạn',
  'Bình an & tràn đầy niềm vui',
  'Cảm ơn vì đã gặp nhau!',
  'Blessed & Grateful',
  'Mãi giữ ngọn lửa nhiệt huyết',
  'Sức khỏe dồi dào nha!',
  'Một năm mới thật rực rỡ',
  'Love & Fellowship',
  'Hẹn năm sau lại bên nhau!'
];

const world = document.getElementById('world3d');
const stage = document.getElementById('stage3d');
const lb = document.getElementById('lightbox');
const lbBox = lb.querySelector('.lb-box');
const lbImg = document.getElementById('lbImg');
const lbCap = document.getElementById('lbCap');
const lbClose = document.getElementById('lbClose');
let lbOrigin = null;

function openLb(item, sourceEl) {
  lbImg.src = item.src;
  lbImg.alt = item.cap;
  lbCap.textContent = item.cap;
  lbCap.classList.toggle('en-font', isPureEn(item.cap));
  lbOrigin = sourceEl ? sourceEl.getBoundingClientRect() : null;

  lb.classList.remove('is-open');
  lb.hidden = false;

  if (!prefersReduced) {
    let ox = 0, oy = 0, scale = 0.22;
    if (lbOrigin) {
      ox = (lbOrigin.left + lbOrigin.width / 2) - window.innerWidth / 2;
      oy = (lbOrigin.top + lbOrigin.height / 2) - window.innerHeight / 2;
      scale = Math.max(0.18, Math.min(0.42, lbOrigin.width / Math.min(window.innerWidth * 0.9, 720)));
    }
    lbBox.style.transition = 'none';
    lbBox.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    lbBox.style.opacity = '0.35';
    void lbBox.offsetWidth;
    lbBox.style.transition = 'transform 0.54s cubic-bezier(0.18, 1.12, 0.32, 1), opacity 0.3s ease';
  }

  requestAnimationFrame(() => {
    lb.classList.add('is-open');
    lbBox.style.transform = 'translate3d(0, 0, 0) scale(1)';
    lbBox.style.opacity = '1';
  });
}

function closeLb() {
  if (lb.hidden) return;
  lb.classList.remove('is-open');
  if (!prefersReduced) {
    lbBox.style.transition = 'transform 0.28s ease-in, opacity 0.24s ease';
    let ox = 0, oy = 0;
    if (lbOrigin) {
      ox = (lbOrigin.left + lbOrigin.width / 2) - window.innerWidth / 2;
      oy = (lbOrigin.top + lbOrigin.height / 2) - window.innerHeight / 2;
    }
    lbBox.style.transform = `translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, 0) scale(0.26)`;
    lbBox.style.opacity = '0';
    setTimeout(() => { lb.hidden = true; }, 280);
  } else {
    lb.hidden = true;
  }
}

lbClose.addEventListener('click', closeLb);
lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLb(); });

const cardNodes = [];
const baseRadius = window.innerWidth < 640 ? 290 : 415;
PHOTOS.forEach((item, i) => {
  const wrap = document.createElement('div');
  wrap.className = 'witem';
  const phi = Math.acos(1 - 2 * (i + 0.5) / PHOTOS.length);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  const radius = baseRadius + (i % 3) * (window.innerWidth < 640 ? 34 : 54);
  const x = radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi) * 0.72;
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const yaw = (Math.atan2(x, z) * 180) / Math.PI;
  const tilt = ((i * 17) % 14) - 7;
  const phase = i * 0.85;
  wrap.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${yaw.toFixed(1)}deg) rotateZ(${tilt}deg)`;
  cardNodes.push({ el: wrap, x, y, z, yaw, tilt, phase });

  const card = document.createElement('div');
  card.className = 'wcard';
  const capCls = isPureEn(item.cap) ? 'wcard-cap en-font' : 'wcard-cap';
  card.innerHTML = `<div class="wcard-in"><img src="${item.src}" alt="${item.cap}" loading="lazy" /></div><div class="${capCls}">${item.cap}</div>`;

  let moved = false;
  card.addEventListener('pointerdown', () => moved = false);
  card.addEventListener('pointermove', () => moved = true);
  card.addEventListener('click', (e) => {
    if (moved) return;
    e.stopPropagation();
    openLb(item, card);
  });
  wrap.appendChild(card);
  world.appendChild(wrap);
});

const wishNodes = [];
WISHES.forEach((txt, i) => {
  const w = document.createElement('div');
  w.className = 'witem';
  const a = (i / WISHES.length) * Math.PI * 2 + 0.3;
  const rad = (window.innerWidth < 640 ? 255 : 345) + (i % 3) * 58;
  const wx = Math.cos(a) * rad;
  const wy = ((i % 5) - 2) * (window.innerWidth < 640 ? 68 : 88);
  const wz = Math.sin(a) * rad;
  const wyaw = (Math.atan2(wx, wz) * 180) / Math.PI;
  w.style.transform = `translate3d(${wx.toFixed(1)}px, ${wy.toFixed(1)}px, ${wz.toFixed(1)}px) rotateY(${wyaw.toFixed(1)}deg)`;
  wishNodes.push({ el: w, x: wx, y: wy, z: wz, yaw: wyaw, phase: i * 1.1 });

  const sp = document.createElement('div');
  sp.className = isPureEn(txt) ? 'wwish en-font' : 'wwish';
  sp.textContent = txt;
  if (i === 0) sp.style.color = '#FFE499';
  w.appendChild(sp);
  world.appendChild(w);
});

let rx = 0, ry = 0, trx = 0, try_ = 0;
let z = window.innerWidth < 640 ? -240 : -150;
let tz = z;
let down = false, lx = 0, ly = 0;

stage.addEventListener('pointerdown', (e) => {
  down = true;
  lx = e.clientX;
  ly = e.clientY;
  stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove', (e) => {
  if (!down) return;
  try_ += (e.clientX - lx) * 0.35;
  trx = Math.max(-55, Math.min(55, trx - (e.clientY - ly) * 0.25));
  lx = e.clientX;
  ly = e.clientY;
});
stage.addEventListener('pointerup', () => down = false);
stage.addEventListener('pointercancel', () => down = false);
stage.addEventListener('wheel', (e) => {
  e.preventDefault();
  tz = Math.max(-460, Math.min(260, tz - e.deltaY * 0.45));
}, { passive: false });

let tClock = 0;
function tick() {
  if (currentSlideId === 's5') {
    tClock += 0.018;
    if (!down && !prefersReduced) try_ += 0.22;
    rx += (trx - rx) * 0.08;
    ry += (try_ - ry) * 0.08;
    z += (tz - z) * 0.1;
    world.style.transform = `translateZ(${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;

    for (const n of cardNodes) {
      const dz = prefersReduced ? 0 : Math.sin(tClock + n.phase) * 16;
      const dy = prefersReduced ? 0 : Math.cos(tClock * 0.8 + n.phase) * 8;
      const dr = prefersReduced ? 0 : Math.sin(tClock * 0.6 + n.phase) * 3;
      n.el.style.transform = `translate3d(${n.x.toFixed(1)}px, ${(n.y + dy).toFixed(1)}px, ${(n.z + dz).toFixed(1)}px) rotateY(${n.yaw.toFixed(1)}deg) rotateX(${dr.toFixed(1)}deg) rotateZ(${n.tilt}deg)`;
    }
    for (const w of wishNodes) {
      const dy = prefersReduced ? 0 : Math.sin(tClock * 0.9 + w.phase) * 10;
      const dz = prefersReduced ? 0 : Math.cos(tClock * 0.7 + w.phase) * 14;
      w.el.style.transform = `translate3d(${w.x.toFixed(1)}px, ${(w.y + dy).toFixed(1)}px, ${(w.z + dz).toFixed(1)}px) rotateY(${w.yaw.toFixed(1)}deg)`;
    }
  }
  requestAnimationFrame(tick);
}
tick();
