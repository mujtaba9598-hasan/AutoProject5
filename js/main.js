/* ==============================================
   AUTO PROJECT GARAGE — V5
   Emil Kowalski principles applied
   ============================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===================== LOADER =====================
  const loader = document.getElementById('loader');
  const loaderNum = document.querySelector('.loader-num');
  const loaderFill = document.querySelector('.loader-fill');
  document.body.style.overflow = 'hidden';

  let pct = 0;
  const tick = setInterval(() => {
    pct += Math.floor(Math.random() * 18) + 8;
    if (pct >= 100) {
      pct = 100;
      clearInterval(tick);
      setTimeout(() => {
        loader.classList.add('done');
        document.body.style.overflow = '';
        boot();
      }, 250);
    }
    if (loaderNum) loaderNum.textContent = pct;
    if (loaderFill) loaderFill.style.width = pct + '%';
  }, 100);

  function boot() {
    heroAnim();
    scrollStuff();
    reveals();
    barFills();
    counters();
  }

  // ===================== HERO =====================
  function heroAnim() {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    // Emil: stagger 50ms between items, ease-out, translateY entry
    tl.to('.h-word', { y: 0, duration: 0.9, stagger: 0.12 })
      .to('.hero-desc', { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
      .to('.hero-btns', { opacity: 1, y: 0, duration: 0.6 }, '-=0.35')
      // Emil: cards enter from scale(0.95) + opacity, not scale(0)
      .to('.hero-card-1', { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .to('.hero-card-2', { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .to('.hero-card-3', { opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4');
  }

  // ===================== SCROLL =====================
  function scrollStuff() {
    const nav = document.getElementById('nav');
    const fbar = document.getElementById('fbar');

    window.addEventListener('scroll', () => {
      const sy = window.scrollY;
      nav.classList.toggle('scrolled', sy > 60);
      fbar.classList.toggle('show', sy > 500);
    }, { passive: true });

    // Burger
    const burger = document.querySelector('.burger');
    const mm = document.getElementById('mm');
    if (burger) {
      burger.addEventListener('click', () => {
        burger.classList.toggle('on');
        mm.classList.toggle('open');
        document.body.style.overflow = mm.classList.contains('open') ? 'hidden' : '';
      });
      mm.querySelectorAll('.mm-link').forEach(l => {
        l.addEventListener('click', () => {
          burger.classList.remove('on');
          mm.classList.remove('open');
          document.body.style.overflow = '';
        });
      });
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const t = document.querySelector(a.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      });
    });
  }

  // ===================== REVEALS =====================
  // Emil: 300ms ease-out, stagger 50ms between siblings, translateY(8px) start
  function reveals() {
    // data-r elements
    document.querySelectorAll('[data-r]').forEach(el => {
      ScrollTrigger.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => el.classList.add('in')
      });
    });

    // Service cards — stagger within viewport batch
    document.querySelectorAll('.srv').forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card, start: 'top 90%', once: true,
        onEnter: () => {
          gsap.fromTo(card,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.4, delay: (i % 4) * 0.06, ease: 'power3.out' }
          );
        }
      });
    });

    // Gallery items
    document.querySelectorAll('.gal-item').forEach((item, i) => {
      ScrollTrigger.create({
        trigger: item, start: 'top 92%', once: true,
        onEnter: () => {
          gsap.fromTo(item,
            { opacity: 0, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.35, delay: (i % 4) * 0.05, ease: 'power3.out' }
          );
        }
      });
    });

    // About images
    document.querySelectorAll('.about-img-big, .about-img-sm').forEach(el => {
      ScrollTrigger.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => {
          gsap.fromTo(el,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
          );
        }
      });
    });

    // Vision cards
    document.querySelectorAll('.v-card').forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card, start: 'top 88%', once: true,
        onEnter: () => {
          gsap.fromTo(card,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.5, delay: i * 0.1, ease: 'power3.out' }
          );
        }
      });
    });
  }

  // ===================== BAR FILLS =====================
  function barFills() {
    document.querySelectorAll('.bar-fill').forEach(bar => {
      ScrollTrigger.create({
        trigger: bar, start: 'top 92%', once: true,
        onEnter: () => { bar.style.width = bar.dataset.w + '%'; }
      });
    });
  }

  // ===================== COUNTERS =====================
  function counters() {
    document.querySelectorAll('.stat-num[data-count]').forEach(el => {
      ScrollTrigger.create({
        trigger: el, start: 'top 92%', once: true,
        onEnter: () => {
          const target = parseInt(el.dataset.count);
          let cur = 0;
          const step = Math.max(1, Math.floor(target / 50));
          const iv = setInterval(() => {
            cur += step;
            if (cur >= target) { cur = target; clearInterval(iv); }
            el.textContent = cur;
          }, 25);
        }
      });
    });
  }

  // ===================== SYMPTOM CHECKER =====================
  const syms = new Set();
  const pills = document.querySelectorAll('.ck-pill');
  const goBtn = document.getElementById('ck-go');
  const s1 = document.getElementById('ck1');
  const s2 = document.getElementById('ck2');
  const backBtn = document.getElementById('ck-back');
  const waBtn = document.getElementById('ck-wa');

  const map = {
    'Strange noise while driving': 'Suspension Repair / Engine Diagnostics',
    'AC not cooling properly': 'AC Repair & Gas Refilling',
    'Car vibrating or shaking': 'Suspension / Shock Absorber Check',
    'Engine overheating': 'Cooling System Repair',
    'Brakes feel soft or noisy': 'Brake Pads Replacement & Rotor Inspection',
    'Oil leak under the car': 'Oil Leak Repair & Gasket Replacement',
    'Check engine light is on': 'Computer Diagnostics',
    'Steering feels heavy or loose': 'Steering Repair & Rack Adjustment',
    "Car won't start": 'Battery Replacement / Electrical Diagnostics',
    'Gear shifting problems': 'Transmission & Gearbox Repair',
    'General service needed': 'Full Car Service & Maintenance',
    'Pre-purchase inspection': 'Pre-Purchase Vehicle Inspection'
  };

  pills.forEach(p => {
    p.addEventListener('click', () => {
      const s = p.dataset.sym;
      if (syms.has(s)) { syms.delete(s); p.classList.remove('on'); }
      else { syms.add(s); p.classList.add('on'); }
      goBtn.disabled = syms.size === 0;
    });
  });

  if (goBtn) goBtn.addEventListener('click', () => {
    s1.classList.remove('active');
    s2.classList.add('active');
    const sel = document.getElementById('ck-sel');
    sel.innerHTML = '';
    syms.forEach(s => { const sp = document.createElement('span'); sp.textContent = s; sel.appendChild(sp); });
    const rec = document.getElementById('ck-rec');
    const svcs = [...new Set([...syms].map(s => map[s] || 'General Checkup'))];
    rec.innerHTML = '<strong>Recommended:</strong> ' + svcs.join(' + ');
    const msg = "Hi, I'm experiencing: " + [...syms].join(', ') + '. Can you help?';
    waBtn.href = 'https://wa.me/971556449127?text=' + encodeURIComponent(msg);
  });

  if (backBtn) backBtn.addEventListener('click', () => {
    s2.classList.remove('active');
    s1.classList.add('active');
  });

  // ===================== LIGHTBOX =====================
  const lb = document.getElementById('lb');
  const lbImg = document.getElementById('lb-img');
  const items = document.querySelectorAll('.gal-item');
  let idx = 0;

  function openLb(i) {
    idx = i;
    lbImg.src = items[i].querySelector('img').src;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() { lb.classList.remove('open'); document.body.style.overflow = ''; }

  items.forEach((it, i) => it.addEventListener('click', () => openLb(i)));
  document.querySelector('.lb-x').addEventListener('click', closeLb);
  document.querySelector('.lb-p').addEventListener('click', () => {
    idx = (idx - 1 + items.length) % items.length;
    lbImg.src = items[idx].querySelector('img').src;
  });
  document.querySelector('.lb-n').addEventListener('click', () => {
    idx = (idx + 1) % items.length;
    lbImg.src = items[idx].querySelector('img').src;
  });
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') document.querySelector('.lb-p').click();
    if (e.key === 'ArrowRight') document.querySelector('.lb-n').click();
  });

});
