(() => {
  const $ = id => document.getElementById(id);
  const sc = $('scroller'), bar = $('bar'), hint = $('hint'), lens = $('lens');
  const pages = [...sc.querySelectorAll('.pg')];
  const maxX = () => sc.scrollWidth - sc.clientWidth;
  const clampX = v => Math.max(0, Math.min(maxX(), v));

  /* ───────── 頁內縮放（1× – 4×），以游標位置為中心 ───────── */
  let z = 1, target = sc.scrollLeft, raf = 0;
  const ZMIN = 1, ZMAX = 4;
  const zoomAt = (nz, cx = innerWidth / 2, cy = innerHeight / 2) => {
    nz = Math.max(ZMIN, Math.min(ZMAX, nz));
    if (Math.abs(nz - z) < 0.001) return;
    const r = nz / z, px = sc.scrollLeft + cx, py = sc.scrollTop + cy;
    z = nz; sc.style.setProperty('--z', z);
    cancelAnimationFrame(raf); raf = 0;
    sc.scrollLeft = px * r - cx; sc.scrollTop = py * r - cy;
    target = sc.scrollLeft;
    updProgress(); updLens();
  };

  /* ───────── 滾輪：Ctrl（⌘）＋滾輪／觸控板捏合＝縮放；一般滾輪＝橫向；Shift/Alt＋滾輪＝縱向 ───────── */
  const tick = () => {
    const d = target - sc.scrollLeft;
    if (Math.abs(d) < 0.5) { sc.scrollLeft = target; raf = 0; return; }
    sc.scrollLeft += d * 0.18; raf = requestAnimationFrame(tick);
  };
  const to = v => { target = clampX(v); if (!raf) raf = requestAnimationFrame(tick); };
  sc.addEventListener('wheel', e => {
    const k = e.deltaMode === 1 ? 32 : 1;
    if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoomAt(z * Math.exp(-e.deltaY * k * 0.0025), e.clientX, e.clientY); return; }
    if ((e.shiftKey || e.altKey) && z > 1) { e.preventDefault(); sc.scrollTop += (e.deltaY || e.deltaX) * k; return; }
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); to((raf ? target : sc.scrollLeft) + (e.deltaY + e.deltaX) * k); }
  }, { passive: false });
  sc.addEventListener('scroll', () => { if (!raf) target = sc.scrollLeft; updProgress(); updLens(); }, { passive: true });

  /* ───────── 鍵盤 ───────── */
  const go = dir => {
    const x = raf ? target : sc.scrollLeft, lefts = pages.map(p => p.getBoundingClientRect().left + sc.scrollLeft);
    const t = dir > 0 ? lefts.find(l => l > x + 5) : [...lefts].reverse().find(l => l < x - 5);
    to(t ?? (dir > 0 ? maxX() : 0));
  };
  let space = false;
  const setSpace = on => { space = on; sc.classList.toggle('pan', on); if (on) lens.style.display = 'none'; else updLens(); };
  addEventListener('keydown', e => {
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) setSpace(true); return; }   // 空白鍵＝抓手工具
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); go(1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(-1); }
    else if (e.key === 'Home') to(0);
    else if (e.key === 'End') to(maxX());
    else if (e.key === '+' || e.key === '=') zoomAt(z * 1.25);
    else if (e.key === '-' || e.key === '_') zoomAt(z / 1.25);
    else if (e.key === '0') zoomAt(1);
    else if (e.key === 'm' || e.key === 'M') setLoupe(!loupeOn);
  });
  addEventListener('keyup', e => { if (e.code === 'Space') setSpace(false); });
  addEventListener('blur', () => setSpace(false));

  /* ───────── 滑鼠：左鍵點一下＝開／關放大鏡；拖曳＝平移（放大鏡開啟時需按住空白鍵） ───────── */
  const DRAG = 5;                       // 超過 5px 才算拖曳，否則視為點擊
  let down = false, moved = false, sx = 0, sy = 0, sl = 0, st = 0;
  sc.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = false; sx = e.clientX; sy = e.clientY; sl = sc.scrollLeft; st = sc.scrollTop;
    cancelAnimationFrame(raf); raf = 0;
  });
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'touch') { mx = e.clientX; my = e.clientY; }
    if (down) {
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.hypot(dx, dy) > DRAG) { moved = true; if (space || !loupeOn) { sc.classList.add('panning'); lens.style.display = 'none'; } }
      if (moved && (space || !loupeOn)) { sc.scrollLeft = sl - dx; sc.scrollTop = st - dy; target = sc.scrollLeft; return; }
    }
    updLens();
  });
  addEventListener('pointerup', e => {
    if (!down) return;
    down = false; sc.classList.remove('panning');
    if (!moved && !space) setLoupe(!loupeOn);   // 單純點擊 → 切換放大鏡
    updLens();
  });

  /* ───────── 放大鏡 ───────── */
  const LENS_ZOOM = 2.2;
  let loupeOn = false, mx = -1, my = -1;
  function setLoupe(on) { loupeOn = on; sc.classList.toggle('loupe', on); if (!on) lens.style.display = 'none'; else updLens(); }
  document.documentElement.addEventListener('mouseleave', () => { lens.style.display = 'none'; });
  function updLens() {
    if (!loupeOn || mx < 0 || space || sc.classList.contains('panning')) { if (lens.style.display !== 'none') lens.style.display = 'none'; return; }
    const el = document.elementFromPoint(mx, my);
    if (!el || el.tagName !== 'IMG') { lens.style.display = 'none'; return; }
    const r = el.getBoundingClientRect(), s = LENS_ZOOM, half = lens.offsetWidth / 2 || 110;
    lens.style.display = 'block';
    lens.style.left = mx + 'px'; lens.style.top = my + 'px';
    lens.style.backgroundImage = `url("${el.currentSrc || el.src}")`;
    lens.style.backgroundSize = `${r.width * s}px ${r.height * s}px`;
    lens.style.backgroundPosition = `${half - (mx - r.left) * s}px ${half - (my - r.top) * s}px`;
  }

  /* ───────── 進度條、提示 ───────── */
  function updProgress() {
    bar.style.width = (maxX() ? sc.scrollLeft / maxX() * 100 : 0) + '%';
    if (sc.scrollLeft > 40) hint.classList.add('gone');
  }
  addEventListener('resize', updProgress); updProgress();
  sc.focus({ preventScroll: true });
})();
