/* ==========================================================================
   MIX IMAGE ART & AUDIO — SHARED RUNTIME & MEDIA REGISTRY
   All newly uploaded showcase images & branding served from ImgZ.io CDN
   to minimize GitHub repository size and maximize global delivery speed.
   ========================================================================== */

window.MIX_CONFIG = {
  brand: 'MIX IMAGE ART&AUDIO',
  lineId: '@919zkplo',
  lineAdd: 'https://line.me/R/ti/p/@919zkplo',
  lineMsg: 'https://line.me/R/oaMessage/@919zkplo/?',
  phone: '081-592-1229',
  promptpay: '0815921229',
  address: 'ร้านพิศ (ข้างธนาคารกสิกรไทย) 477 หมู่ 1 ต.บรบือ อ.บรบือ จ.มหาสารคาม 44130',
  hours: '10:00–22:00 น. ทุกวัน',
  youtubeChannel: 'https://www.youtube.com/@mixnattanont',
  briefUrl: 'https://brief.miximage.shop/',
  // ImgZ.io Album: https://imgz.io/album/miximage-shop.iiJV
  media: {
    logo: 'https://s.imgz.io/2026/12/19/miximage-logo-nattanont6f3e8774f2979151.png',
    faviconIcon: 'https://s.imgz.io/2026/12/19/miximage-favicon-icon4324efb5c3f3f015.jpg',
    ogBanner: 'https://s.imgz.io/2026/12/19/miximage-og-1200x630e247381052b15f15.jpg',
    lineQr: 'https://s.imgz.io/2026/12/19/miximage-line-qrcbbf69567027913a.png',
    audioPipeline1: 'https://s.imgz.io/2026/12/19/audio-ai-pipeline-1cf1cc5815be90b8c.jpg',
    audioMastering2: 'https://s.imgz.io/2026/12/19/audio-zeroday-mastering-21e21eac19ef5e6e5.jpg',
    artRestorePair: 'https://s.imgz.io/2026/12/19/art-restore-family-pair78a335eda139339d.jpg',
    artPhotoMerge: 'https://s.imgz.io/2026/12/19/art-photo-merge-couplef3bccaf2bfa3f577.jpg',
    artRestoreBw: 'https://s.imgz.io/2026/12/19/art-restore-bw-to-color9ec9596695584a16.jpg',
    artAiSkin: 'https://s.imgz.io/2026/12/19/art-ai-skin-rescue3f2a140cb59ca458.jpg',
    sacredWaterfall: 'https://s.imgz.io/2026/12/19/sacred-waterfall-fengshui27a50d0f7245c7fe.jpg',
    sacredPeacocks: 'https://s.imgz.io/2026/12/19/sacred-peacocks-peoniesbbd6dc31c9855c98.jpg',
    sacredThaoWessuwan: 'https://s.imgz.io/2026/12/19/sacred-thao-wessuwan3d9bf7ed4281b897.jpg',
    sacredWhiteHorse: 'https://s.imgz.io/2026/12/19/sacred-white-horse-gold8d43ec6af5dfa8ff.jpg',
    sacredKoiLotus: 'https://s.imgz.io/2026/12/19/sacred-koi-lotus-goldbbe234945b20dfce.jpg',
    sacredEightHorses: 'https://s.imgz.io/2026/12/19/sacred-eight-horsesc1c26e56d26c3c0b.jpg',
    sacredGaneshaPastel: 'https://s.imgz.io/2026/12/19/sacred-ganesha-pastelefd7c2d64475f486.jpg',
    sacredBuddhaGold: 'https://s.imgz.io/2026/12/19/sacred-buddha-gold-frameb28ef68b43f5b5f6.jpg',
    idPhotoFile100: 'https://s.imgz.io/2026/12/19/id-photo-file-1005408b0fc2a74ad61.jpg',
    idPhotoPrint120: 'https://s.imgz.io/2026/12/19/id-photo-print-120d694421636ee7015.jpg',
    idPhotoCombo150: 'https://s.imgz.io/2026/12/19/id-photo-combo-15088990b49dc8f22d4.jpg',
    idPhotoCivilUniform: 'https://s.imgz.io/2026/12/19/id-photo-civil-uniform2fa53b89dac4c312.jpg'
  }
};

window.MIX_UI = (() => {
  'use strict';

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  /* ---------- Toast ---------- */
  let toastEl = null;
  let toastTimer = null;
  function toast(msg, ms = 2400) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('on'), ms);
  }

  /* ---------- Clipboard ---------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    }
  }

  /* ---------- Shared Lightbox (Swipe + Keyboard + Scroll Lock) ---------- */
  let lb = null, lbImg = null, lbCap = null, lbPrev = null, lbNext = null;
  let lbList = [], lbIdx = 0;

  function ensureLightbox() {
    if (lb) return;
    lb = document.createElement('div');
    lb.className = 'lb';
    lb.setAttribute('aria-hidden', 'true');
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = `
      <div class="lb-box">
        <button type="button" class="lb-close" aria-label="ปิด">✕</button>
        <div class="lb-stage">
          <button type="button" class="lb-nav prev" aria-label="ก่อนหน้า">‹</button>
          <img alt="">
          <button type="button" class="lb-nav next" aria-label="ถัดไป">›</button>
        </div>
        <div class="lb-foot">
          <div class="lb-cap"></div>
          <div class="lb-note">ตัวอย่างแสดงผลบนเว็บ · งานจริงส่งมอบไฟล์คมชัด 300 DPI / Master 48 kHz</div>
        </div>
      </div>`;
    document.body.appendChild(lb);
    lbImg = lb.querySelector('img');
    lbCap = lb.querySelector('.lb-cap');
    lbPrev = lb.querySelector('.lb-nav.prev');
    lbNext = lb.querySelector('.lb-nav.next');

    lb.querySelector('.lb-close').addEventListener('click', closeLightbox);
    lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
    lbPrev.addEventListener('click', e => { e.stopPropagation(); stepLightbox(-1); });
    lbNext.addEventListener('click', e => { e.stopPropagation(); stepLightbox(1); });

    // Touch swipe inside lightbox
    let sx = 0;
    const stage = lb.querySelector('.lb-stage');
    stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (lbList.length <= 1) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });

    window.addEventListener('keydown', e => {
      if (!lb || !lb.classList.contains('on')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && lbList.length > 1) stepLightbox(-1);
      if (e.key === 'ArrowRight' && lbList.length > 1) stepLightbox(1);
    });
  }

  function renderLightbox() {
    const item = lbList[lbIdx];
    if (!item) return;
    lbImg.src = item.img;
    lbImg.alt = item.cap || '';
    lbCap.textContent = (lbList.length > 1 ? `[${lbIdx + 1}/${lbList.length}] ` : '') + (item.cap || '');
    const showNav = lbList.length > 1;
    lbPrev.style.display = showNav ? 'block' : 'none';
    lbNext.style.display = showNav ? 'block' : 'none';
  }

  function stepLightbox(delta) {
    if (!lbList.length) return;
    lbIdx = (lbIdx + delta + lbList.length) % lbList.length;
    renderLightbox();
  }

  function openLightbox(list, index = 0) {
    ensureLightbox();
    lbList = list;
    lbIdx = Math.max(0, Math.min(index, list.length - 1));
    renderLightbox();
    lb.classList.add('on');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('on');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ---------- True Lazy-Loading Card Sliders ---------- */
  const sliderRegistry = {};

  function buildSliderHTML(key, slides, variant = '') {
    sliderRegistry[key] = slides;
    const cls = variant ? ` ${variant}` : '';
    const items = slides.map((s, i) => `
      <div class="cslide${i === 0 ? ' on' : ''}" data-idx="${i}">
        <img ${i === 0 ? `src="${esc(s.img)}" loading="lazy"` : `data-src="${esc(s.img)}"`} alt="${esc(s.cap)}">
      </div>`).join('');
    return `
      <div class="cslider${cls}" data-skey="${esc(key)}" data-cur="0">
        <div class="cslider-track">${items}</div>
        ${slides.length > 1 ? `
          <button type="button" class="cs-btn prev" aria-label="ภาพก่อนหน้า">‹</button>
          <button type="button" class="cs-btn next" aria-label="ภาพถัดไป">›</button>
        ` : ''}
        <div class="cs-bar">
          <span class="cs-cap"><b>1/${slides.length}</b> <span class="cs-txt">${esc(slides[0].cap)}</span></span>
          <span class="cs-zoom">🔍 ขยาย</span>
        </div>
      </div>`;
  }

  function ensureSlideLoaded(sliderEl, idx) {
    const slide = sliderEl.querySelector(`.cslide[data-idx="${idx}"] img`);
    if (slide && !slide.src && slide.dataset.src) {
      slide.src = slide.dataset.src;
      delete slide.dataset.src;
    }
  }

  function setSlide(sliderEl, nextIdx) {
    const key = sliderEl.dataset.skey;
    const list = sliderRegistry[key] || [];
    if (!list.length) return;
    const idx = (nextIdx + list.length) % list.length;
    ensureSlideLoaded(sliderEl, idx);
    // Warm up next slide for snappy UX
    ensureSlideLoaded(sliderEl, (idx + 1) % list.length);
    sliderEl.dataset.cur = String(idx);
    sliderEl.querySelectorAll('.cslide').forEach((el, i) => el.classList.toggle('on', i === idx));
    const capEl = sliderEl.querySelector('.cs-cap');
    if (capEl) capEl.innerHTML = `<b>${idx + 1}/${list.length}</b> <span class="cs-txt">${esc(list[idx].cap)}</span>`;
  }

  function bindSliders(root = document) {
    root.querySelectorAll('.cslider').forEach(sliderEl => {
      if (sliderEl.dataset.bound) return;
      sliderEl.dataset.bound = '1';
      const prev = sliderEl.querySelector('.cs-btn.prev');
      const next = sliderEl.querySelector('.cs-btn.next');
      if (prev) prev.addEventListener('click', e => { e.stopPropagation(); setSlide(sliderEl, Number(sliderEl.dataset.cur) - 1); });
      if (next) next.addEventListener('click', e => { e.stopPropagation(); setSlide(sliderEl, Number(sliderEl.dataset.cur) + 1); });

      let sx = 0;
      sliderEl.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
      sliderEl.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 40) setSlide(sliderEl, Number(sliderEl.dataset.cur) + (dx < 0 ? 1 : -1));
      }, { passive: true });

      sliderEl.addEventListener('click', e => {
        if (e.target.closest('.cs-btn')) return;
        const key = sliderEl.dataset.skey;
        const cur = Number(sliderEl.dataset.cur) || 0;
        openLightbox(sliderRegistry[key] || [], cur);
      });
    });
  }

  /* ---------- Delegated Zoom Triggers ---------- */
  function bindZoom(root = document) {
    root.addEventListener('click', e => {
      const target = e.target.closest('[data-zoom-src]');
      if (!target) return;
      const group = target.dataset.zoomGroup;
      if (group) {
        const nodes = [...root.querySelectorAll(`[data-zoom-group="${group}"]`)];
        const list = nodes.map(n => ({ img: n.dataset.zoomSrc, cap: n.dataset.zoomCap || '' }));
        const idx = Math.max(0, nodes.indexOf(target));
        openLightbox(list, idx);
      } else {
        openLightbox([{ img: target.dataset.zoomSrc, cap: target.dataset.zoomCap || '' }], 0);
      }
    });
  }

  /* ---------- Lite YouTube Click-to-Play ---------- */
  function bindYouTubeLite(root = document) {
    root.addEventListener('click', e => {
      const box = e.target.closest('.yt-lite[data-yt]');
      if (!box || box.querySelector('iframe')) return;
      const id = box.dataset.yt;
      const title = box.dataset.title || 'MIX NATTANONT Video';
      box.innerHTML = `<iframe src="https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1" title="${esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    });
  }

  /* ---------- Deter Casual Right-Click Save on Images ---------- */
  document.addEventListener('contextmenu', e => {
    if (e.target && e.target.tagName === 'IMG') e.preventDefault();
  });

  return { esc, toast, copyText, openLightbox, closeLightbox, buildSliderHTML, bindSliders, bindZoom, bindYouTubeLite };
})();
