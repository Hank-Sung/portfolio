(() => {
  const $ = id => document.getElementById(id);
  const sc = $('scroller'), bar = $('bar'), hint = $('hint'), lens = $('lens'), zval = $('zval'), loupeBtn = $('loupe');
  const pages = [...sc.querySelectorAll('[data-snap]')];
  const maxX = () => sc.scrollWidth - sc.clientWidth;
  const clampX = v => Math.max(0, Math.min(maxX(), v));

  /* ───────── 頁內縮放（1× – 4×），以游標位置為中心 ───────── */
  let z = 1;
  const ZMIN = 1, ZMAX = 4;
  const zoomAt = (nz, cx = innerWidth / 2, cy = innerHeight / 2) => {
    nz = Math.max(ZMIN, Math.min(ZMAX, nz));
    if (Math.abs(nz - z) < 0.001) return;
    const r = nz / z, px = sc.scrollLeft + cx, py = sc.scrollTop + cy;
    z = nz; sc.style.setProperty('--z', z);
    cancelAnimationFrame(raf); raf = 0;
    sc.scrollLeft = px * r - cx; sc.scrollTop = py * r - cy;
    target = sc.scrollLeft;
    zval.textContent = Math.round(z * 100) + '%';
    updProgress(); updLens();
  };
  $('zin').onclick = () => zoomAt(z * 1.25);
  $('zout').onclick = () => zoomAt(z / 1.25);
  zval.onclick = () => zoomAt(1);
  sc.addEventListener('dblclick', e => { if (!loupeOn) zoomAt(z > 1.05 ? 1 : 2, e.clientX, e.clientY); });

  /* ───────── 滾輪：Ctrl＋滾輪（含觸控板捏合）縮放；一般滾輪橫向；Shift/Alt＋滾輪縱向 ───────── */
  let target = sc.scrollLeft, raf = 0;
  const tick = () => {
    const d = target - sc.scrollLeft;
    if (Math.abs(d) < 0.5) { sc.scrollLeft = target; raf = 0; return; }
    sc.scrollLeft += d * 0.18; raf = requestAnimationFrame(tick);
  };
  const to = v => { target = clampX(v); if (!raf) raf = requestAnimationFrame(tick); };
  sc.addEventListener('wheel', e => {
    if (e.ctrlKey || e.metaKey) {                     // 瀏覽器預設是整頁縮放，改成頁內縮放
      e.preventDefault();
      const k = e.deltaMode === 1 ? 32 : 1;
      zoomAt(z * Math.exp(-e.deltaY * k * 0.0025), e.clientX, e.clientY);
      return;
    }
    const k = e.deltaMode === 1 ? 32 : 1;
    if ((e.shiftKey || e.altKey) && z > 1) { e.preventDefault(); sc.scrollTop += (e.deltaY || e.deltaX) * k; return; }
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); to((raf ? target : sc.scrollLeft) + (e.deltaY + e.deltaX) * k); }
  }, { passive: false });
  sc.addEventListener('scroll', () => { if (!raf) target = sc.scrollLeft; updProgress(); updLens(); }, { passive: true });

  /* ───────── 鍵盤 ───────── */
  const go = dir => {
    const x = raf ? target : sc.scrollLeft, lefts = pages.map(p => p.offsetLeft);
    const t = dir > 0 ? lefts.find(l => l > x + 5) : [...lefts].reverse().find(l => l < x - 5);
    to(t ?? (dir > 0 ? maxX() : 0));
  };
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(-1); }
    else if (e.key === 'Home') to(0);
    else if (e.key === 'End') to(maxX());
    else if (e.key === '+' || e.key === '=') zoomAt(z * 1.25);
    else if (e.key === '-' || e.key === '_') zoomAt(z / 1.25);
    else if (e.key === '0') zoomAt(1);
    else if (e.key === 'm' || e.key === 'M') setLoupe(!loupeOn);
  });

  /* ───────── 滑鼠拖曳平移（放大時可上下左右） ───────── */
  let down = false, sx = 0, sy = 0, sl = 0, st = 0;
  sc.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || loupeOn || e.button !== 0) return;
    down = true; sx = e.clientX; sy = e.clientY; sl = sc.scrollLeft; st = sc.scrollTop; cancelAnimationFrame(raf); raf = 0;
  });
  addEventListener('pointermove', e => { if (down) { sc.scrollLeft = sl - (e.clientX - sx); sc.scrollTop = st - (e.clientY - sy); target = sc.scrollLeft; } });
  addEventListener('pointerup', () => { down = false; });

  /* ───────── 放大鏡 ───────── */
  const LENS_ZOOM = 2.2;
  let loupeOn = false, mx = -1, my = -1;
  const setLoupe = on => {
    loupeOn = on; sc.classList.toggle('loupe', on); loupeBtn.setAttribute('aria-pressed', on);
    if (!on) lens.style.display = 'none'; else updLens();
  };
  loupeBtn.onclick = () => setLoupe(!loupeOn);
  addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; mx = e.clientX; my = e.clientY; updLens(); });
  document.documentElement.addEventListener('mouseleave', () => { lens.style.display = 'none'; });
  function updLens() {
    if (!loupeOn || mx < 0) return;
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
