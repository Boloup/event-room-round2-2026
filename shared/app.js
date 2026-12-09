(function () {
  const cfg = window.PAGE_CONFIG;
  const app = document.querySelector('.app');
  const A = '../shared/assets/';

  const FLAGS = {
    nepal: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M4 2 L19 10.5 L10 10.5 L20 21.5 L4 21.5 Z" fill="#DC143C" stroke="#003893" stroke-width="1.8" stroke-linejoin="round"/><circle cx="8.6" cy="8.2" r="1.5" fill="#fff"/><circle cx="9.2" cy="16.8" r="2.2" fill="#fff"/></svg>`,
    nigeria: `<svg width="16" height="11" viewBox="0 0 24 16"><rect width="24" height="16" rx="3" fill="#fff"/><rect width="8" height="16" rx="2" fill="#008751"/><rect x="16" width="8" height="16" rx="2" fill="#008751"/></svg>`,
    others: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" stroke="#ffd86b" stroke-width="1.8" fill="rgba(56,189,248,0.18)"/><ellipse cx="12" cy="12" rx="4.6" ry="9.5" stroke="#7dd3fc" stroke-width="1.5"/><path d="M2.8 9h18.4M2.8 15h18.4" stroke="#7dd3fc" stroke-width="1.4"/></svg>`
  };

  const CROWN_MINI = `<svg width="9" height="7" viewBox="0 0 16 12" fill="none" style="vertical-align:-0.5px;margin-right:1px"><path d="M1 10 L2.5 3 L6 6.5 L8 1.5 L10 6.5 L13.5 3 L15 10 Z" fill="#ffd94a" stroke="#fff4b8" stroke-width="0.9" stroke-linejoin="round"/></svg>`;

  const masthead = () => `
    <div class="mast">
      <div class="brand">
        <span>BoloUp</span>
        <span class="brand-go">Go
          <svg viewBox="0 0 66 12" fill="none"><path d="M3 8.5 Q34 1.5 63 5.5" stroke="#ffc63b" stroke-width="4" stroke-linecap="round"/></svg>
        </span>
      </div>
      <div class="mast-right">
        <div class="region-chip"><span class="flag-icon">${FLAGS[cfg.key]}</span><span>${cfg.label}</span></div>
        <div class="r2-badge">ROUND 2</div>
      </div>
    </div>`;

  const swipeRightBtn = (label, target) => `
    <div class="swipe-wrap">
      <button class="swipe-btn" type="button" data-go="${target}">
        <span>${label}</span>
        <span class="swipe-chevrons" aria-hidden="true">
          <svg viewBox="0 0 14 16" fill="none"><path d="M3 2 L10 8 L3 14" stroke="#5cf7dc" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
          <svg viewBox="0 0 14 16" fill="none"><path d="M3 2 L10 8 L3 14" stroke="#b8fff3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <span class="swipe-circle" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M5 12 H19 M13 6 L19 12 L13 18" stroke="#2d0f02" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
      </button>
    </div>`;

  const onTopMini = () => `
    <div class="ontop-mini">
      <div class="ontop-hdr"><span>${cfg.shortLabel}</span><span style="opacity:.7">▼</span></div>
      <div class="ontop-row1"><span>${CROWN_MINI}#1</span><span class="ontop-bars"><i></i><i></i></span></div>
      <svg class="ontop-arrow" viewBox="0 0 24 34" fill="none">
        <defs><linearGradient id="ua-${cfg.key}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fff07c"/><stop offset="55%" stop-color="#ffaa1d"/><stop offset="100%" stop-color="#f97316"/></linearGradient></defs>
        <path d="M12 2 L22 14 H16 V32 H8 V14 H2 Z" fill="url(#ua-${cfg.key})" stroke="#fff7cc" stroke-width="1"/>
      </svg>
    </div>`;

  const rewardTile = (stageHtml, l1, l2) => `
    <div class="r-tile">
      <div class="r-stage">${stageHtml}</div>
      <div class="r-cap"><b>${l1}</b><span>${l2}</span></div>
    </div>`;

  const uidParam = new URLSearchParams(location.search).get('uid');
  const baseRegHref = cfg.registerUrl || '#register-link';
  const regHref = (uidParam && baseRegHref.startsWith('http'))
    ? baseRegHref + (baseRegHref.includes('?') ? '&' : '?') + 'uid=' + encodeURIComponent(uidParam)
    : baseRegHref;

  /* -------- SLIDE 1: COVER -------- */
  const slide1 = `
    <section class="slide" data-slide="0">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">DEC 8 – DEC 13, 2026 · START RIGHT AWAY</div>
          <h1>
            HOLD EVENTS.<br>GROW YOUR ROOM.
            <span class="gold-line">WIN UP TO ${cfg.coins[0]}K COINS!</span>
          </h1>
          <p class="hero-sub">Room Event Round 2 is live! Bring users to your room and win rewards.</p>
        </header>

        <div class="hero-art-frame">
          <img src="${A}r2-hero.jpg" alt="BoloUp Go Round 2 Live Voice Event">
          <div class="art-tag"><span class="live-dot"></span>EVENT ROOM · ROUND 2</div>
        </div>

        <div class="cover-highlights">
          <div class="mini-pill"><strong>DEC 8–13</strong><span>Open All Week</span></div>
          <div class="mini-pill gold"><strong>MAX 2 EVENTS</strong><span>For One Room</span></div>
          <div class="mini-pill"><strong>NO WAIT</strong><span>Hold Directly</span></div>
        </div>

        <div class="hook-stack">
          <div class="hook-card">
            <div class="hook-ico">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M13 2 L4 14 H12 L11 22 L20 10 H12 L13 2 Z" fill="#14f1c9"/></svg>
            </div>
            <div>
              <div class="hook-title">Sign Up &amp; Hold Directly!</div>
              <div class="hook-desc">Sign up anytime during <b>Dec 8–13</b> and hold your event right away. No review needed!</div>
            </div>
          </div>
          <div class="hook-card gold">
            <div class="hook-ico">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2 L15 8.5 L22 9.3 L16.8 14 L18.2 21 L12 17.5 L5.8 21 L7.2 14 L2 9.3 L9 8.5 Z" fill="#ffd04a"/></svg>
            </div>
            <div>
              <div class="hook-title">Want to Earn by Holding Events?</div>
              <div class="hook-desc">Hold <b>up to 2 events</b> in your room to get more points and win up to <b>${cfg.coins[0]}K Coins</b>.</div>
            </div>
          </div>
        </div>

        ${swipeRightBtn('SWIPE RIGHT · SIGN UP RULES', 1)}
      </div>
    </section>`;

  /* -------- SLIDE 2: SIGN UP RULES -------- */
  const slide2 = `
    <section class="slide" data-slide="1">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">DEC 8 – DEC 13, 2026 · NEW RULES</div>
          <h1>SIGN UP &amp; <span class="cyan-line">HOLD DIRECTLY</span></h1>
          <p class="hero-sub">Simple Round 2 rules — sign up and start right away.</p>
        </header>

        <div class="section-bar"><span class="bar-dot"></span>HOW TO JOIN<span class="bar-dot"></span></div>

        <div class="steps-list">
          <article class="step-card">
            <div class="step-num">01</div>
            <div>
              <div class="step-title">Sign Up Anytime</div>
              <div class="step-desc">Sign-up stays open from <strong>Dec 8 to Dec 13, 2026</strong>. Any user can sign up during the event week.</div>
            </div>
          </article>
          <article class="step-card">
            <div class="step-num">02</div>
            <div>
              <div class="step-title">Max 2 Events For One Room</div>
              <div class="step-desc">Each room can sign up for <strong>up to 2 events</strong> in Round 2. Points from both events add together!</div>
            </div>
          </article>
          <article class="step-card featured">
            <div class="step-num">03</div>
            <div>
              <div class="step-title">Sign Up &amp; Hold Directly — No Review Needed</div>
              <div class="step-desc">Once you sign up, you can <b>hold your event directly</b> at your chosen time. No waiting needed!</div>
            </div>
          </article>
        </div>

        <section class="tips-card">
          <div class="tips-ribbon">★ TIPS FROM ROUND 1 WINNERS</div>
          <div class="tips-list">
            <div class="tip-row">
              <span class="tip-ico">2×</span>
              <div><b>Hold Both Events:</b> If you hold two events, points from both events will be added up.</div>
            </div>
            <div class="tip-row">
              <span class="tip-ico"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#ffe07d" stroke-width="2.4"/><path d="M12 7v5l3.5 2" stroke="#ffe07d" stroke-width="2.4" stroke-linecap="round"/></svg></span>
              <div><b>Check Your Local Time:</b> Points are only counted during your sign-up time. If wrong time, then 0 points.</div>
            </div>
            <div class="tip-row">
              <span class="tip-ico"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#ffe07d" stroke-width="2.2"/><ellipse cx="12" cy="12" rx="4.2" ry="9" stroke="#ffe07d" stroke-width="1.8"/><path d="M3.5 9h17M3.5 15h17" stroke="#ffe07d" stroke-width="1.8"/></svg></span>
              <div><b>Use Your Region’s Link:</b> Sign up with your own region’s link so your time and rank are right.</div>
            </div>
          </div>
        </section>

        <a class="cta-primary" href="${regHref}">CLICK HERE TO SIGN IN →</a>
        ${swipeRightBtn('SWIPE RIGHT · HOW TO SCORE', 2)}
      </div>
    </section>`;

  /* -------- SLIDE 3: SCORING RULES -------- */
  const slide3 = `
    <section class="slide" data-slide="2">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">DEC 8 – DEC 13, 2026 · SCORING RULES</div>
          <h1>HOW TO <span class="gold-line" style="display:inline">SCORE &amp; WIN</span></h1>
          <p class="hero-sub">Invite more users to stay and get real Lucky Gifts from others.</p>
        </header>

        <div class="formula-pill">TOTAL SCORE = USER POINTS + LUCKY GIFT POINTS</div>

        <article class="rule-card">
          <div class="rc-head">
            <div class="rc-title-wrap"><span class="rc-letter">A</span><span class="rc-title">USER POINTS</span></div>
            <span class="cap-pill cyan">NO LIMIT</span>
          </div>
          <div class="rc-hero-line"><span>1 User</span> Stays <span>10 Min Without Leaving</span> = <span>1 Point</span></div>
          <div class="timer-warn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style="flex-shrink:0"><circle cx="12" cy="13" r="8" stroke="#ffd86b" stroke-width="2.2"/><path d="M9 2h6M12 9v4l2.5 1.8" stroke="#ffd86b" stroke-width="2.2" stroke-linecap="round"/></svg>
            <span>Users must stay 10 full minutes in a row — leaving early resets the timer!</span>
          </div>
          <ul class="rc-bullets">
            <li>Room owner does not count.</li>
            <li>1 account or 1 phone counts only once per event.</li>
            <li>The same user can count again in your 2nd event.</li>
          </ul>
        </article>

        <article class="rule-card gift-card">
          <div class="rc-head">
            <div class="rc-title-wrap"><span class="rc-letter">B</span><span class="rc-title">LUCKY GIFT POINTS</span></div>
            <span class="cap-pill gold">MAX 10 PTS / EVENT</span>
          </div>
          <div class="rc-hero-line">Every <span>10,000 Coins</span> = <span>1 Point</span> (Max 100,000 Coins / Event)</div>
          <div class="gift-compare">
            <div class="gc-box yes">
              <div class="gc-head">✓ COUNTS</div>
              <div class="gc-text">Only Lucky Gifts <b>received from OTHER users</b> during your event.</div>
            </div>
            <div class="gc-box no">
              <div class="gc-head">✕ DOES NOT COUNT</div>
              <div class="gc-text"><b>Self-sent gifts = 0 points.</b> Normal gifts &amp; game bets do not count.</div>
            </div>
          </div>
          <div class="gift-sub-note">You must receive Lucky Gifts from other users — sending to yourself does not count.</div>
        </article>

        <button class="modal-trigger" type="button" id="openModalBtn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#8bfce8" stroke-width="2.2"/><path d="M12 10v6M12 7h.01" stroke="#8bfce8" stroke-width="2.4" stroke-linecap="round"/></svg>
          <span>VIEW EXAMPLE &amp; TIE RULES</span>
        </button>

        <a class="cta-primary" href="${regHref}">CLICK HERE TO SIGN IN →</a>

        ${swipeRightBtn('SWIPE RIGHT · TOP 5 REWARDS', 3)}
      </div>
    </section>`;

  /* -------- SLIDE 4: TOP 5 ROOM REWARDS (NO TOP HOST, MIN 10 PTS) -------- */
  const slide4 = `
    <section class="slide" data-slide="3">
      <div class="poster">
        ${masthead()}
        <header class="hero">
          <div class="date-pill">DEC 8 – DEC 13, 2026 · ${cfg.label}</div>
          <h1>TOP 5 <span class="gold-line" style="display:inline">ROOM REWARDS</span></h1>
          <p class="hero-sub">Rank in the Top 5 rooms, win Coins &amp; exclusive items!</p>
        </header>

        <div class="min-score-banner">
          <div class="min-score-ico">10+</div>
          <div>
            <div class="min-score-title">MINIMUM 10 TOTAL POINTS TO WIN</div>
            <div class="min-score-sub">A room must get at least 10 total points across Round 2 to win rewards.</div>
          </div>
        </div>

        <section class="reward-tiers">
          <!-- RANK 1 -->
          <article class="rw-card r1">
            <div class="rw-ribbon">★ NO.1 · CHAMPION</div>
            <div class="rw-head">
              <img class="emblem" src="${A}emblem-1.png" alt="1st Place">
              <div>
                <div class="rw-head-title">1ST PLACE ROOM</div>
                <div class="rw-head-sub">${cfg.coins[0]}K Coins + Frame + Car + Room Logo + On-Top Pin</div>
              </div>
            </div>
            <div class="rewards-3">
              ${rewardTile(`<img src="${A}coins-3d.png" alt="Coins">`, cfg.coins[0] + 'K COINS', 'TO ROOM OWNER')}
              ${rewardTile(`<img src="${A}frame-${cfg.key}.png" alt="Avatar Frame">`, 'AVATAR FRAME', '7 DAYS')}
              ${rewardTile(`<div class="car-box"><img src="${A}car.png" alt="Car"></div>`, 'LUXURY CAR', '7 DAYS')}
            </div>
            <div class="rewards-2">
              ${rewardTile(`<img src="${A}room-logo.png" alt="Room Logo">`, 'ROOM LOGO', '7 DAYS')}
              ${rewardTile(onTopMini(), 'ON TOP PIN', '48 HOURS')}
            </div>
          </article>

          <!-- RANK 2 -->
          <article class="rw-card r2">
            <div class="rw-ribbon">NO.2 · RUNNER-UP</div>
            <div class="rw-head">
              <img class="emblem" src="${A}emblem-2.png" alt="2nd Place">
              <div>
                <div class="rw-head-title">2ND PLACE ROOM</div>
                <div class="rw-head-sub">${cfg.coins[1]}K Coins + Avatar Frame + Room Logo</div>
              </div>
            </div>
            <div class="rewards-3">
              ${rewardTile(`<img src="${A}coins-3d.png" alt="Coins">`, cfg.coins[1] + 'K COINS', 'TO ROOM OWNER')}
              ${rewardTile(`<img src="${A}frame-${cfg.key}.png" alt="Avatar Frame">`, 'AVATAR FRAME', '7 DAYS')}
              ${rewardTile(`<img src="${A}room-logo.png" alt="Room Logo">`, 'ROOM LOGO', '7 DAYS')}
            </div>
          </article>

          <!-- RANK 3 -->
          <article class="rw-card r3">
            <div class="rw-ribbon">NO.3 · THIRD PLACE</div>
            <div class="rw-head">
              <img class="emblem" src="${A}emblem-3.png" alt="3rd Place">
              <div>
                <div class="rw-head-title">3RD PLACE ROOM</div>
                <div class="rw-head-sub">${cfg.coins[2]}K Coins + Avatar Frame + Room Logo</div>
              </div>
            </div>
            <div class="rewards-3">
              ${rewardTile(`<img src="${A}coins-3d.png" alt="Coins">`, cfg.coins[2] + 'K COINS', 'TO ROOM OWNER')}
              ${rewardTile(`<img src="${A}frame-${cfg.key}.png" alt="Avatar Frame">`, 'AVATAR FRAME', '7 DAYS')}
              ${rewardTile(`<img src="${A}room-logo.png" alt="Room Logo">`, 'ROOM LOGO', '7 DAYS')}
            </div>
          </article>

          <!-- RANK 4-5 -->
          <article class="rw-45">
            <div class="badge-45">4–5</div>
            <img src="${A}coins-3d.png" alt="50K Coins">
            <div class="rw-45-txt">
              <b>50K COINS EACH</b>
              <span>Sent directly to the Room Owner (Min 10 total points)</span>
            </div>
          </article>
        </section>

        <div class="note-footer">
          Coin rewards go directly to the room owner.<br>
          <b>Rooms need at least 10 total points in Round 2 to win rewards.</b>
        </div>

        <a class="cta-primary" href="${regHref}">CLICK HERE TO SIGN IN →</a>

        <div class="swipe-wrap">
          <button class="swipe-btn back" type="button" data-go="0">
            <span class="swipe-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="M19 12 H5 M11 6 L5 12 L11 18" stroke="#022026" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span>BACK TO COVER</span>
          </button>
        </div>
      </div>
    </section>`;

  app.innerHTML = `
    <div class="carousel" id="carousel">${slide1}${slide2}${slide3}${slide4}</div>
    <nav class="pager" aria-label="Slide Navigation">
      <button type="button" class="active" data-go="0" aria-label="Round 2 Cover"></button>
      <button type="button" data-go="1" aria-label="Sign Up Rules"></button>
      <button type="button" data-go="2" aria-label="Scoring Rules"></button>
      <button type="button" data-go="3" aria-label="Top 5 Rewards"></button>
    </nav>
    <div class="modal-backdrop" id="exampleModal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
      <div class="modal-box">
        <div class="modal-head">
          <div class="modal-title" id="modalTitle">EXAMPLE &amp; TIE RULES</div>
          <button class="modal-x" type="button" id="closeModalX" aria-label="Close">✕</button>
        </div>
        <div class="modal-section">
          <div class="modal-sec-lbl">★ SCORING EXAMPLE (1 EVENT)</div>
          <div class="modal-sec-txt">
            • <b>30 users</b> stay 10+ min without leaving = <b>30 pts</b><br>
            • <b>150,000</b> Lucky Gift coins from other users = <b>10 pts</b> (event max)<br>
            • <b>Total Event Score: 30 + 10 = 40 pts</b>
          </div>
        </div>
        <div class="modal-section gold">
          <div class="modal-sec-lbl">⚖ IF SCORES ARE TIED</div>
          <div class="modal-sec-txt">
            <b>1.</b> More total <b>User Points</b> across 2 events wins.<br>
            <b>2.</b> Still tied? More <b>Lucky Gift coins received from other users</b> wins.<br>
            <b>Note:</b> Rooms must get at least <b>10 total points</b> to win rewards.
          </div>
        </div>
        <button class="modal-ok" type="button" id="closeModalOk">GOT IT</button>
      </div>
    </div>`;

  const carousel = document.getElementById('carousel');
  const slides = [...document.querySelectorAll('.slide')];
  const dots = [...document.querySelectorAll('.pager button')];
  const modal = document.getElementById('exampleModal');
  const openBtn = document.getElementById('openModalBtn');
  const closeX = document.getElementById('closeModalX');
  const closeOk = document.getElementById('closeModalOk');

  const go = idx => {
    const t = Math.max(0, Math.min(slides.length - 1, idx));
    carousel.scrollTo({ left: t * carousel.clientWidth, behavior: 'smooth' });
    slides[t].scrollTop = 0;
  };

  document.querySelectorAll('[data-go]').forEach(el => {
    el.addEventListener('click', () => go(Number(el.dataset.go)));
  });

  document.querySelectorAll('.cta-primary').forEach(a => {
    let startX = 0, startY = 0;
    a.addEventListener('touchstart', e => {
      if (e.touches && e.touches[0]) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    }, { passive: true });
    a.addEventListener('touchend', e => {
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || !e.changedTouches || !e.changedTouches[0]) return;
      const dx = Math.abs(e.changedTouches[0].clientX - startX);
      const dy = Math.abs(e.changedTouches[0].clientY - startY);
      if (dx < 12 && dy < 12) {
        e.preventDefault();
        window.location.href = href;
      }
    }, { passive: false });
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      e.preventDefault();
      window.location.href = href;
    });
  });

  const openModal = () => modal.classList.add('open');
  const closeModal = () => modal.classList.remove('open');
  openBtn.addEventListener('click', openModal);
  closeX.addEventListener('click', closeModal);
  closeOk.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  let raf = 0;
  carousel.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const idx = Math.round(carousel.scrollLeft / Math.max(1, carousel.clientWidth));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    });
  }, { passive: true });

  window.addEventListener('resize', () => {
    const idx = dots.findIndex(d => d.classList.contains('active'));
    carousel.scrollLeft = Math.max(0, idx) * carousel.clientWidth;
  });

  requestAnimationFrame(() => {
    carousel.scrollLeft = 0;
    slides.forEach(s => { s.scrollTop = 0; });
  });
})();
