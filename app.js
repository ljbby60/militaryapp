/* ==========================================================================
   RallyPoint — Military Community Progressive Web App
   Clean White / Sharp Gold Light-Mode Tactical Interface
   Owner Vault (Triple-Tap Gold Dot -> 2112 -> Face -> Voice -> Private Admin Dispatch)
   Admin Vault (TL -> TR -> BL -> BR -> Middle -> 1305 -> Admin Scan -> Signature)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'rallypoint_pwa_state_v2';
  const ADMIN_PASSCODE = '1305';

  const ACCENT_PRESETS = {
    classic:   { p500: '#c59b27', p600: '#a27c14', p700: '#7f5f0c', p100: '#fbf6e6', p200: '#ebd89d' },
    brass:     { p500: '#a37b16', p600: '#85620d', p700: '#664a07', p100: '#faf4e2', p200: '#e2ce8f' },
    champagne: { p500: '#b88928', p600: '#976e19', p700: '#75530e', p100: '#fcf7eb', p200: '#ead7a4' },
    bronze:    { p500: '#946b2d', p600: '#77531d', p700: '#5a3d13', p100: '#faf3e8', p200: '#e1caa4' }
  };

  const DEFAULT_NAV = [
    { id: 'dfw',      label: 'DFW Hub',  visible: true },
    { id: 'states',   label: 'States',   visible: true },
    { id: 'messages', label: 'Messages', visible: true },
    { id: 'video',    label: 'Video',    visible: true }
  ];

  const DEFAULT_LOCATIONS = [
    {
      id: 'loc-vfw-6796',
      name: 'VFW Post 6796 — Dallas',
      category: 'VFW',
      address: '9179 Garland Rd, Dallas, TX 75218',
      hours: 'Daily 11:00–22:00',
      phone: '(214) 327-9864',
      distance: '6.2 mi',
      checkins: 14,
      notes: 'Active East Dallas post with Veteran Service Officer hours, Friday fellowship dinners, and family support programs.'
    },
    {
      id: 'loc-vfw-8561',
      name: 'VFW Post 8561 — Arlington',
      category: 'VFW',
      address: '3221 W Pioneer Pkwy, Arlington, TX 76013',
      hours: 'Daily 12:00–23:00',
      phone: '(817) 275-7814',
      distance: '11.4 mi',
      checkins: 9,
      notes: 'Central DFW camaraderie post hosting weekly peer check-ins, VA claims workshops, and community rallies.'
    },
    {
      id: 'loc-vfw-5074',
      name: 'VFW Post 5074 — Fort Worth',
      category: 'VFW',
      address: '2501 S Henderson St, Fort Worth, TX 76110',
      hours: 'Tue–Sun 12:00–22:00',
      phone: '(817) 924-5074',
      distance: '18.1 mi',
      checkins: 7,
      notes: 'Historic Fort Worth post offering veteran transition resources, coffee hours, and local chapter briefings.'
    },
    {
      id: 'loc-uso-dfw',
      name: 'USO DFW Airport — Terminal B',
      category: 'USO',
      address: '2400 Aviation Dr, Gate B47, DFW Airport, TX 75261',
      hours: 'Daily 06:00–22:00',
      phone: '(972) 574-2425',
      distance: '9.8 mi',
      checkins: 23,
      notes: 'Full-service airport lounge for active duty, Reserve, Guard, and military families. Quiet rest area, Wi-Fi, and refreshments.'
    },
    {
      id: 'loc-uso-meps',
      name: 'USO Fort Worth MEPS',
      category: 'USO',
      address: '501 W Felix St, Fort Worth, TX 76115',
      hours: 'Mon–Fri 05:30–16:00',
      phone: '(817) 921-1556',
      distance: '19.3 mi',
      checkins: 11,
      notes: 'Family briefing lounge and send-off support center for incoming enlistees and their loved ones.'
    },
    {
      id: 'loc-uso-love',
      name: 'USO Dallas Love Field',
      category: 'USO',
      address: '8008 Herb Kelleher Way, Dallas, TX 75235',
      hours: 'Daily 07:00–20:00',
      phone: '(214) 352-2700',
      distance: '4.9 mi',
      checkins: 8,
      notes: 'Pre-security hospitality center with seating, charging bays, snacks, and local DFW transit assistance.'
    },
    {
      id: 'loc-comm-carswell',
      name: 'NAS JRB Fort Worth Commissary',
      category: 'Commissary',
      address: '1555 Military Pkwy, Bldg 1555, Fort Worth, TX 76127',
      hours: 'Tue–Sun 09:00–19:00',
      phone: '(817) 782-6150',
      distance: '24.5 mi',
      checkins: 19,
      notes: 'DeCA Commissary at Carswell Field with Click2Go curbside pickup, full grocery aisles, and military ID access.'
    },
    {
      id: 'loc-px-nasjrb',
      name: 'NAS JRB Fort Worth NEX / Main PX',
      category: 'PX',
      address: '1551 Military Pkwy, Fort Worth, TX 76127',
      hours: 'Mon–Sat 09:00–19:00',
      phone: '(817) 782-5701',
      distance: '24.6 mi',
      checkins: 16,
      notes: 'Main Navy Exchange / PX offering uniforms, tactical gear, tax-free electronics, barber shop, and optical.'
    },
    {
      id: 'loc-px-gp',
      name: 'Grand Prairie Reserve Complex PX (AAFES)',
      category: 'PX',
      address: '310 Army Reserve Dr, Grand Prairie, TX 75051',
      hours: 'Tue–Sat 09:30–17:30',
      phone: '(972) 262-2110',
      distance: '12.1 mi',
      checkins: 6,
      notes: 'AAFES Express & Military Clothing Sales convenient to mid-cities DFW service members, Guard, and retirees.'
    }
  ];

  const DEFAULT_CUSTOM_BUTTONS = [
    {
      id: 'cbtn-crisis',
      label: 'Veterans Crisis Line · 988 (Press 1)',
      type: 'toast',
      value: '24/7 Confidential Support: Dial 988 then press 1, or text 838255.'
    },
    {
      id: 'cbtn-briefing',
      label: 'Join DFW Video Briefing',
      type: 'tab',
      value: 'video'
    }
  ];

  const ALL_STATES = [
    { code: 'TX', name: 'Texas', region: 'South', base: 'NAS JRB Fort Worth / Fort Cavazos', members: 1420 },
    { code: 'AL', name: 'Alabama', region: 'South', base: 'Redstone Arsenal / Fort Novosel', members: 318 },
    { code: 'AK', name: 'Alaska', region: 'West', base: 'JB Elmendorf-Richardson', members: 204 },
    { code: 'AZ', name: 'Arizona', region: 'West', base: 'Luke AFB / Fort Huachuca', members: 412 },
    { code: 'AR', name: 'Arkansas', region: 'South', base: 'Little Rock AFB', members: 185 },
    { code: 'CA', name: 'California', region: 'West', base: 'Camp Pendleton / Naval Base San Diego', members: 1180 },
    { code: 'CO', name: 'Colorado', region: 'West', base: 'Fort Carson / Peterson SFB', members: 534 },
    { code: 'CT', name: 'Connecticut', region: 'Northeast', base: 'NSB New London', members: 168 },
    { code: 'DE', name: 'Delaware', region: 'Northeast', base: 'Dover AFB', members: 112 },
    { code: 'DC', name: 'Washington, D.C.', region: 'South', base: 'JB Anacostia-Bolling / Pentagon', members: 495 },
    { code: 'FL', name: 'Florida', region: 'South', base: 'MacDill AFB / NAS Jacksonville', members: 986 },
    { code: 'GA', name: 'Georgia', region: 'South', base: 'Fort Moore / Fort Stewart', members: 742 },
    { code: 'HI', name: 'Hawaii', region: 'West', base: 'JB Pearl Harbor-Hickam / Schofield', members: 468 },
    { code: 'ID', name: 'Idaho', region: 'West', base: 'Mountain Home AFB', members: 154 },
    { code: 'IL', name: 'Illinois', region: 'Midwest', base: 'NS Great Lakes / Scott AFB', members: 389 },
    { code: 'IN', name: 'Indiana', region: 'Midwest', base: 'Camp Atterbury / Grissom ARB', members: 224 },
    { code: 'IA', name: 'Iowa', region: 'Midwest', base: 'Camp Dodge', members: 136 },
    { code: 'KS', name: 'Kansas', region: 'Midwest', base: 'Fort Riley / Fort Leavenworth', members: 312 },
    { code: 'KY', name: 'Kentucky', region: 'South', base: 'Fort Campbell / Fort Knox', members: 478 },
    { code: 'LA', name: 'Louisiana', region: 'South', base: 'Fort Johnson / Barksdale AFB', members: 305 },
    { code: 'ME', name: 'Maine', region: 'Northeast', base: 'Portsmouth Naval Shipyard', members: 119 },
    { code: 'MD', name: 'Maryland', region: 'South', base: 'Fort Meade / USNA Annapolis', members: 520 },
    { code: 'MA', name: 'Massachusetts', region: 'Northeast', base: 'Hanscom AFB / JB Cape Cod', members: 245 },
    { code: 'MI', name: 'Michigan', region: 'Midwest', base: 'Selfridge ANGB', members: 274 },
    { code: 'MN', name: 'Minnesota', region: 'Midwest', base: 'Camp Ripley', members: 198 },
    { code: 'MS', name: 'Mississippi', region: 'South', base: 'Keesler AFB / Camp Shelby', members: 242 },
    { code: 'MO', name: 'Missouri', region: 'Midwest', base: 'Fort Leonard Wood / Whiteman AFB', members: 344 },
    { code: 'MT', name: 'Montana', region: 'West', base: 'Malmstrom AFB', members: 128 },
    { code: 'NE', name: 'Nebraska', region: 'Midwest', base: 'Offutt AFB', members: 215 },
    { code: 'NV', name: 'Nevada', region: 'West', base: 'Nellis AFB / NAS Fallon', members: 332 },
    { code: 'NH', name: 'New Hampshire', region: 'Northeast', base: 'Pease ANGB', members: 109 },
    { code: 'NJ', name: 'New Jersey', region: 'Northeast', base: 'JB McGuire-Dix-Lakehurst', members: 318 },
    { code: 'NM', name: 'New Mexico', region: 'West', base: 'Kirtland AFB / Holloman AFB', members: 246 },
    { code: 'NY', name: 'New York', region: 'Northeast', base: 'Fort Drum / West Point', members: 540 },
    { code: 'NC', name: 'North Carolina', region: 'South', base: 'Fort Liberty / Camp Lejeune', members: 1045 },
    { code: 'ND', name: 'North Dakota', region: 'Midwest', base: 'Minot AFB / Grand Forks AFB', members: 132 },
    { code: 'OH', name: 'Ohio', region: 'Midwest', base: 'Wright-Patterson AFB', members: 418 },
    { code: 'OK', name: 'Oklahoma', region: 'South', base: 'Fort Sill / Tinker AFB', members: 394 },
    { code: 'OR', name: 'Oregon', region: 'West', base: 'Portland ANGB', members: 176 },
    { code: 'PA', name: 'Pennsylvania', region: 'Northeast', base: 'Carlisle Barracks / NSA Mechanicsburg', members: 382 },
    { code: 'RI', name: 'Rhode Island', region: 'Northeast', base: 'NS Newport', members: 124 },
    { code: 'SC', name: 'South Carolina', region: 'South', base: 'Fort Jackson / MCRD Parris Island', members: 562 },
    { code: 'SD', name: 'South Dakota', region: 'Midwest', base: 'Ellsworth AFB', members: 122 },
    { code: 'TN', name: 'Tennessee', region: 'South', base: 'NSA Mid-South / Fort Campbell', members: 416 },
    { code: 'UT', name: 'Utah', region: 'West', base: 'Hill AFB', members: 238 },
    { code: 'VT', name: 'Vermont', region: 'Northeast', base: 'Camp Johnson', members: 84 },
    { code: 'VA', name: 'Virginia', region: 'South', base: 'NS Norfolk / MCB Quantico', members: 1120 },
    { code: 'WA', name: 'Washington', region: 'West', base: 'JB Lewis-McChord / NB Kitsap', members: 688 },
    { code: 'WV', name: 'West Virginia', region: 'South', base: 'Camp Dawson', members: 118 },
    { code: 'WI', name: 'Wisconsin', region: 'Midwest', base: 'Fort McCoy', members: 194 },
    { code: 'WY', name: 'Wyoming', region: 'West', base: 'F.E. Warren AFB', members: 106 }
  ];

  const SAMPLE_MEMBERS = [
    { name: 'SGT Marcus Vance', initials: 'MV', branch: 'Army', city: 'Fort Worth', online: true },
    { name: 'PO1 Elena Reyes', initials: 'ER', branch: 'Navy', city: 'Arlington', online: true },
    { name: 'SSgt Devon Brooks', initials: 'DB', branch: 'Marines', city: 'Dallas', online: true },
    { name: 'TSgt Hannah Lindqvist', initials: 'HL', branch: 'Air Force', city: 'Plano', online: false },
    { name: 'Spc4 Caleb Ortiz', initials: 'CO', branch: 'Space Force', city: 'Irving', online: true }
  ];

  const DEFAULT_THREADS = [
    {
      id: 'thread-dfw',
      name: 'DFW Sector — All Hands',
      subtitle: '48 verified members · Dallas–Fort Worth',
      initials: 'DF',
      unread: 2,
      messages: [
        { from: 'SGT Marcus Vance', incoming: true, text: 'Morning squad — heading to VFW Post 6796 around 1800 if anyone wants to link up.', time: '09:14' },
        { from: 'PO1 Elena Reyes', incoming: true, text: 'Copy that! Stopping by NAS JRB Commissary first then rolling over.', time: '09:22' },
        { from: 'You', incoming: false, text: 'Roger, I will be there by 1815 with updates on the Texas chapter.', time: '09:26' }
      ]
    },
    {
      id: 'thread-marcus',
      name: 'SGT Marcus Vance',
      subtitle: 'U.S. Army · Fort Worth, TX',
      initials: 'MV',
      unread: 1,
      messages: [
        { from: 'SGT Marcus Vance', incoming: true, text: 'Appreciate the heads up on the Arlington VFW claims clinic. Bringing two buddies from Ft. Cavazos.', time: '08:45' }
      ]
    },
    {
      id: 'thread-elena',
      name: 'PO1 Elena Reyes',
      subtitle: 'U.S. Navy · NAS JRB Fort Worth',
      initials: 'ER',
      unread: 0,
      messages: [
        { from: 'PO1 Elena Reyes', incoming: true, text: 'USO Terminal B at DFW is fully stocked today if any inbound troops need a lift.', time: 'Yesterday' }
      ]
    },
    {
      id: 'thread-devon',
      name: 'SSgt Devon Brooks',
      subtitle: 'USMC · Arlington, TX',
      initials: 'DB',
      unread: 0,
      messages: [
        { from: 'SSgt Devon Brooks', incoming: true, text: 'Ready for the Sunday video briefing whenever you spin up the room.', time: 'Yesterday' }
      ]
    }
  ];

  const DEFAULT_STATE_POSTS = {
    TX: [
      { author: 'SGT Marcus Vance', branch: 'Army', time: '2h ago', body: 'Coffee & benefits Q&A at VFW Post 6796 (Garland Rd) this Saturday at 0900. All branches and families welcome.' },
      { author: 'PO1 Elena Reyes', branch: 'Navy', time: '5h ago', body: 'NAS JRB Fort Worth Commissary Click2Go slots are wide open for tomorrow morning.' }
    ],
    CA: [
      { author: 'Cpl Nate Alvarez', branch: 'Marines', time: '3h ago', body: 'Oceanside / Camp Pendleton rally this Friday — DM for location.' }
    ],
    NC: [
      { author: 'SFC Jordan Hale', branch: 'Army', time: '4h ago', body: 'Fort Liberty transitioning vets networking mixer at 1730.' }
    ]
  };

  function createDefaultState() {
    return {
      branding: {
        title: 'RallyPoint',
        subtitle: 'DFW MILITARY COMMUNITY · 50-STATE NETWORK',
        announcement: '',
        accent: 'classic',
        passcode: '2112'
      },
      shutdown: {
        active: false,
        headline: 'System Temporarily Offline',
        message: 'RallyPoint community services have been placed in secure standby by Command Operations. Normal access will resume shortly.'
      },
      nav: JSON.parse(JSON.stringify(DEFAULT_NAV)),
      locations: JSON.parse(JSON.stringify(DEFAULT_LOCATIONS)),
      checkedInIds: [],
      customButtons: JSON.parse(JSON.stringify(DEFAULT_CUSTOM_BUTTONS)),
      threads: JSON.parse(JSON.stringify(DEFAULT_THREADS)),
      statePosts: JSON.parse(JSON.stringify(DEFAULT_STATE_POSTS)),
      // Private Owner-to-Admin Messaging & Change Request Queue
      adminDispatch: [
        {
          id: 'disp-welcome',
          from: 'Admin',
          kind: 'reply',
          summary: 'Private Owner ↔ Admin channel ready. Send any site edits, new locations, or notes here and I will publish them live to RallyPoint.',
          payload: null,
          status: 'reply',
          time: formatNow()
        }
      ],
      // Admin Signature Authentication Storage (first-time setup + verification)
      adminAuth: {
        signatureDataUrl: null,
        signatureProfile: null
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        ...base,
        ...parsed,
        branding: { ...base.branding, ...(parsed.branding || {}) },
        shutdown: { ...base.shutdown, ...(parsed.shutdown || {}) },
        nav: Array.isArray(parsed.nav) && parsed.nav.length ? parsed.nav : base.nav,
        locations: Array.isArray(parsed.locations) ? parsed.locations : base.locations,
        customButtons: Array.isArray(parsed.customButtons) ? parsed.customButtons : base.customButtons,
        threads: Array.isArray(parsed.threads) && parsed.threads.length ? parsed.threads : base.threads,
        statePosts: parsed.statePosts || base.statePosts,
        checkedInIds: Array.isArray(parsed.checkedInIds) ? parsed.checkedInIds : [],
        adminDispatch: Array.isArray(parsed.adminDispatch) && parsed.adminDispatch.length ? parsed.adminDispatch : base.adminDispatch,
        adminAuth: { ...base.adminAuth, ...(parsed.adminAuth || {}) }
      };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  // Runtime UI state
  const ui = {
    activeTab: state.nav.find((n) => n.visible)?.id || 'dfw',
    locSearch: '',
    locCategory: 'All',
    stateSearch: '',
    stateRegion: 'All',
    selectedStateCode: null,
    activeThreadId: state.threads[0]?.id || null,
    video: {
      inCall: false,
      peerName: 'DFW Command Briefing Room',
      peerInitials: 'HQ',
      muted: false,
      camOff: false,
      liveStream: null,
      seconds: 0,
      timerId: null
    },
    vault: {
      open: false,
      stage: 'passcode',
      pin: '',
      timers: []
    },
    ownerTab: 'dispatch',
    ownerDraftNav: JSON.parse(JSON.stringify(state.nav)),
    ownerDraftAccent: state.branding.accent,
    adminVault: {
      open: false,
      stage: 'passcode',
      pin: '',
      reregisterMode: false,
      timers: []
    },
    adminTab: 'inbox'
  };

  /* ========================================================================
     UTILITIES
     ======================================================================== */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNow() {
    return new Date().toTimeString().slice(0, 5);
  }

  function formatDuration(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3000);
  }

  function navIconSvg(id) {
    switch (id) {
      case 'dfw':
        return '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>';
      case 'states':
        return '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
      case 'messages':
        return '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
      case 'video':
        return '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>';
      default:
        return '';
    }
  }

  /* ========================================================================
     THEME, BRANDING, SHUTDOWN & NAVIGATION RENDERING
     ======================================================================== */
  function applyBrandingAndState() {
    const preset = ACCENT_PRESETS[state.branding.accent] || ACCENT_PRESETS.classic;
    const root = document.documentElement;
    root.style.setProperty('--gold-500', preset.p500);
    root.style.setProperty('--gold-600', preset.p600);
    root.style.setProperty('--gold-700', preset.p700);
    root.style.setProperty('--gold-100', preset.p100);
    root.style.setProperty('--gold-200', preset.p200);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', preset.p500);

    document.title = `${state.branding.title} — Military Community Network`;
    document.getElementById('brand-title').textContent = state.branding.title;
    document.getElementById('shutdown-brand-title').textContent = state.branding.title;
    document.getElementById('brand-subtitle').textContent = state.branding.subtitle;

    const banner = document.getElementById('announcement-banner');
    const annText = document.getElementById('announcement-text');
    if (state.branding.announcement && state.branding.announcement.trim()) {
      annText.textContent = state.branding.announcement.trim();
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }

    renderCustomButtonsBar();

    const shutdownEl = document.getElementById('shutdown-screen');
    document.getElementById('shutdown-headline').textContent = state.shutdown.headline;
    document.getElementById('shutdown-message').textContent = state.shutdown.message;
    document.getElementById('shutdown-timestamp').textContent = `${new Date().toISOString().slice(11, 16)} UTC`;
    shutdownEl.classList.toggle('hidden', !state.shutdown.active);
  }

  function renderCustomButtonsBar() {
    const bar = document.getElementById('custom-buttons-bar');
    if (!state.customButtons.length) {
      bar.innerHTML = '';
      return;
    }
    bar.innerHTML = state.customButtons
      .map(
        (btn) => `
        <button type="button" class="quick-action-chip" data-cbtn-id="${escapeHtml(btn.id)}">
          <span>★</span>
          <span>${escapeHtml(btn.label)}</span>
        </button>`
      )
      .join('');

    bar.querySelectorAll('.quick-action-chip').forEach((el) => {
      el.addEventListener('click', () => {
        const item = state.customButtons.find((b) => b.id === el.dataset.cbtnId);
        if (!item) return;
        if (item.type === 'url') {
          const href = /^https?:\/\//i.test(item.value) ? item.value : `https://${item.value}`;
          window.open(href, '_blank', 'noopener,noreferrer');
        } else if (item.type === 'tab') {
          const target = item.value.toLowerCase().trim();
          if (state.nav.some((n) => n.id === target)) switchTab(target);
          else showToast(`Tab "${item.value}" not found.`);
        } else {
          showToast(item.value);
        }
      });
    });
  }

  function renderNavigation() {
    const visibleNav = state.nav.filter((n) => n.visible !== false);
    if (!visibleNav.some((n) => n.id === ui.activeTab) && visibleNav.length) {
      ui.activeTab = visibleNav[0].id;
    }

    const totalUnread = state.threads.reduce((acc, t) => acc + (t.unread || 0), 0);

    const desktopNav = document.getElementById('desktop-nav');
    desktopNav.innerHTML = visibleNav
      .map(
        (item) => `
        <button type="button" class="desktop-nav-btn ${ui.activeTab === item.id ? 'active' : ''}" data-tab="${item.id}">
          ${navIconSvg(item.id)}
          <span>${escapeHtml(item.label)}</span>
          ${item.id === 'messages' && totalUnread > 0 ? `<span class="state-count">${totalUnread}</span>` : ''}
        </button>`
      )
      .join('');

    const mobileNav = document.getElementById('mobile-nav');
    mobileNav.innerHTML = visibleNav
      .map(
        (item) => `
        <button type="button" class="mobile-nav-btn ${ui.activeTab === item.id ? 'active' : ''}" data-tab="${item.id}">
          ${navIconSvg(item.id)}
          <span>${escapeHtml(item.label)}</span>
          ${item.id === 'messages' && totalUnread > 0 ? `<span class="nav-badge-count">${totalUnread}</span>` : ''}
        </button>`
      )
      .join('');

    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
  }

  function switchTab(tabId) {
    ui.activeTab = tabId;
    if (tabId !== 'states') ui.selectedStateCode = null;
    renderNavigation();
    renderMainView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ========================================================================
     COMMUNITY VIEWS (DFW, STATES, MESSAGES, VIDEO)
     ======================================================================== */
  function renderMainView() {
    const main = document.getElementById('app-main');
    switch (ui.activeTab) {
      case 'dfw': renderDFWView(main); break;
      case 'states': renderStatesView(main); break;
      case 'messages': renderMessagesView(main); break;
      case 'video': renderVideoView(main); break;
      default: renderDFWView(main);
    }
  }

  function renderDFWView(container) {
    const categories = ['All', 'VFW', 'USO', 'Commissary', 'PX'];
    const extraCats = [...new Set(state.locations.map((l) => l.category))].filter((c) => !categories.includes(c));
    const allCats = [...categories, ...extraCats];

    const q = ui.locSearch.trim().toLowerCase();
    const filtered = state.locations.filter((loc) => {
      const catMatch = ui.locCategory === 'All' || loc.category === ui.locCategory;
      const textMatch =
        !q ||
        loc.name.toLowerCase().includes(q) ||
        loc.address.toLowerCase().includes(q) ||
        loc.category.toLowerCase().includes(q) ||
        (loc.notes || '').toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    const totalCheckins = state.locations.reduce((s, l) => s + (l.checkins || 0), 0);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <p class="page-kicker">DALLAS–FORT WORTH SECTOR</p>
          <h2 class="page-title">DFW Military Locations</h2>
          <p class="page-desc">Verified VFW posts, USO lounges, commissaries, and PX exchanges across DFW.</p>
        </div>
      </div>

      <div class="stats-strip">
        <div class="stat-tile">
          <div class="stat-value">${state.locations.length}</div>
          <div class="stat-label">DFW Hubs</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">${totalCheckins}</div>
          <div class="stat-label">Checked In Now</div>
        </div>
        <div class="stat-tile">
          <div class="stat-value">50+DC</div>
          <div class="stat-label">State Chapters</div>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="search" id="loc-search-input" class="search-input" placeholder="Search VFW, USO, NAS JRB, Arlington…" value="${escapeHtml(ui.locSearch)}">
        </div>
        <div class="filter-pills">
          ${allCats
            .map((c) => `<button type="button" class="pill-btn ${ui.locCategory === c ? 'active' : ''}" data-cat="${escapeHtml(c)}">${escapeHtml(c === 'PX' ? 'PX / Exchange' : c)}</button>`)
            .join('')}
        </div>
      </div>

      <div class="cards-grid">
        ${
          filtered.length
            ? filtered
                .map((loc) => {
                  const isChecked = state.checkedInIds.includes(loc.id);
                  const catClass =
                    loc.category === 'USO' ? 'cat-uso'
                      : loc.category === 'Commissary' ? 'cat-commissary'
                      : loc.category === 'PX' ? 'cat-px' : '';
                  const mapUrl = `https://maps.apple.com/?q=${encodeURIComponent(loc.address)}`;
                  return `
                  <article class="card">
                    <div class="loc-card-top">
                      <span class="cat-badge ${catClass}">${escapeHtml(loc.category)}</span>
                      <span class="loc-distance">${escapeHtml(loc.distance || 'DFW')}</span>
                    </div>
                    <h3 class="loc-name">${escapeHtml(loc.name)}</h3>
                    <p class="loc-address">${escapeHtml(loc.address)}</p>
                    <div class="loc-meta-row">
                      <span>🕒 ${escapeHtml(loc.hours || 'Call for hours')}</span>
                      <span>● ${loc.checkins || 0} here</span>
                    </div>
                    <div class="loc-actions">
                      <button type="button" class="btn-outline btn-checkin ${isChecked ? 'checked' : ''}" data-checkin-id="${escapeHtml(loc.id)}">
                        ${isChecked ? '✓ Checked In' : 'Check In'}
                      </button>
                      <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline">Directions</a>
                      <button type="button" class="btn-outline" data-detail-id="${escapeHtml(loc.id)}">Info</button>
                    </div>
                  </article>`;
                })
                .join('')
            : `<div class="card"><p style="margin:0;color:var(--ink-secondary)">No DFW locations matched your filter.</p></div>`
        }
      </div>
    `;

    const searchInput = document.getElementById('loc-search-input');
    searchInput.addEventListener('input', (e) => {
      ui.locSearch = e.target.value;
      renderDFWView(container);
      const next = document.getElementById('loc-search-input');
      if (next) {
        next.focus();
        next.setSelectionRange(next.value.length, next.value.length);
      }
    });

    container.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.locCategory = btn.dataset.cat;
        renderDFWView(container);
      });
    });

    container.querySelectorAll('[data-checkin-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.checkinId;
        const loc = state.locations.find((l) => l.id === id);
        if (!loc) return;
        const idx = state.checkedInIds.indexOf(id);
        if (idx >= 0) {
          state.checkedInIds.splice(idx, 1);
          loc.checkins = Math.max(0, (loc.checkins || 1) - 1);
          showToast(`Checked out of ${loc.name}`);
        } else {
          state.checkedInIds.push(id);
          loc.checkins = (loc.checkins || 0) + 1;
          showToast(`Checked in at ${loc.name}`);
        }
        saveState();
        renderDFWView(container);
      });
    });

    container.querySelectorAll('[data-detail-id]').forEach((btn) => {
      btn.addEventListener('click', () => openLocationDetail(btn.dataset.detailId));
    });
  }

  function openLocationDetail(locId) {
    const loc = state.locations.find((l) => l.id === locId);
    if (!loc) return;
    const body = document.getElementById('detail-modal-body');
    const mapUrl = `https://maps.apple.com/?q=${encodeURIComponent(loc.address)}`;
    body.innerHTML = `
      <span class="cat-badge">${escapeHtml(loc.category)}</span>
      <h2 id="detail-modal-title" style="margin:10px 0 6px;font-family:var(--font-display);font-size:1.3rem;">${escapeHtml(loc.name)}</h2>
      <p style="margin:0 0 12px;color:var(--ink-secondary);font-size:0.9rem;">${escapeHtml(loc.address)}</p>
      <div style="background:var(--bg-subtle);border:1px solid var(--border-light);border-radius:12px;padding:12px;margin-bottom:14px;font-size:0.85rem;display:grid;gap:6px;">
        <div><strong>Hours:</strong> ${escapeHtml(loc.hours || 'Verify locally')}</div>
        <div><strong>Phone:</strong> ${escapeHtml(loc.phone || 'Directory listed')}</div>
        <div><strong>Active Members:</strong> ${loc.checkins || 0} checked in</div>
      </div>
      <p style="margin:0 0 16px;font-size:0.88rem;color:var(--ink-secondary);">${escapeHtml(loc.notes || 'Verified military community hub.')}</p>
      <a href="${mapUrl}" target="_blank" rel="noopener noreferrer" class="btn-gold-solid full-width" style="text-decoration:none;">Open in Maps</a>
    `;
    document.getElementById('detail-modal').classList.remove('hidden');
  }

  function renderStatesView(container) {
    if (ui.selectedStateCode) {
      renderStateChapterDetail(container, ui.selectedStateCode);
      return;
    }

    const regions = ['All', 'South', 'West', 'Midwest', 'Northeast'];
    const q = ui.stateSearch.trim().toLowerCase();
    const filtered = ALL_STATES.filter((st) => {
      const regMatch = ui.stateRegion === 'All' || st.region === ui.stateRegion;
      const txtMatch =
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.code.toLowerCase().includes(q) ||
        st.base.toLowerCase().includes(q);
      return regMatch && txtMatch;
    });

    container.innerHTML = `
      <div class="page-header">
        <div>
          <p class="page-kicker">CONUS + OCONUS DIRECTORY</p>
          <h2 class="page-title">State-by-State Networking</h2>
          <p class="page-desc">Connect with service members, veterans, and local chapters across all 50 states &amp; DC.</p>
        </div>
      </div>

      <div class="home-sector-banner">
        <div>
          <p class="page-kicker">HOME SECTOR · FEATURED CHAPTER</p>
          <h3>Texas (TX) — DFW &amp; Statewide Network</h3>
          <p>1,420 active members · NAS JRB Fort Worth, Fort Cavazos, JBSA San Antonio</p>
        </div>
        <button type="button" class="btn-gold-solid" id="open-tx-chapter-btn">Open TX Chapter</button>
      </div>

      <div class="toolbar">
        <div class="search-wrap">
          <svg class="search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input type="search" id="state-search-input" class="search-input" placeholder="Search state, code, or base…" value="${escapeHtml(ui.stateSearch)}">
        </div>
        <div class="filter-pills">
          ${regions
            .map((r) => `<button type="button" class="pill-btn ${ui.stateRegion === r ? 'active' : ''}" data-region="${r}">${r}</button>`)
            .join('')}
        </div>
      </div>

      <div class="states-grid">
        ${filtered
          .map(
            (st) => `
          <button type="button" class="state-card ${st.code === 'TX' ? 'featured-tx' : ''}" data-state-code="${st.code}">
            <div class="state-card-head">
              <span class="state-abbr">${st.code}</span>
              <span class="state-count">${st.members.toLocaleString()}</span>
            </div>
            <span class="state-name">${escapeHtml(st.name)}</span>
            <span class="state-base">${escapeHtml(st.base)}</span>
          </button>`
          )
          .join('')}
      </div>
    `;

    document.getElementById('open-tx-chapter-btn').addEventListener('click', () => {
      ui.selectedStateCode = 'TX';
      renderStatesView(container);
    });

    const sInput = document.getElementById('state-search-input');
    sInput.addEventListener('input', (e) => {
      ui.stateSearch = e.target.value;
      renderStatesView(container);
      const next = document.getElementById('state-search-input');
      if (next) {
        next.focus();
        next.setSelectionRange(next.value.length, next.value.length);
      }
    });

    container.querySelectorAll('[data-region]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.stateRegion = btn.dataset.region;
        renderStatesView(container);
      });
    });

    container.querySelectorAll('[data-state-code]').forEach((card) => {
      card.addEventListener('click', () => {
        ui.selectedStateCode = card.dataset.stateCode;
        renderStatesView(container);
      });
    });
  }

  function renderStateChapterDetail(container, code) {
    const st = ALL_STATES.find((s) => s.code === code) || ALL_STATES[0];
    const posts = state.statePosts[st.code] || [
      {
        author: 'Chapter Coordinator',
        branch: 'All Branches',
        time: 'Pinned',
        body: `Welcome to the ${st.name} RallyPoint network (${st.base}). Drop a check-in below to connect with local members.`
      }
    ];

    container.innerHTML = `
      <div class="back-row">
        <button type="button" class="btn-outline" id="back-to-states-btn">← All 50 States</button>
      </div>

      <div class="page-header">
        <div>
          <p class="page-kicker">${escapeHtml(st.region.toUpperCase())} REGION · CHAPTER ${st.code}</p>
          <h2 class="page-title">${escapeHtml(st.name)} Network</h2>
          <p class="page-desc">Primary Hubs: ${escapeHtml(st.base)} · ${st.members.toLocaleString()} verified members</p>
        </div>
      </div>

      <div class="chapter-layout">
        <div class="card">
          <h3 style="margin:0 0 10px;font-family:var(--font-display);font-size:1rem;">Active Members in ${escapeHtml(st.code)}</h3>
          ${SAMPLE_MEMBERS.map(
            (m) => `
            <div class="member-row">
              <div class="member-info">
                <div class="avatar-circle">${m.initials}</div>
                <div>
                  <div class="member-name">${escapeHtml(m.name)}</div>
                  <div class="member-sub">${escapeHtml(m.branch)} · ${st.code === 'TX' ? escapeHtml(m.city) : escapeHtml(st.name)} ${m.online ? '· ● Online' : ''}</div>
                </div>
              </div>
              <div class="member-btns">
                <button type="button" class="btn-outline" data-dm-member="${escapeHtml(m.name)}" data-dm-sub="${escapeHtml(m.branch + ' · ' + st.name)}" data-dm-init="${m.initials}">Message</button>
                <button type="button" class="btn-outline" data-call-member="${escapeHtml(m.name)}" data-call-init="${m.initials}">Call</button>
              </div>
            </div>`
          ).join('')}
        </div>

        <div class="card">
          <h3 style="margin:0 0 10px;font-family:var(--font-display);font-size:1rem;">${escapeHtml(st.name)} Rally Board</h3>
          <form id="state-post-form" class="rally-post-form">
            <div class="mini-row">
              <input type="text" id="post-author" class="text-input" value="Joseph" placeholder="Your name / rank" required>
              <select id="post-branch" class="text-input">
                <option>U.S. Army</option>
                <option>U.S. Navy</option>
                <option>U.S. Air Force</option>
                <option>USMC</option>
                <option>Space Force</option>
                <option>Coast Guard</option>
                <option>National Guard</option>
              </select>
            </div>
            <input type="text" id="post-body" class="text-input" placeholder="Post a check-in, meetup, or resource for ${escapeHtml(st.code)}…" required>
            <button type="submit" class="btn-gold-solid">Post to ${st.code} Board</button>
          </form>

          <div>
            ${posts
              .map(
                (p) => `
              <div class="rally-post-item">
                <div class="rally-post-meta">
                  <span class="rally-post-author">${escapeHtml(p.author)} · ${escapeHtml(p.branch)}</span>
                  <span>${escapeHtml(p.time)}</span>
                </div>
                <p class="rally-post-body">${escapeHtml(p.body)}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('back-to-states-btn').addEventListener('click', () => {
      ui.selectedStateCode = null;
      renderStatesView(container);
    });

    document.getElementById('state-post-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const author = document.getElementById('post-author').value.trim() || 'Member';
      const branch = document.getElementById('post-branch').value;
      const body = document.getElementById('post-body').value.trim();
      if (!body) return;
      if (!state.statePosts[st.code]) state.statePosts[st.code] = [...posts];
      state.statePosts[st.code].unshift({ author, branch, time: 'Just now', body });
      saveState();
      showToast(`Posted to ${st.name} Rally Board`);
      renderStateChapterDetail(container, st.code);
    });

    container.querySelectorAll('[data-dm-member]').forEach((btn) => {
      btn.addEventListener('click', () => openOrCreateThread(btn.dataset.dmMember, btn.dataset.dmSub, btn.dataset.dmInit));
    });

    container.querySelectorAll('[data-call-member]').forEach((btn) => {
      btn.addEventListener('click', () => startVideoCall(btn.dataset.callMember, btn.dataset.callInit));
    });
  }

  function openOrCreateThread(name, subtitle, initials) {
    let existing = state.threads.find((t) => t.name === name);
    if (!existing) {
      existing = {
        id: 'thread-' + Date.now(),
        name,
        subtitle,
        initials,
        unread: 0,
        messages: [
          { from: name, incoming: true, text: 'Hey! Connected via RallyPoint network. Good to link up.', time: formatNow() }
        ]
      };
      state.threads.unshift(existing);
      saveState();
    }
    ui.activeThreadId = existing.id;
    switchTab('messages');
  }

  function renderMessagesView(container) {
    const activeThread = state.threads.find((t) => t.id === ui.activeThreadId) || state.threads[0];
    if (activeThread && activeThread.unread > 0) {
      activeThread.unread = 0;
      saveState();
      renderNavigation();
    }

    container.innerHTML = `
      <div class="page-header">
        <div>
          <p class="page-kicker">ENCRYPTED PEER COMMS</p>
          <h2 class="page-title">Messages</h2>
          <p class="page-desc">Direct messaging and DFW unit channels.</p>
        </div>
      </div>

      <div class="messages-shell">
        <div class="threads-panel">
          <div class="panel-subheader">
            <h3>Channels &amp; Direct</h3>
            <span class="mono-meta">${state.threads.length} ACTIVE</span>
          </div>
          <div>
            ${state.threads
              .map((t) => {
                const last = t.messages[t.messages.length - 1];
                return `
                <button type="button" class="thread-item ${activeThread && t.id === activeThread.id ? 'active' : ''}" data-thread-id="${escapeHtml(t.id)}">
                  <div class="avatar-circle">${escapeHtml(t.initials)}</div>
                  <div class="thread-copy">
                    <div class="thread-top">
                      <span class="thread-name">${escapeHtml(t.name)}</span>
                      <span class="thread-time">${escapeHtml(last ? last.time : '')}</span>
                    </div>
                    <p class="thread-preview">${escapeHtml(last ? last.text : 'No messages yet')}</p>
                  </div>
                </button>`;
              })
              .join('')}
          </div>
        </div>

        <div class="chat-panel">
          ${
            activeThread
              ? `
            <div class="panel-subheader">
              <div>
                <h3>${escapeHtml(activeThread.name)}</h3>
                <div class="member-sub">${escapeHtml(activeThread.subtitle)}</div>
              </div>
              <button type="button" class="btn-outline" id="chat-video-btn">Video Call</button>
            </div>
            <div class="chat-messages" id="chat-messages-scroll">
              ${activeThread.messages
                .map(
                  (m) => `
                <div class="msg-bubble ${m.incoming ? 'incoming' : 'outgoing'}">
                  ${m.incoming ? `<div class="msg-sender">${escapeHtml(m.from)}</div>` : ''}
                  <div>${escapeHtml(m.text)}</div>
                  <div class="msg-time">${escapeHtml(m.time)}</div>
                </div>`
                )
                .join('')}
            </div>
            <div class="quick-replies">
              <button type="button" class="quick-reply-btn" data-qr="Copy that, on my way.">Copy that, on my way.</button>
              <button type="button" class="quick-reply-btn" data-qr="At VFW Post 6796 now.">At VFW Post 6796 now.</button>
              <button type="button" class="quick-reply-btn" data-qr="Ready for a quick video call?">Ready for video call?</button>
            </div>
            <form id="chat-composer-form" class="chat-composer">
              <input type="text" id="chat-input" class="text-input" placeholder="Send encrypted message…" autocomplete="off" required>
              <button type="submit" class="btn-gold-solid">Send</button>
            </form>`
              : ''
          }
        </div>
      </div>
    `;

    const scrollBox = document.getElementById('chat-messages-scroll');
    if (scrollBox) scrollBox.scrollTop = scrollBox.scrollHeight;

    container.querySelectorAll('[data-thread-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.activeThreadId = btn.dataset.threadId;
        renderMessagesView(container);
      });
    });

    const videoBtn = document.getElementById('chat-video-btn');
    if (videoBtn && activeThread) {
      videoBtn.addEventListener('click', () => startVideoCall(activeThread.name, activeThread.initials));
    }

    container.querySelectorAll('[data-qr]').forEach((btn) => {
      btn.addEventListener('click', () => sendMessageToActiveThread(btn.dataset.qr));
    });

    const form = document.getElementById('chat-composer-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('chat-input');
        const text = input.value.trim();
        if (!text) return;
        input.value = '';
        sendMessageToActiveThread(text);
      });
    }
  }

  function sendMessageToActiveThread(text) {
    const thread = state.threads.find((t) => t.id === ui.activeThreadId);
    if (!thread) return;
    thread.messages.push({ from: 'You', incoming: false, text, time: formatNow() });
    saveState();
    renderMainView();

    const replyTargetId = thread.id;
    const replies = [
      'Roger that — see you there!',
      'Solid copy. Appreciate the update.',
      'Standing by on RallyPoint. Let me know when you roll in.',
      'Received! Passing this along to the DFW crew.'
    ];
    setTimeout(() => {
      const target = state.threads.find((t) => t.id === replyTargetId);
      if (!target) return;
      target.messages.push({
        from: target.name.includes('Sector') ? 'SGT Marcus Vance' : target.name,
        incoming: true,
        text: replies[Math.floor(Math.random() * replies.length)],
        time: formatNow()
      });
      saveState();
      if (ui.activeTab === 'messages') renderMainView();
    }, 1100);
  }

  function startVideoCall(peerName, peerInitials) {
    ui.video.peerName = peerName || 'DFW Command Briefing Room';
    ui.video.peerInitials = peerInitials || 'HQ';
    ui.video.inCall = true;
    ui.video.seconds = 0;
    clearInterval(ui.video.timerId);
    ui.video.timerId = setInterval(() => {
      ui.video.seconds += 1;
      const timerEl = document.getElementById('video-call-timer');
      if (timerEl) timerEl.textContent = formatDuration(ui.video.seconds);
    }, 1000);
    switchTab('video');
    showToast(`Encrypted video link connected: ${ui.video.peerName}`);
  }

  function stopVideoCall() {
    ui.video.inCall = false;
    clearInterval(ui.video.timerId);
    ui.video.timerId = null;
    if (ui.video.liveStream) {
      ui.video.liveStream.getTracks().forEach((tr) => tr.stop());
      ui.video.liveStream = null;
    }
    renderMainView();
    showToast('Video call ended.');
  }

  async function enableRealCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Live camera unavailable on this browser — using encrypted simulation.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      ui.video.liveStream = stream;
      ui.video.camOff = false;
      renderMainView();
      const pipVideo = document.getElementById('self-camera-video');
      if (pipVideo) pipVideo.srcObject = stream;
      showToast('Live camera preview active.');
    } catch {
      showToast('Camera permission skipped — tactical preview active.');
    }
  }

  function renderVideoView(container) {
    const v = ui.video;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <p class="page-kicker">END-TO-END ENCRYPTED COMMS</p>
          <h2 class="page-title">Tactical Video Calling</h2>
          <p class="page-desc">Face-to-face check-ins with peers, family, and DFW squad briefing rooms.</p>
        </div>
      </div>

      <div class="video-layout">
        <div class="video-stage-card">
          <div class="video-viewport">
            <div class="video-hud-top">
              <span class="video-hud-pill">
                <span class="live-green-dot" style="background:${v.inCall ? '#22c55e' : '#c59b27'}"></span>
                <span>${v.inCall ? 'AES-256 CONNECTED' : 'STANDBY READY'}</span>
              </span>
              <span class="video-hud-pill" id="video-call-timer">${v.inCall ? formatDuration(v.seconds) : '00:00'}</span>
            </div>

            <div class="video-remote-sim">
              <div class="video-avatar-lg">${escapeHtml(v.peerInitials)}</div>
              <div style="font-family:var(--font-display);font-size:1.15rem;font-weight:700;">${escapeHtml(v.peerName)}</div>
              <div style="font-size:0.8rem;color:#9ca3af;margin-top:4px;">
                ${v.inCall ? 'HD Encrypted Stream · Signal Strong' : 'Select a contact or launch a briefing room below'}
              </div>
            </div>

            <div class="video-self-pip">
              ${
                v.liveStream && !v.camOff
                  ? '<video id="self-camera-video" autoplay muted playsinline></video>'
                  : `<span>${v.camOff ? 'CAM OFF' : 'SELF VIEW'}</span>`
              }
            </div>
          </div>

          <div class="video-controls-bar">
            ${
              v.inCall
                ? `
              <button type="button" class="vctrl-btn ${v.muted ? 'active-off' : ''}" id="v-mute-btn">${v.muted ? 'Unmute Mic' : 'Mute Mic'}</button>
              <button type="button" class="vctrl-btn ${v.camOff ? 'active-off' : ''}" id="v-cam-btn">${v.camOff ? 'Camera Off' : 'Camera On'}</button>
              <button type="button" class="vctrl-btn" id="v-realcam-btn">Live Cam</button>
              <button type="button" class="vctrl-btn end-call" id="v-end-btn">End Call</button>
            `
                : `
              <button type="button" class="btn-gold-solid" id="v-start-room-btn">Start DFW Briefing Call</button>
              <button type="button" class="btn-outline" id="v-realcam-btn">Test Camera</button>
            `
            }
          </div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 10px;font-family:var(--font-display);font-size:1rem;">Quick-Dial Contacts</h3>
          ${[
            { name: 'DFW Command Briefing Room', init: 'HQ', sub: 'Group Room · 6 standing by' },
            { name: 'SGT Marcus Vance', init: 'MV', sub: 'U.S. Army · Online' },
            { name: 'PO1 Elena Reyes', init: 'ER', sub: 'U.S. Navy · Online' },
            { name: 'SSgt Devon Brooks', init: 'DB', sub: 'USMC · Online' }
          ]
            .map(
              (c) => `
            <div class="member-row">
              <div class="member-info">
                <div class="avatar-circle">${c.init}</div>
                <div>
                  <div class="member-name">${escapeHtml(c.name)}</div>
                  <div class="member-sub">${escapeHtml(c.sub)}</div>
                </div>
              </div>
              <button type="button" class="btn-gold-solid" style="padding:7px 12px;font-size:0.78rem;" data-quick-call="${escapeHtml(c.name)}" data-quick-init="${c.init}">Call</button>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;

    if (v.liveStream && !v.camOff) {
      const pipVideo = document.getElementById('self-camera-video');
      if (pipVideo) pipVideo.srcObject = v.liveStream;
    }

    const startBtn = document.getElementById('v-start-room-btn');
    if (startBtn) startBtn.addEventListener('click', () => startVideoCall('DFW Command Briefing Room', 'HQ'));

    const muteBtn = document.getElementById('v-mute-btn');
    if (muteBtn) muteBtn.addEventListener('click', () => { v.muted = !v.muted; renderMainView(); });

    const camBtn = document.getElementById('v-cam-btn');
    if (camBtn) camBtn.addEventListener('click', () => { v.camOff = !v.camOff; renderMainView(); });

    const realCamBtn = document.getElementById('v-realcam-btn');
    if (realCamBtn) realCamBtn.addEventListener('click', enableRealCamera);

    const endBtn = document.getElementById('v-end-btn');
    if (endBtn) endBtn.addEventListener('click', stopVideoCall);

    container.querySelectorAll('[data-quick-call]').forEach((btn) => {
      btn.addEventListener('click', () => startVideoCall(btn.dataset.quickCall, btn.dataset.quickInit));
    });
  }

  /* ========================================================================
     SECRET OWNER VAULT — TRIPLE-TAP GOLD DOT -> 2112 -> FACE -> VOICE -> WELCOME JOSEPH
     ======================================================================== */
  function attachTripleTapVaultTrigger(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    let tapTimes = [];
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const now = Date.now();
      tapTimes = tapTimes.filter((t) => now - t < 950);
      tapTimes.push(now);
      if (tapTimes.length >= 3) {
        tapTimes = [];
        openOwnerVault();
      }
    });
  }

  function clearVaultTimers() {
    ui.vault.timers.forEach((id) => clearTimeout(id));
    ui.vault.timers = [];
  }

  function showVaultStage(stageName) {
    ui.vault.stage = stageName;
    ['passcode', 'face', 'voice', 'welcome'].forEach((s) => {
      const el = document.getElementById(`vault-stage-${s}`);
      if (el) el.classList.toggle('hidden', s !== stageName);
    });
  }

  function openOwnerVault() {
    clearVaultTimers();
    ui.vault.open = true;
    ui.vault.pin = '';
    updatePinDisplay();
    document.getElementById('pin-error-msg').textContent = '';
    showVaultStage('passcode');
    document.getElementById('vault-modal').classList.remove('hidden');
  }

  function closeOwnerVault() {
    clearVaultTimers();
    ui.vault.open = false;
    ui.vault.pin = '';
    document.getElementById('vault-modal').classList.add('hidden');
  }

  function updatePinDisplay(isError = false) {
    document.querySelectorAll('#pin-dots .pin-dot').forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < ui.vault.pin.length);
      dot.classList.toggle('error', isError);
    });
  }

  function handlePinKey(key) {
    if (!ui.vault.open || ui.vault.stage !== 'passcode') return;
    const errEl = document.getElementById('pin-error-msg');
    errEl.textContent = '';

    if (key === 'clear') { ui.vault.pin = ''; updatePinDisplay(); return; }
    if (key === 'back') { ui.vault.pin = ui.vault.pin.slice(0, -1); updatePinDisplay(); return; }
    if (!/^\d$/.test(key) || ui.vault.pin.length >= 4) return;

    ui.vault.pin += key;
    updatePinDisplay();

    if (ui.vault.pin.length === 4) {
      const expected = state.branding.passcode || '2112';
      if (ui.vault.pin === expected) {
        ui.vault.timers.push(setTimeout(() => runSmoothFaceScan(), 220));
      } else {
        updatePinDisplay(true);
        errEl.textContent = 'Invalid passcode. Access denied.';
        const dotsWrap = document.getElementById('pin-dots');
        dotsWrap.classList.remove('shake');
        void dotsWrap.offsetWidth;
        dotsWrap.classList.add('shake');
        ui.vault.timers.push(setTimeout(() => { ui.vault.pin = ''; updatePinDisplay(false); }, 520));
      }
    }
  }

  function runSmoothFaceScan() {
    showVaultStage('face');
    const ring = document.getElementById('face-ring-fill');
    const mesh = document.getElementById('face-mesh');
    const checkOverlay = document.getElementById('face-check-overlay');
    const statusLabel = document.getElementById('face-status-label');
    const titleEl = document.getElementById('face-title');
    const subEl = document.getElementById('face-sub');

    const circumference = 440;
    ring.classList.remove('done');
    ring.style.strokeDashoffset = String(circumference);
    mesh.classList.remove('hidden');
    checkOverlay.classList.add('hidden');
    statusLabel.classList.remove('done-green');
    statusLabel.textContent = 'Aligning biometric mesh…';
    titleEl.textContent = 'Face Scan Verification';
    subEl.textContent = 'Hold steady while verifying facial geometry';

    let progress = 0;
    const stepMs = 45;
    const totalMs = 1650;
    const increment = 100 / (totalMs / stepMs);

    function tick() {
      if (!ui.vault.open || ui.vault.stage !== 'face') return;
      progress = Math.min(100, progress + increment);
      ring.style.strokeDashoffset = String(circumference - (circumference * progress) / 100);
      if (progress >= 45 && progress < 95) statusLabel.textContent = 'Matching Owner biometric signature…';

      if (progress < 100) {
        ui.vault.timers.push(setTimeout(tick, stepMs));
      } else {
        ring.classList.add('done');
        mesh.classList.add('hidden');
        checkOverlay.classList.remove('hidden');
        titleEl.textContent = 'Face Scan Verified';
        subEl.textContent = 'Biometric match confirmed';
        statusLabel.textContent = "We're done!";
        statusLabel.classList.add('done-green');
        ui.vault.timers.push(setTimeout(() => runVoiceVerificationStage(), 1100));
      }
    }
    ui.vault.timers.push(setTimeout(tick, 120));
  }

  function runVoiceVerificationStage() {
    showVaultStage('voice');
    const viz = document.getElementById('voice-visualizer');
    const statusText = document.getElementById('voice-status-text');
    const btn = document.getElementById('voice-verify-btn');

    viz.classList.remove('verified');
    statusText.textContent = 'Listening for Owner voiceprint…';
    btn.disabled = false;

    let completed = false;
    function finishVoice() {
      if (completed || !ui.vault.open || ui.vault.stage !== 'voice') return;
      completed = true;
      btn.disabled = true;
      viz.classList.add('verified');
      statusText.textContent = 'Voiceprint verified — Joseph confirmed.';
      ui.vault.timers.push(setTimeout(() => runWelcomeJosephStage(), 700));
    }

    btn.onclick = () => finishVoice();

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = 'en-US';
        rec.interimResults = true;
        rec.maxAlternatives = 1;
        rec.onresult = () => { rec.stop(); finishVoice(); };
        rec.onerror = () => {};
        rec.start();
        ui.vault.timers.push(setTimeout(() => { try { rec.stop(); } catch {} }, 3200));
      } catch {}
    }
  }

  function runWelcomeJosephStage() {
    showVaultStage('welcome');
    ui.vault.timers.push(
      setTimeout(() => {
        closeOwnerVault();
        openOwnerCommandPanel();
      }, 1300)
    );
  }

  /* ========================================================================
     OWNER PANEL — PRIVATE ADMIN DISPATCH (SENDS REQUESTS TO ADMIN)
     ======================================================================== */
  function queueOwnerRequestToAdmin(kind, summary, payload = null) {
    state.adminDispatch.unshift({
      id: 'disp-' + Date.now() + '-' + Math.floor(Math.random() * 999),
      from: 'Joseph (Owner)',
      kind,
      summary,
      payload,
      status: 'pending',
      time: formatNow()
    });
    saveState();
    renderOwnerPanel();
    showToast('Sent privately to Admin Inbox.');
  }

  function openOwnerCommandPanel() {
    ui.ownerDraftNav = JSON.parse(JSON.stringify(state.nav));
    ui.ownerDraftAccent = state.branding.accent;
    renderOwnerPanel();
    document.getElementById('owner-panel-modal').classList.remove('hidden');
  }

  function closeOwnerCommandPanel() {
    document.getElementById('owner-panel-modal').classList.add('hidden');
  }

  function renderOwnerPanel() {
    document.querySelectorAll('.owner-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.otab === ui.ownerTab);
    });
    document.querySelectorAll('.owner-section').forEach((sec) => {
      sec.classList.toggle('hidden', sec.dataset.osection !== ui.ownerTab);
    });

    // Private Owner <-> Admin feed
    const feed = document.getElementById('owner-admin-feed');
    feed.innerHTML = state.adminDispatch
      .map((item) => {
        const isFromAdmin = item.from === 'Admin';
        const statusCls = item.status === 'applied' ? 'applied' : item.status === 'reply' ? 'reply' : 'pending';
        const statusLabel = item.status === 'applied' ? 'APPLIED BY ADMIN' : item.status === 'reply' ? 'ADMIN MSG' : 'SENT TO ADMIN';
        return `
          <div class="dispatch-card ${isFromAdmin ? 'from-admin' : ''}">
            <div class="dispatch-card-top">
              <span class="dispatch-sender">${escapeHtml(item.from)}</span>
              <span class="dispatch-status ${statusCls}">${statusLabel}</span>
            </div>
            <p class="dispatch-body">${escapeHtml(item.summary)}</p>
            <div class="dispatch-meta-line">${escapeHtml(item.kind.toUpperCase())} · ${escapeHtml(item.time)}</div>
          </div>`;
      })
      .join('');

    // Draft Nav Reorder List (does not mutate live nav until Admin applies it!)
    renderOwnerDraftNavList();

    // Branding request defaults
    document.getElementById('brand-input-title').value = state.branding.title;
    document.getElementById('brand-input-subtitle').value = state.branding.subtitle;
    document.getElementById('brand-input-announcement').value = state.branding.announcement || '';
    document.querySelectorAll('#accent-swatches .swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accent === ui.ownerDraftAccent);
    });

    // Shutdown request inputs
    document.getElementById('shutdown-input-headline').value = state.shutdown.headline;
    document.getElementById('shutdown-input-message').value = state.shutdown.message;
    const pill = document.getElementById('owner-shutdown-state-pill');
    const reqBtn = document.getElementById('request-shutdown-btn');
    if (state.shutdown.active) {
      pill.textContent = 'LOCKED DOWN';
      pill.classList.add('offline');
      reqBtn.textContent = 'Send Restore-Online Request to Admin';
      reqBtn.classList.add('restore-mode');
    } else {
      pill.textContent = 'ONLINE';
      pill.classList.remove('offline');
      reqBtn.textContent = 'Send Emergency Shutdown Request to Admin';
      reqBtn.classList.remove('restore-mode');
    }
  }

  let draggedOwnerNavIdx = null;

  function renderOwnerDraftNavList() {
    const list = document.getElementById('nav-order-list');
    list.innerHTML = ui.ownerDraftNav
      .map(
        (item, idx) => `
        <li class="nav-order-item" draggable="true" data-onav-idx="${idx}">
          <span class="drag-grip" title="Drag to reorder">⋮⋮</span>
          <input type="text" class="nav-label-edit" data-onav-label="${item.id}" value="${escapeHtml(item.label)}" aria-label="Draft tab label">
          <div class="order-move-btns">
            <button type="button" class="icon-mini-btn" data-omove-up="${idx}" ${idx === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="icon-mini-btn" data-omove-down="${idx}" ${idx === ui.ownerDraftNav.length - 1 ? 'disabled' : ''}>↓</button>
          </div>
        </li>`
      )
      .join('');

    list.querySelectorAll('.nav-order-item').forEach((li) => {
      li.addEventListener('dragstart', (e) => {
        draggedOwnerNavIdx = Number(li.dataset.onavIdx);
        li.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      });
      li.addEventListener('dragend', () => {
        li.classList.remove('dragging');
        list.querySelectorAll('.nav-order-item').forEach((el) => el.classList.remove('drag-over'));
      });
      li.addEventListener('dragover', (e) => { e.preventDefault(); li.classList.add('drag-over'); });
      li.addEventListener('dragleave', () => li.classList.remove('drag-over'));
      li.addEventListener('drop', (e) => {
        e.preventDefault();
        const targetIdx = Number(li.dataset.onavIdx);
        if (draggedOwnerNavIdx === null || draggedOwnerNavIdx === targetIdx) return;
        const [moved] = ui.ownerDraftNav.splice(draggedOwnerNavIdx, 1);
        ui.ownerDraftNav.splice(targetIdx, 0, moved);
        draggedOwnerNavIdx = null;
        renderOwnerDraftNavList();
      });
    });

    list.querySelectorAll('[data-omove-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.omoveUp);
        if (idx <= 0) return;
        [ui.ownerDraftNav[idx - 1], ui.ownerDraftNav[idx]] = [ui.ownerDraftNav[idx], ui.ownerDraftNav[idx - 1]];
        renderOwnerDraftNavList();
      });
    });

    list.querySelectorAll('[data-omove-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.omoveDown);
        if (idx >= ui.ownerDraftNav.length - 1) return;
        [ui.ownerDraftNav[idx + 1], ui.ownerDraftNav[idx]] = [ui.ownerDraftNav[idx], ui.ownerDraftNav[idx + 1]];
        renderOwnerDraftNavList();
      });
    });

    list.querySelectorAll('[data-onav-label]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const target = ui.ownerDraftNav.find((n) => n.id === inp.dataset.onavLabel);
        if (target && inp.value.trim()) target.label = inp.value.trim();
      });
    });
  }

  function handleOwnerAiRequest(rawCmd) {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    // Parse common structured commands into an actionable Admin payload
    const renameMatch = cmd.match(/(?:rename|set title|change name)\s+(?:app\s+)?(?:to\s+)?["']?([^"']+)["']?/i);
    if (renameMatch && renameMatch[1]) {
      const title = renameMatch[1].trim().slice(0, 28);
      queueOwnerRequestToAdmin('branding', `AI Request: Rename live app title to "${title}"`, { title });
      ui.ownerTab = 'dispatch';
      renderOwnerPanel();
      return;
    }

    const annMatch = cmd.match(/(?:announce|briefing|banner|broadcast)\s+(.+)/i);
    if (annMatch && annMatch[1]) {
      const announcement = annMatch[1].trim();
      queueOwnerRequestToAdmin('branding', `AI Request: Publish briefing banner "${announcement}"`, { announcement });
      ui.ownerTab = 'dispatch';
      renderOwnerPanel();
      return;
    }

    const moveMatch = lower.match(/(?:move|put)\s+(dfw|dfw hub|states|messages|video)\s+(first|last|to top|to end)/i);
    if (moveMatch) {
      const tabKey = moveMatch[1].startsWith('dfw') ? 'dfw' : moveMatch[1];
      const pos = moveMatch[2];
      const draft = JSON.parse(JSON.stringify(state.nav));
      const idx = draft.findIndex((n) => n.id === tabKey);
      if (idx >= 0) {
        const [item] = draft.splice(idx, 1);
        if (pos === 'first' || pos === 'to top') draft.unshift(item);
        else draft.push(item);
        queueOwnerRequestToAdmin('nav', `AI Request: Move "${item.label}" ${pos} (${draft.map((n) => n.label).join(' → ')})`, { nav: draft });
        ui.ownerTab = 'dispatch';
        renderOwnerPanel();
        return;
      }
    }

    const btnMatch = cmd.match(/add\s+button\s+(.+)/i);
    if (btnMatch && btnMatch[1]) {
      const label = btnMatch[1].trim();
      queueOwnerRequestToAdmin('button', `AI Request: Add custom header button "${label}"`, {
        id: 'cbtn-' + Date.now(),
        label,
        type: 'toast',
        value: `Quick Action: ${label}`
      });
      ui.ownerTab = 'dispatch';
      renderOwnerPanel();
      return;
    }

    const locMatch = cmd.match(/add\s+(vfw|uso|commissary|px|location)\s+(.+)/i);
    if (locMatch) {
      const rawCat = locMatch[1].toUpperCase();
      const category = rawCat === 'LOCATION' ? 'Custom' : rawCat === 'COMMISSARY' ? 'Commissary' : rawCat;
      const rest = locMatch[2].trim();
      const inParts = rest.split(/\s+in\s+/i);
      const name = rawCat === 'LOCATION' ? inParts[0] : `${category} ${inParts[0]}`.replace(new RegExp(`^${category}\\s+${category}\\b`, 'i'), category);
      const address = inParts[1] ? `${inParts[1]}, TX` : 'Dallas–Fort Worth, TX';
      queueOwnerRequestToAdmin('location', `AI Request: Add ${category} location "${name}" (${address})`, {
        id: 'loc-' + Date.now(),
        name,
        category,
        address,
        hours: 'Daily 09:00–20:00',
        phone: 'Directory listed',
        distance: 'DFW',
        checkins: 1,
        notes: 'Requested by Owner Joseph and published by Admin.'
      });
      ui.ownerTab = 'dispatch';
      renderOwnerPanel();
      return;
    }

    // Any general note/instruction goes directly to Admin Inbox
    queueOwnerRequestToAdmin('message', cmd, null);
    ui.ownerTab = 'dispatch';
    renderOwnerPanel();
  }

  /* ========================================================================
     SECRET 5-POINT MECHANICAL ADMIN LOCK GESTURE
     Exact Sequence: Top-Left -> Top-Right -> Bottom-Left -> Bottom-Right -> Middle
     ======================================================================== */
  function initMechanicalAdminLock() {
    const SEQUENCE = ['TL', 'TR', 'BL', 'BR', 'CENTER'];
    let step = 0;
    let lastTapTime = 0;

    function detectZone(x, y) {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const cornerW = Math.max(82, vw * 0.24);
      const cornerH = Math.max(82, vh * 0.24);

      if (x <= cornerW && y <= cornerH) return 'TL';
      if (x >= vw - cornerW && y <= cornerH) return 'TR';
      if (x <= cornerW && y >= vh - cornerH) return 'BL';
      if (x >= vw - cornerW && y >= vh - cornerH) return 'BR';
      if (x >= vw * 0.26 && x <= vw * 0.74 && y >= vh * 0.26 && y <= vh * 0.74) return 'CENTER';
      return null;
    }

    function spawnMechanicalPulse(x, y) {
      const p = document.createElement('div');
      p.className = 'mech-pulse';
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 480);
    }

    function anyModalOpen() {
      const modalIds = ['vault-modal', 'owner-panel-modal', 'admin-vault-modal', 'admin-console-modal', 'detail-modal', 'install-modal'];
      return modalIds.some((id) => {
        const el = document.getElementById(id);
        return el && !el.classList.contains('hidden');
      });
    }

    document.addEventListener(
      'pointerdown',
      (e) => {
        if (!e.isPrimary || anyModalOpen()) return;
        const now = Date.now();
        if (step > 0 && now - lastTapTime > 3200) step = 0;

        const zone = detectZone(e.clientX, e.clientY);
        if (!zone) {
          step = 0;
          return;
        }

        if (zone === SEQUENCE[step]) {
          step += 1;
          lastTapTime = now;
          // Show subtle mechanical engagement pulse once step 2+ is hit so casual 1-corner taps stay invisible
          if (step >= 2) spawnMechanicalPulse(e.clientX, e.clientY);

          if (step === SEQUENCE.length) {
            step = 0;
            openAdminVault();
          }
        } else if (zone === 'TL') {
          step = 1;
          lastTapTime = now;
        } else {
          step = 0;
        }
      },
      { passive: true }
    );
  }

  /* ========================================================================
     SECRET ADMIN VAULT (1305 -> ADMIN SCAN -> SET / VERIFY SIGNATURE -> CONSOLE)
     ======================================================================== */
  function clearAdminVaultTimers() {
    ui.adminVault.timers.forEach((id) => clearTimeout(id));
    ui.adminVault.timers = [];
  }

  function showAdminVaultStage(stageName) {
    ui.adminVault.stage = stageName;
    ['passcode', 'scan', 'signature'].forEach((s) => {
      const el = document.getElementById(`admin-stage-${s}`);
      if (el) el.classList.toggle('hidden', s !== stageName);
    });
  }

  function openAdminVault(reregisterOnly = false) {
    clearAdminVaultTimers();
    ui.adminVault.open = true;
    ui.adminVault.pin = '';
    ui.adminVault.reregisterMode = reregisterOnly;
    updateAdminPinDisplay();
    document.getElementById('admin-pin-error').textContent = '';

    if (reregisterOnly) {
      showAdminVaultStage('signature');
      setupSignatureStage(true);
    } else {
      showAdminVaultStage('passcode');
    }
    document.getElementById('admin-vault-modal').classList.remove('hidden');
  }

  function closeAdminVault() {
    clearAdminVaultTimers();
    ui.adminVault.open = false;
    ui.adminVault.pin = '';
    ui.adminVault.reregisterMode = false;
    document.getElementById('admin-vault-modal').classList.add('hidden');
  }

  function updateAdminPinDisplay(isError = false) {
    document.querySelectorAll('#admin-pin-dots .pin-dot').forEach((dot, idx) => {
      dot.classList.toggle('filled', idx < ui.adminVault.pin.length);
      dot.classList.toggle('error', isError);
    });
  }

  function handleAdminPinKey(key) {
    if (!ui.adminVault.open || ui.adminVault.stage !== 'passcode') return;
    const errEl = document.getElementById('admin-pin-error');
    errEl.textContent = '';

    if (key === 'clear') { ui.adminVault.pin = ''; updateAdminPinDisplay(); return; }
    if (key === 'back') { ui.adminVault.pin = ui.adminVault.pin.slice(0, -1); updateAdminPinDisplay(); return; }
    if (!/^\d$/.test(key) || ui.adminVault.pin.length >= 4) return;

    ui.adminVault.pin += key;
    updateAdminPinDisplay();

    if (ui.adminVault.pin.length === 4) {
      if (ui.adminVault.pin === ADMIN_PASSCODE) {
        ui.adminVault.timers.push(setTimeout(() => runAdminDedicatedScan(), 220));
      } else {
        updateAdminPinDisplay(true);
        errEl.textContent = 'Incorrect Admin code.';
        const dotsWrap = document.getElementById('admin-pin-dots');
        dotsWrap.classList.remove('shake');
        void dotsWrap.offsetWidth;
        dotsWrap.classList.add('shake');
        ui.adminVault.timers.push(setTimeout(() => { ui.adminVault.pin = ''; updateAdminPinDisplay(false); }, 520));
      }
    }
  }

  /* Admin Stage 2: Dedicated Admin Retinal / Cryptographic Key Scan */
  function runAdminDedicatedScan() {
    showAdminVaultStage('scan');
    const ring = document.getElementById('admin-ring-fill');
    const core = document.getElementById('admin-scan-core');
    const outer = document.getElementById('admin-orbit-outer');
    const inner = document.getElementById('admin-orbit-inner');
    const check = document.getElementById('admin-scan-check');
    const status = document.getElementById('admin-scan-status');
    const title = document.getElementById('admin-scan-title');
    const sub = document.getElementById('admin-scan-sub');

    const circumference = 440;
    ring.classList.remove('done');
    ring.style.strokeDashoffset = String(circumference);
    core.classList.remove('hidden');
    outer.classList.remove('hidden');
    inner.classList.remove('hidden');
    check.classList.add('hidden');
    status.classList.remove('done-green');
    status.textContent = 'Calibrating optical key…';
    title.textContent = 'Admin Clearance Scan';
    sub.textContent = 'Validating cryptographic identity signature';

    let progress = 0;
    const stepMs = 45;
    const totalMs = 1550;
    const increment = 100 / (totalMs / stepMs);

    function tick() {
      if (!ui.adminVault.open || ui.adminVault.stage !== 'scan') return;
      progress = Math.min(100, progress + increment);
      ring.style.strokeDashoffset = String(circumference - (circumference * progress) / 100);
      if (progress >= 45 && progress < 95) status.textContent = 'Verifying Admin clearance hash…';

      if (progress < 100) {
        ui.adminVault.timers.push(setTimeout(tick, stepMs));
      } else {
        ring.classList.add('done');
        core.classList.add('hidden');
        outer.classList.add('hidden');
        inner.classList.add('hidden');
        check.classList.remove('hidden');
        title.textContent = 'Admin Scan Verified';
        sub.textContent = 'Proceeding to signature verification';
        status.textContent = 'Clearance confirmed!';
        status.classList.add('done-green');

        ui.adminVault.timers.push(
          setTimeout(() => {
            showAdminVaultStage('signature');
            setupSignatureStage(!state.adminAuth.signatureDataUrl);
          }, 950)
        );
      }
    }
    ui.adminVault.timers.push(setTimeout(tick, 110));
  }

  /* Admin Stage 3: Handwritten Signature Pad (First-Time Set + Subsequent Verify) */
  const sigPad = {
    initialized: false,
    drawing: false,
    strokes: [],
    currentStroke: [],
    canvas: null,
    ctx: null
  };

  function initSignatureCanvasOnce() {
    if (sigPad.initialized) return;
    sigPad.initialized = true;
    const canvas = document.getElementById('admin-sig-canvas');
    sigPad.canvas = canvas;
    sigPad.ctx = canvas.getContext('2d');

    function getCanvasPoint(e) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: (e.clientX - rect.left) * scaleX,
        y: (e.clientY - rect.top) * scaleY
      };
    }

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      sigPad.drawing = true;
      const pt = getCanvasPoint(e);
      sigPad.currentStroke = [pt];
      sigPad.strokes.push(sigPad.currentStroke);
      sigPad.ctx.lineWidth = 2.8;
      sigPad.ctx.lineCap = 'round';
      sigPad.ctx.lineJoin = 'round';
      sigPad.ctx.strokeStyle = '#14171d';
      sigPad.ctx.beginPath();
      sigPad.ctx.moveTo(pt.x, pt.y);
      document.getElementById('sig-error-msg').textContent = '';
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!sigPad.drawing) return;
      e.preventDefault();
      const pt = getCanvasPoint(e);
      sigPad.currentStroke.push(pt);
      sigPad.ctx.lineTo(pt.x, pt.y);
      sigPad.ctx.stroke();
    });

    const stopDrawing = () => {
      sigPad.drawing = false;
      sigPad.currentStroke = [];
    };
    canvas.addEventListener('pointerup', stopDrawing);
    canvas.addEventListener('pointercancel', stopDrawing);
  }

  function clearSignaturePad() {
    initSignatureCanvasOnce();
    sigPad.strokes = [];
    sigPad.currentStroke = [];
    sigPad.ctx.clearRect(0, 0, sigPad.canvas.width, sigPad.canvas.height);
    document.getElementById('sig-error-msg').textContent = '';
  }

  function resampleStrokes(strokes, step = 2.5) {
    const pts = [];
    for (const stroke of strokes) {
      if (!stroke || stroke.length === 0) continue;
      const out = [stroke[0]];
      let carry = 0;
      for (let i = 1; i < stroke.length; i++) {
        let p0 = stroke[i - 1];
        const p1 = stroke[i];
        let d = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        if (d < 0.001) continue;
        let dist = carry + d;
        while (dist >= step) {
          const t = (step - carry) / d;
          const np = { x: p0.x + (p1.x - p0.x) * t, y: p0.y + (p1.y - p0.y) * t };
          out.push(np);
          p0 = np;
          d = Math.hypot(p1.x - p0.x, p1.y - p0.y);
          carry = 0;
          dist = d;
        }
        carry = d;
      }
      if (out.length === 1 && stroke.length > 1) out.push(stroke[stroke.length - 1]);
      for (const p of out) pts.push(p);
    }
    return pts;
  }

  function buildBlurredSignatureGrid(pts, cols = 24, rows = 16) {
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of pts) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    const w = Math.max(1, maxX - minX);
    const h = Math.max(1, maxY - minY);
    const raw = new Float32Array(cols * rows);
    for (const p of pts) {
      const cx = Math.min(cols - 1, Math.max(0, Math.floor(((p.x - minX) / w) * cols)));
      const cy = Math.min(rows - 1, Math.max(0, Math.floor(((p.y - minY) / h) * rows)));
      raw[cy * cols + cx] = 1;
    }
    const blurred = new Float32Array(cols * rows);
    const weights = [
      [0.25, 0.5, 0.25],
      [0.5,  1.0, 0.5],
      [0.25, 0.5, 0.25]
    ];
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let sum = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const ny = y + dy;
            const nx = x + dx;
            if (ny >= 0 && ny < rows && nx >= 0 && nx < cols) {
              sum += raw[ny * cols + nx] * weights[dy + 1][dx + 1];
            }
          }
        }
        blurred[y * cols + x] = Math.min(1, sum);
      }
    }
    let rawFilled = 0;
    for (let i = 0; i < raw.length; i++) if (raw[i] > 0) rawFilled++;
    return {
      grid: Array.from(blurred, (v) => Number(v.toFixed(3))),
      fillRatio: rawFilled / raw.length
    };
  }

  function signatureGridSimilarity(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return 0;
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    if (na === 0 || nb === 0) return 0;
    return dot / (Math.sqrt(na) * Math.sqrt(nb));
  }

  function checkLBSplit(normPts, splitX) {
    const leftRaw = normPts.filter((p) => p.x < splitX);
    const rightRaw = normPts.filter((p) => p.x >= splitX);
    if (leftRaw.length < 10 || rightRaw.length < 18) return false;
    const frac = (arr, fn) => arr.filter(fn).length / arr.length;

    // Normalize left letter (must strictly match "L")
    let lx0 = Infinity, lx1 = -Infinity, ly0 = Infinity, ly1 = -Infinity;
    for (const p of leftRaw) {
      if (p.x < lx0) lx0 = p.x;
      if (p.x > lx1) lx1 = p.x;
      if (p.y < ly0) ly0 = p.y;
      if (p.y > ly1) ly1 = p.y;
    }
    const lw = lx1 - lx0;
    const lh = ly1 - ly0;
    if (lw < 0.14 || lh < 0.42) return false;
    const L = leftRaw.map((p) => ({ x: (p.x - lx0) / lw, y: (p.y - ly0) / lh }));

    const lTopLeft = frac(L, (p) => p.x <= 0.45 && p.y <= 0.36);
    const lMidLeft = frac(L, (p) => p.x <= 0.45 && p.y > 0.30 && p.y < 0.72);
    const lBotLeft = frac(L, (p) => p.x <= 0.45 && p.y >= 0.64);
    const lBotFoot = frac(L, (p) => p.x >= 0.45 && p.y >= 0.65);
    const lTopRight = frac(L, (p) => p.x >= 0.45 && p.y <= 0.58);
    const lTopBar = frac(L, (p) => p.x >= 0.38 && p.y <= 0.25);
    const lCoreLShape = frac(L, (p) => p.x <= 0.46 || p.y >= 0.64);

    const isL =
      lTopLeft >= 0.05 &&
      lMidLeft >= 0.06 &&
      lBotLeft >= 0.04 &&
      lBotFoot >= 0.12 &&
      lTopRight <= 0.07 &&
      lTopBar <= 0.05 &&
      lCoreLShape >= 0.82;
    if (!isL) return false;

    // Normalize right letter (must strictly match "B")
    let rx0 = Infinity, rx1 = -Infinity, ry0 = Infinity, ry1 = -Infinity;
    for (const p of rightRaw) {
      if (p.x < rx0) rx0 = p.x;
      if (p.x > rx1) rx1 = p.x;
      if (p.y < ry0) ry0 = p.y;
      if (p.y > ry1) ry1 = p.y;
    }
    const rw = rx1 - rx0;
    const rh = ry1 - ry0;
    if (rw < 0.18 || rh < 0.45) return false;
    const B = rightRaw.map((p) => ({ x: (p.x - rx0) / rw, y: (p.y - ry0) / rh }));

    const bSpineTop = frac(B, (p) => p.x <= 0.38 && p.y <= 0.36);
    const bSpineMid = frac(B, (p) => p.x <= 0.38 && p.y > 0.32 && p.y < 0.68);
    const bSpineBot = frac(B, (p) => p.x <= 0.38 && p.y >= 0.64);
    const bLeftEdgeTop = frac(B, (p) => p.x <= 0.22 && p.y <= 0.36);
    const bLeftEdgeMid = frac(B, (p) => p.x <= 0.22 && p.y > 0.30 && p.y < 0.70);
    const bLeftEdgeBot = frac(B, (p) => p.x <= 0.22 && p.y >= 0.64);
    const bTopArch = frac(B, (p) => p.x >= 0.24 && p.x <= 0.80 && p.y <= 0.26);
    const bMidBar = frac(B, (p) => p.x >= 0.22 && p.x <= 0.80 && p.y >= 0.34 && p.y <= 0.66);
    const bBotArch = frac(B, (p) => p.x >= 0.24 && p.x <= 0.80 && p.y >= 0.74);
    const bUpperRightWall = frac(B, (p) => p.x >= 0.62 && p.y >= 0.12 && p.y <= 0.48);
    const bLowerRightWall = frac(B, (p) => p.x >= 0.62 && p.y >= 0.52 && p.y <= 0.88);

    const isB =
      bSpineTop >= 0.04 &&
      bSpineMid >= 0.04 &&
      bSpineBot >= 0.04 &&
      bLeftEdgeTop >= 0.02 &&
      bLeftEdgeMid >= 0.02 &&
      bLeftEdgeBot >= 0.02 &&
      bTopArch >= 0.05 &&
      bMidBar >= 0.06 &&
      bBotArch >= 0.05 &&
      bUpperRightWall >= 0.05 &&
      bLowerRightWall >= 0.05;

    return isB;
  }

  function analyzeAdminLBSignature(strokes) {
    const pts = resampleStrokes(strokes, 2.5);
    if (pts.length < 28) {
      return { valid: false, reason: 'Signature is too short. Please draw your full signature.' };
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of pts) {
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
    }
    const width = maxX - minX;
    const height = maxY - minY;
    if (width < 40 || height < 25) {
      return { valid: false, reason: 'Signature is too small. Please sign clearly inside the box.' };
    }

    const aspectRatio = width / height;
    if (aspectRatio < 0.55 || aspectRatio > 4.5) {
      return { valid: false, reason: 'Signature rejected — does not match authorized Admin signature.' };
    }

    const { grid, fillRatio } = buildBlurredSignatureGrid(pts);
    if (fillRatio > 0.60) {
      return { valid: false, reason: 'Signature rejected — unrecognized pattern.' };
    }

    const normPts = pts.map((p) => ({ x: (p.x - minX) / width, y: (p.y - minY) / height }));
    let matchedLB = false;
    for (let s = 0.28; s <= 0.66; s += 0.02) {
      if (checkLBSplit(normPts, s)) {
        matchedLB = true;
        break;
      }
    }

    if (!matchedLB) {
      return { valid: false, reason: 'Signature rejected — does not match authorized Admin signature.' };
    }

    return {
      valid: true,
      profile: {
        strokeCount: strokes.length,
        pointCount: pts.length,
        width: Math.round(width),
        height: Math.round(height),
        aspectRatio: Number(aspectRatio.toFixed(2)),
        grid
      }
    };
  }

  function setupSignatureStage(isSetupMode) {
    initSignatureCanvasOnce();
    clearSignaturePad();

    const kicker = document.getElementById('sig-kicker');
    const title = document.getElementById('sig-title');
    const sub = document.getElementById('sig-sub');
    const submitBtn = document.getElementById('sig-submit-btn');

    if (isSetupMode) {
      kicker.textContent = 'FIRST-TIME ADMIN SIGNATURE SETUP';
      title.textContent = 'Set Your Admin Signature';
      sub.textContent = 'Sign your L B Admin signature inside the pad below. Only your L B signature will unlock the Admin Console.';
      submitBtn.textContent = 'Save & Set Admin Signature';
    } else {
      kicker.textContent = 'ADMIN BIOMETRIC · STEP 2 OF 2';
      title.textContent = 'Verify Admin Signature';
      sub.textContent = 'Draw your registered Admin signature to access private Owner messages.';
      submitBtn.textContent = 'Verify Signature';
    }

    submitBtn.onclick = () => {
      const errEl = document.getElementById('sig-error-msg');
      const analysis = analyzeAdminLBSignature(sigPad.strokes);

      if (!analysis.valid) {
        errEl.textContent = isSetupMode
          ? 'Signature rejected — please sign a clear L and B to register your Admin signature.'
          : analysis.reason;
        const padWrap = document.querySelector('.sig-pad-wrap');
        if (padWrap) {
          padWrap.classList.remove('shake');
          void padWrap.offsetWidth;
          padWrap.classList.add('shake');
        }
        return;
      }

      if (isSetupMode) {
        state.adminAuth.signatureDataUrl = sigPad.canvas.toDataURL('image/png');
        state.adminAuth.signatureProfile = analysis.profile;
        saveState();
        showToast('Admin L B signature registered!');
        closeAdminVault();
        openAdminConsole();
        return;
      }

      // Verify BOTH strict L+B structure (passed above) AND personal template match against saved signature
      const saved = state.adminAuth.signatureProfile;
      if (saved && Array.isArray(saved.grid)) {
        const sim = signatureGridSimilarity(analysis.profile.grid, saved.grid);
        if (sim < 0.50) {
          errEl.textContent = 'Signature rejected — does not match your registered Admin signature.';
          const padWrap = document.querySelector('.sig-pad-wrap');
          if (padWrap) {
            padWrap.classList.remove('shake');
            void padWrap.offsetWidth;
            padWrap.classList.add('shake');
          }
          return;
        }
      } else {
        // Upgrade older saved signature profile seamlessly once verified as L+B
        state.adminAuth.signatureDataUrl = sigPad.canvas.toDataURL('image/png');
        state.adminAuth.signatureProfile = analysis.profile;
        saveState();
      }

      showToast('Admin signature verified.');
      closeAdminVault();
      openAdminConsole();
    };
  }

  /* ========================================================================
     ADMIN PRIVATE CONSOLE (READ JOSEPH'S MESSAGES & ACTUALLY APPLY CHANGES)
     ======================================================================== */
  function openAdminConsole() {
    renderAdminConsole();
    document.getElementById('admin-console-modal').classList.remove('hidden');
  }

  function closeAdminConsole() {
    document.getElementById('admin-console-modal').classList.add('hidden');
  }

  function applyAdminDispatchItem(itemId) {
    const item = state.adminDispatch.find((d) => d.id === itemId);
    if (!item) return;

    const p = item.payload || {};
    if (item.kind === 'branding') {
      if (p.title) state.branding.title = p.title;
      if (p.subtitle !== undefined) state.branding.subtitle = p.subtitle;
      if (p.announcement !== undefined) state.branding.announcement = p.announcement;
      if (p.accent) state.branding.accent = p.accent;
    } else if (item.kind === 'nav' && Array.isArray(p.nav)) {
      state.nav = JSON.parse(JSON.stringify(p.nav));
    } else if (item.kind === 'button' && p.label) {
      state.customButtons.push({ ...p, id: p.id || 'cbtn-' + Date.now() });
    } else if (item.kind === 'location' && p.name) {
      state.locations.unshift({ ...p, id: p.id || 'loc-' + Date.now() });
    } else if (item.kind === 'shutdown') {
      if (p.headline) state.shutdown.headline = p.headline;
      if (p.message) state.shutdown.message = p.message;
      state.shutdown.active = Boolean(p.active);
    }

    item.status = 'applied';
    saveState();
    applyBrandingAndState();
    renderNavigation();
    renderMainView();
    renderAdminConsole();
    showToast('Change applied by Admin!');
  }

  function renderAdminConsole() {
    document.querySelectorAll('.admin-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.atab === ui.adminTab);
    });
    document.querySelectorAll('.admin-section').forEach((sec) => {
      sec.classList.toggle('hidden', sec.dataset.asection !== ui.adminTab);
    });

    const pendingCount = state.adminDispatch.filter((d) => d.status === 'pending').length;
    const badge = document.getElementById('admin-pending-badge');
    badge.textContent = pendingCount > 0 ? String(pendingCount) : '0';

    // Tab 1: Inbox
    const inboxList = document.getElementById('admin-inbox-list');
    inboxList.innerHTML = state.adminDispatch
      .map((item) => {
        const isFromAdmin = item.from === 'Admin';
        const statusCls = item.status === 'applied' ? 'applied' : item.status === 'reply' ? 'reply' : 'pending';
        const statusLabel = item.status === 'applied' ? 'APPLIED' : item.status === 'reply' ? 'YOUR REPLY' : 'PENDING';
        const canApply = !isFromAdmin && item.status === 'pending' && item.payload;
        const canMarkDone = !isFromAdmin && item.status === 'pending' && !item.payload;
        return `
          <div class="dispatch-card ${isFromAdmin ? 'from-admin' : ''}">
            <div class="dispatch-card-top">
              <span class="dispatch-sender">${escapeHtml(item.from)}</span>
              <span class="dispatch-status ${statusCls}">${statusLabel}</span>
            </div>
            <p class="dispatch-body">${escapeHtml(item.summary)}</p>
            <div class="dispatch-meta-line">${escapeHtml(item.kind.toUpperCase())} · ${escapeHtml(item.time)}</div>
            ${
              !isFromAdmin
                ? `
              <div class="dispatch-actions">
                ${canApply ? `<button type="button" class="btn-gold-solid" style="padding:6px 12px;font-size:0.76rem;" data-apply-disp="${escapeHtml(item.id)}">Apply Change Live</button>` : ''}
                ${canMarkDone ? `<button type="button" class="btn-gold-solid" style="padding:6px 12px;font-size:0.76rem;" data-apply-disp="${escapeHtml(item.id)}">Mark Completed</button>` : ''}
                <button type="button" class="btn-outline" style="padding:6px 10px;font-size:0.74rem;" data-copy-disp="${escapeHtml(item.id)}">Copy Request</button>
              </div>`
                : ''
            }
          </div>`;
      })
      .join('');

    inboxList.querySelectorAll('[data-apply-disp]').forEach((btn) => {
      btn.addEventListener('click', () => applyAdminDispatchItem(btn.dataset.applyDisp));
    });

    inboxList.querySelectorAll('[data-copy-disp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = state.adminDispatch.find((d) => d.id === btn.dataset.copyDisp);
        if (!item) return;
        const text = `[RallyPoint Owner Request · ${item.time}] (${item.kind.toUpperCase()}) ${item.summary}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast('Request copied to clipboard.'));
        } else {
          showToast(text);
        }
      });
    });

    // Tab 2: Direct Admin Live Site Controls
    document.getElementById('admin-brand-title').value = state.branding.title;
    document.getElementById('admin-brand-subtitle').value = state.branding.subtitle;
    document.getElementById('admin-brand-announcement').value = state.branding.announcement || '';
    document.querySelectorAll('#admin-accent-swatches .swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.aaccent === state.branding.accent);
    });
    renderAdminNavOrderList();

    const sPill = document.getElementById('admin-shutdown-pill');
    const sBtn = document.getElementById('admin-toggle-shutdown-btn');
    if (state.shutdown.active) {
      sPill.textContent = 'LOCKED DOWN';
      sPill.classList.add('offline');
      sBtn.textContent = 'Restore RallyPoint Online';
      sBtn.classList.add('restore-mode');
    } else {
      sPill.textContent = 'ONLINE';
      sPill.classList.remove('offline');
      sBtn.textContent = 'Engage Emergency Shutdown';
      sBtn.classList.remove('restore-mode');
    }

    // Tab 3: Saved Signature Preview
    const sigImg = document.getElementById('saved-sig-img');
    if (state.adminAuth.signatureDataUrl) {
      sigImg.src = state.adminAuth.signatureDataUrl;
      sigImg.classList.remove('hidden');
    } else {
      sigImg.classList.add('hidden');
    }
  }

  let draggedAdminNavIdx = null;

  function renderAdminNavOrderList() {
    const list = document.getElementById('admin-nav-order-list');
    list.innerHTML = state.nav
      .map(
        (item, idx) => `
        <li class="nav-order-item" draggable="true" data-anav-idx="${idx}">
          <span class="drag-grip" title="Drag to reorder">⋮⋮</span>
          <input type="text" class="nav-label-edit" data-anav-label="${item.id}" value="${escapeHtml(item.label)}">
          <div class="order-move-btns">
            <button type="button" class="icon-mini-btn" data-amove-up="${idx}" ${idx === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="icon-mini-btn" data-amove-down="${idx}" ${idx === state.nav.length - 1 ? 'disabled' : ''}>↓</button>
          </div>
        </li>`
      )
      .join('');

    list.querySelectorAll('.nav-order-item').forEach((li) => {
      li.addEventListener('dragstart', (e) => {
        draggedAdminNavIdx = Number(li.dataset.anavIdx);
        li.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      });
      li.addEventListener('dragend', () => {
        li.classList.remove('dragging');
        list.querySelectorAll('.nav-order-item').forEach((el) => el.classList.remove('drag-over'));
      });
      li.addEventListener('dragover', (e) => { e.preventDefault(); li.classList.add('drag-over'); });
      li.addEventListener('dragleave', () => li.classList.remove('drag-over'));
      li.addEventListener('drop', (e) => {
        e.preventDefault();
        const targetIdx = Number(li.dataset.anavIdx);
        if (draggedAdminNavIdx === null || draggedAdminNavIdx === targetIdx) return;
        const [moved] = state.nav.splice(draggedAdminNavIdx, 1);
        state.nav.splice(targetIdx, 0, moved);
        draggedAdminNavIdx = null;
        saveState();
        renderNavigation();
        renderAdminNavOrderList();
      });
    });

    list.querySelectorAll('[data-amove-up]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.amoveUp);
        if (idx <= 0) return;
        [state.nav[idx - 1], state.nav[idx]] = [state.nav[idx], state.nav[idx - 1]];
        saveState();
        renderNavigation();
        renderAdminNavOrderList();
      });
    });

    list.querySelectorAll('[data-amove-down]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.amoveDown);
        if (idx >= state.nav.length - 1) return;
        [state.nav[idx + 1], state.nav[idx]] = [state.nav[idx], state.nav[idx + 1]];
        saveState();
        renderNavigation();
        renderAdminNavOrderList();
      });
    });

    list.querySelectorAll('[data-anav-label]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const target = state.nav.find((n) => n.id === inp.dataset.anavLabel);
        if (target && inp.value.trim()) {
          target.label = inp.value.trim();
          saveState();
          renderNavigation();
        }
      });
    });
  }

  /* ========================================================================
     EVENT WIRING & BOOTSTRAP
     ======================================================================== */
  function wireGlobalEvents() {
    // 1. Secret Owner Vault trigger (triple-tap pulsing gold dot on main & shutdown screens)
    attachTripleTapVaultTrigger('vault-trigger-dot');
    attachTripleTapVaultTrigger('shutdown-vault-dot');

    // 2. Secret Mechanical 5-Point Admin Lock (TL -> TR -> BL -> BR -> Middle)
    initMechanicalAdminLock();

    // Owner Vault Keypad
    document.querySelectorAll('#vault-keypad .key-btn').forEach((btn) => {
      btn.addEventListener('click', () => handlePinKey(btn.dataset.key));
    });
    document.getElementById('vault-close-btn').addEventListener('click', closeOwnerVault);
    document.getElementById('owner-close-btn').addEventListener('click', closeOwnerCommandPanel);

    // Admin Vault Keypad & Signature Clear
    document.querySelectorAll('#admin-keypad .key-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleAdminPinKey(btn.dataset.akey));
    });
    document.getElementById('admin-vault-close-btn').addEventListener('click', closeAdminVault);
    document.getElementById('sig-clear-btn').addEventListener('click', clearSignaturePad);
    document.getElementById('admin-console-close-btn').addEventListener('click', closeAdminConsole);

    // Keyboard support for both vaults
    document.addEventListener('keydown', (e) => {
      if (ui.vault.open && ui.vault.stage === 'passcode') {
        if (/^\d$/.test(e.key)) handlePinKey(e.key);
        else if (e.key === 'Backspace') handlePinKey('back');
        else if (e.key === 'Escape') closeOwnerVault();
      } else if (ui.adminVault.open && ui.adminVault.stage === 'passcode') {
        if (/^\d$/.test(e.key)) handleAdminPinKey(e.key);
        else if (e.key === 'Backspace') handleAdminPinKey('back');
        else if (e.key === 'Escape') closeAdminVault();
      } else if (e.key === 'Escape') {
        document.getElementById('detail-modal').classList.add('hidden');
        document.getElementById('install-modal').classList.add('hidden');
      }
    });

    // Owner Panel Section Tabs
    document.querySelectorAll('.owner-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        ui.ownerTab = tab.dataset.otab;
        renderOwnerPanel();
      });
    });

    // Owner AI Request Box -> Send to Admin
    document.getElementById('ai-command-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('ai-command-input');
      handleOwnerAiRequest(input.value);
      input.value = '';
    });
    document.querySelectorAll('.ai-chip').forEach((chip) => {
      chip.addEventListener('click', () => handleOwnerAiRequest(chip.dataset.cmd));
    });

    // Owner Direct Private Message to Admin
    document.getElementById('owner-direct-msg-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('owner-direct-msg-input');
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      queueOwnerRequestToAdmin('message', text, null);
    });

    // Owner Nav Reorder Request -> Send to Admin
    document.getElementById('send-nav-request-btn').addEventListener('click', () => {
      const orderStr = ui.ownerDraftNav.map((n) => n.label).join(' → ');
      queueOwnerRequestToAdmin('nav', `Nav Order Change Request: ${orderStr}`, {
        nav: JSON.parse(JSON.stringify(ui.ownerDraftNav))
      });
      ui.ownerTab = 'dispatch';
      renderOwnerPanel();
    });

    // Owner Branding Request -> Send to Admin
    document.querySelectorAll('#accent-swatches .swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.ownerDraftAccent = btn.dataset.accent;
        renderOwnerPanel();
      });
    });

    document.getElementById('request-branding-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('brand-input-title').value.trim() || state.branding.title;
      const subtitle = document.getElementById('brand-input-subtitle').value.trim();
      const announcement = document.getElementById('brand-input-announcement').value.trim();
      const accent = ui.ownerDraftAccent;
      const summary = `Branding Request — Title: "${title}", Subtitle: "${subtitle}", Theme: ${accent}${announcement ? `, Banner: "${announcement}"` : ''}`;
      queueOwnerRequestToAdmin('branding', summary, { title, subtitle, announcement, accent });
      ui.ownerTab = 'dispatch';
      renderOwnerPanel();
    });

    // Owner Custom Button Request -> Send to Admin
    document.getElementById('add-button-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const label = document.getElementById('new-btn-label').value.trim();
      const type = document.getElementById('new-btn-type').value;
      const value = document.getElementById('new-btn-value').value.trim();
      if (!label || !value) return;
      queueOwnerRequestToAdmin('button', `Add Custom Button: "${label}" (${type}: ${value})`, {
        id: 'cbtn-' + Date.now(),
        label,
        type,
        value
      });
      e.target.reset();
      ui.ownerTab = 'dispatch';
      renderOwnerPanel();
    });

    // Owner Custom Location Request -> Send to Admin
    document.getElementById('add-location-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('new-loc-name').value.trim();
      const category = document.getElementById('new-loc-cat').value;
      const hours = document.getElementById('new-loc-hours').value.trim() || 'Daily 09:00–19:00';
      const address = document.getElementById('new-loc-address').value.trim();
      const notes = document.getElementById('new-loc-notes').value.trim() || 'Requested by Owner Joseph.';
      if (!name || !address) return;
      queueOwnerRequestToAdmin('location', `Add ${category} Location: "${name}" — ${address}`, {
        id: 'loc-' + Date.now(),
        name,
        category,
        address,
        hours,
        phone: 'Directory listed',
        distance: 'DFW',
        checkins: 1,
        notes
      });
      e.target.reset();
      ui.ownerTab = 'dispatch';
      renderOwnerPanel();
    });

    // Owner Shutdown Request -> Send to Admin
    document.getElementById('request-shutdown-btn').addEventListener('click', () => {
      const headline = document.getElementById('shutdown-input-headline').value.trim() || state.shutdown.headline;
      const message = document.getElementById('shutdown-input-message').value.trim() || state.shutdown.message;
      const nextActive = !state.shutdown.active;
      queueOwnerRequestToAdmin(
        'shutdown',
        nextActive ? `URGENT: Requesting Emergency Shutdown ("${headline}")` : 'Requesting to restore RallyPoint online.',
        { active: nextActive, headline, message }
      );
      ui.ownerTab = 'dispatch';
      renderOwnerPanel();
    });

    // Admin Console Tabs
    document.querySelectorAll('.admin-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        ui.adminTab = tab.dataset.atab;
        renderAdminConsole();
      });
    });

    // Admin Private Reply to Joseph
    document.getElementById('admin-reply-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('admin-reply-input');
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      state.adminDispatch.unshift({
        id: 'disp-' + Date.now(),
        from: 'Admin',
        kind: 'reply',
        summary: text,
        payload: null,
        status: 'reply',
        time: formatNow()
      });
      saveState();
      renderAdminConsole();
      showToast('Private reply sent to Joseph.');
    });

    // Admin Direct Live Controls
    document.getElementById('admin-brand-title').addEventListener('input', (e) => {
      state.branding.title = e.target.value.trim() || 'RallyPoint';
      saveState();
      applyBrandingAndState();
    });
    document.getElementById('admin-brand-subtitle').addEventListener('input', (e) => {
      state.branding.subtitle = e.target.value;
      saveState();
      applyBrandingAndState();
    });
    document.getElementById('admin-brand-announcement').addEventListener('input', (e) => {
      state.branding.announcement = e.target.value;
      saveState();
      applyBrandingAndState();
    });
    document.querySelectorAll('#admin-accent-swatches .swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.branding.accent = btn.dataset.aaccent;
        saveState();
        applyBrandingAndState();
        renderAdminConsole();
      });
    });
    document.getElementById('admin-toggle-shutdown-btn').addEventListener('click', () => {
      state.shutdown.active = !state.shutdown.active;
      saveState();
      applyBrandingAndState();
      renderAdminConsole();
      showToast(state.shutdown.active ? 'Emergency Shutdown engaged by Admin.' : 'RallyPoint restored online.');
    });

    document.getElementById('reregister-sig-btn').addEventListener('click', () => {
      closeAdminConsole();
      openAdminVault(true);
    });

    document.getElementById('admin-reset-defaults-btn').addEventListener('click', () => {
      const preservedAuth = state.adminAuth;
      state = createDefaultState();
      state.adminAuth = preservedAuth;
      saveState();
      applyBrandingAndState();
      renderNavigation();
      renderMainView();
      renderAdminConsole();
      showToast('RallyPoint defaults restored (Admin signature kept).');
    });

    // Detail & Install Modals
    document.getElementById('detail-close-btn').addEventListener('click', () => document.getElementById('detail-modal').classList.add('hidden'));
    document.getElementById('detail-modal').addEventListener('click', (e) => { if (e.target.id === 'detail-modal') e.target.classList.add('hidden'); });
    document.getElementById('install-guide-btn').addEventListener('click', () => document.getElementById('install-modal').classList.remove('hidden'));
    document.getElementById('install-close-btn').addEventListener('click', () => document.getElementById('install-modal').classList.add('hidden'));
    document.getElementById('install-done-btn').addEventListener('click', () => document.getElementById('install-modal').classList.add('hidden'));
    document.getElementById('install-modal').addEventListener('click', (e) => { if (e.target.id === 'install-modal') e.target.classList.add('hidden'); });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  function init() {
    applyBrandingAndState();
    renderNavigation();
    renderMainView();
    wireGlobalEvents();
    registerServiceWorker();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
