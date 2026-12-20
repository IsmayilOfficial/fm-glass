const STORAGE_KEY = 'fm_glass_tracker_v1';

const PLATFORMS = ['All', 'PS5', 'PC', 'Xbox', 'Switch'];
const STATUSES = ['All', 'Playing', 'Completed', 'Paused', 'Backlog'];
const PRIORITIES = ['High', 'Normal', 'Low'];
const RELEASE_FILTERS = ['All', 'Upcoming', 'Just Released', 'Wishlisted'];
const STREAM_FILTERS = ['All', 'Live', 'Following', 'Recorded'];

const ACCENT_PRESETS = [
  { id: 'cyan', label: 'Cyan Lagoon', swatch: '#14b8a6' },
  { id: 'cobalt', label: 'Ocean Cobalt', swatch: '#3b82f6' },
  { id: 'emerald', label: 'Emerald Mint', swatch: '#10b981' },
  { id: 'amber', label: 'Sunset Amber', swatch: '#f59e0b' },
  { id: 'rose', label: 'Rose Quartz', swatch: '#ec4899' }
];

const PRESET_COVERS = [
  { id: 'assassins', label: 'Valhalla', type: 'img', src: './images/assassins.png' },
  { id: 'spiderman', label: 'Spider-Man', type: 'img', src: './images/spiderman.png' },
  { id: 'sackboy', label: 'Sackboy', type: 'img', src: './images/sackboy.png' },
  { id: 'cover-cyan', label: 'Ocean', type: 'svg', bg1: '#0b6e7a', bg2: '#35c9c3', labelText: 'RPG' },
  { id: 'cover-indigo', label: 'Night', type: 'svg', bg1: '#1f3c61', bg2: '#3f76a8', labelText: 'ACT' },
  { id: 'cover-emerald', label: 'Forest', type: 'svg', bg1: '#146b5c', bg2: '#65dfc9', labelText: 'ADV' },
  { id: 'cover-amber', label: 'Horizon', type: 'svg', bg1: '#8c5a18', bg2: '#e2b05a', labelText: 'IND' }
];

const PRESET_AVATARS = [
  { id: 'user-default', label: 'Default photo', type: 'img', src: './images/user.png' },
  { id: 'av-wave', label: 'Teal Crest', type: 'svg', bg1: '#0b6e7a', bg2: '#65dfc9', accent: '#ffffff' },
  { id: 'av-harbor', label: 'Harbor Blue', type: 'svg', bg1: '#1f3c61', bg2: '#5a97c9', accent: '#e6f7fa' },
  { id: 'av-mint', label: 'Mint Peak', type: 'svg', bg1: '#137c6d', bg2: '#7de8d2', accent: '#ffffff' },
  { id: 'av-dusk', label: 'Slate Dusk', type: 'svg', bg1: '#354f6b', bg2: '#6cdbeb', accent: '#ffffff' }
];

const STREAMS_DATA = [
  {
    id: 'st-1',
    title: 'Valhalla Raid Nights — Norway to England Full Run',
    streamer: 'Mira Vance',
    platform: 'Twitch',
    gameTitle: "Assassin's Creed Valhalla",
    gamePlatform: 'PS5',
    genre: 'Action RPG',
    status: 'Live',
    viewers: 18400,
    duration: 'Live · 2h 18m',
    cover: './images/assassins.png',
    gradient: ['#1f3c61', '#2f6d82'],
    description: 'Clearing mythic fortresses, testing dual-axe builds, and answering trophy hunting questions live.'
  },
  {
    id: 'st-2',
    title: 'No-Hit Morales Web-Swinging & Boss Rush',
    streamer: 'Devon Cole',
    platform: 'Twitch',
    gameTitle: 'Spider-Man: Miles Morales',
    gamePlatform: 'PS5',
    genre: 'Action',
    status: 'Live',
    viewers: 11200,
    duration: 'Live · 54m',
    cover: './images/spiderman.png',
    gradient: ['#1c3556', '#0d7e8c'],
    description: 'Chasing a clean Ultimate difficulty boss run using only venom finishers and stealth takedowns.'
  },
  {
    id: 'st-3',
    title: 'Co-Op Knitted Knight Gold Trophy Speedrun',
    streamer: 'Nora Lin',
    platform: 'YouTube',
    gameTitle: 'Sackboy: A Big Adventure',
    gamePlatform: 'PS5',
    genre: 'Platformer',
    status: 'Live',
    viewers: 4650,
    duration: 'Live · 1h 32m',
    cover: './images/sackboy.png',
    gradient: ['#146b5c', '#45bfa9'],
    description: 'Two-player split run aiming for every hidden orb and ace badge across Craftworld.'
  },
  {
    id: 'st-4',
    title: 'Hades High-Heat Escape Breakdown (32 Heat)',
    streamer: 'Tarek Haddad',
    platform: 'Twitch',
    gameTitle: 'Hades',
    gamePlatform: 'PC',
    genre: 'Roguelike',
    status: 'Recorded',
    viewers: 9300,
    duration: 'Recorded · 42m ago',
    cover: '',
    gradient: ['#224163', '#0b6e7a'],
    description: 'Walking through boon synergies, mirror talents, and pact setups for consistent high-heat clears.'
  }
];

const RELEASES_DATA = [
  {
    id: 'rel-1',
    title: 'Ghost of Yotei',
    platform: 'PS5',
    genre: 'Action Adventure',
    releaseWindow: 'October 2026',
    stage: 'Upcoming',
    coverId: 'cover-indigo',
    description: 'Set across northern Japan in 1603 with expansive open vistas and grounded blade combat.'
  },
  {
    id: 'rel-2',
    title: 'Hollow Knight: Silksong',
    platform: 'Switch',
    genre: 'Metroidvania',
    releaseWindow: 'Released Mar 2026',
    stage: 'Just Released',
    coverId: 'cover-cyan',
    description: 'Fast acrobatic platforming and intricate boss encounters in a brand-new haunted kingdom.'
  },
  {
    id: 'rel-3',
    title: 'Fable',
    platform: 'Xbox',
    genre: 'Action RPG',
    releaseWindow: 'November 2026',
    stage: 'Upcoming',
    coverId: 'cover-emerald',
    description: 'A witty fantasy reboot in Albion focused on player choice, humor, and dynamic storytelling.'
  },
  {
    id: 'rel-4',
    title: 'Slay the Spire 2',
    platform: 'PC',
    genre: 'Deckbuilder',
    releaseWindow: 'Released May 2026',
    stage: 'Just Released',
    coverId: 'cover-amber',
    description: 'New playable classes, alternate spire biomes, and expanded relic combinations.'
  }
];

function createDefaultState() {
  const now = Date.now();
  return {
    profile: {
      name: 'Alex Rivera',
      handle: '@arivera',
      platform: 'PS5',
      bio: 'Focusing on story-driven adventures and weekend co-op.',
      avatarId: 'user-default',
      customAvatarDataUrl: '',
      isPro: false,
      billing: 'monthly'
    },
    preferences: {
      theme: 'light',
      accent: 'cyan'
    },
    games: [
      {
        id: 'game-valhalla',
        title: "Assassin's Creed Valhalla",
        platform: 'PS5',
        genre: 'Action RPG',
        status: 'Playing',
        priority: 'High',
        progress: 68,
        hours: 44,
        rating: 4,
        coverId: 'assassins',
        customCoverDataUrl: '',
        notes: 'Halfway through the Sciropescire arc.',
        sessions: [
          {
            id: 'ses-val-2',
            hours: 2,
            progress: 68,
            note: 'Completed the Sciropescire fortress siege.',
            createdAt: now - 1000 * 60 * 35
          },
          {
            id: 'ses-val-1',
            hours: 1.5,
            progress: 62,
            note: 'Explored river raids and upgraded dual axes.',
            createdAt: now - 1000 * 60 * 60 * 26
          }
        ],
        updatedAt: now - 1000 * 60 * 35
      },
      {
        id: 'game-spiderman',
        title: 'Spider-Man: Miles Morales',
        platform: 'PS5',
        genre: 'Action',
        status: 'Playing',
        priority: 'High',
        progress: 85,
        hours: 18,
        rating: 5,
        coverId: 'spiderman',
        customCoverDataUrl: '',
        notes: 'Cleaning up Roxxon labs before the final mission.',
        sessions: [
          {
            id: 'ses-spm-1',
            hours: 1.5,
            progress: 85,
            note: 'Cleared two Roxxon underground bases.',
            createdAt: now - 1000 * 60 * 120
          }
        ],
        updatedAt: now - 1000 * 60 * 120
      },
      {
        id: 'game-sackboy',
        title: 'Sackboy: A Big Adventure',
        platform: 'PS5',
        genre: 'Platformer',
        status: 'Playing',
        priority: 'Normal',
        progress: 42,
        hours: 9,
        rating: 4,
        coverId: 'sackboy',
        customCoverDataUrl: '',
        notes: 'Weekend co-op run with Sam.',
        sessions: [
          {
            id: 'ses-sb-1',
            hours: 2,
            progress: 42,
            note: 'Co-op levels in The Kingdom of Crablantis.',
            createdAt: now - 1000 * 60 * 240
          }
        ],
        updatedAt: now - 1000 * 60 * 240
      },
      {
        id: 'game-hades',
        title: 'Hades',
        platform: 'PC',
        genre: 'Roguelike',
        status: 'Completed',
        priority: 'Normal',
        progress: 100,
        hours: 52,
        rating: 5,
        coverId: 'cover-cyan',
        customCoverDataUrl: '',
        notes: 'Cleared 16 Heat with Shield of Chaos.',
        sessions: [
          {
            id: 'ses-had-1',
            hours: 1,
            progress: 100,
            note: 'Final 16 Heat clear against Hades.',
            createdAt: now - 1000 * 60 * 60 * 18
          }
        ],
        updatedAt: now - 1000 * 60 * 60 * 18
      },
      {
        id: 'game-zelda',
        title: 'Zelda: Tears of the Kingdom',
        platform: 'Switch',
        genre: 'Adventure',
        status: 'Paused',
        priority: 'Normal',
        progress: 35,
        hours: 26,
        rating: 5,
        coverId: 'cover-emerald',
        customCoverDataUrl: '',
        notes: 'Two regional phenomena complete; pausing for autumn releases.',
        sessions: [],
        updatedAt: now - 1000 * 60 * 60 * 36
      },
      {
        id: 'game-alanwake',
        title: 'Alan Wake 2',
        platform: 'PC',
        genre: 'Survival Horror',
        status: 'Backlog',
        priority: 'High',
        progress: 0,
        hours: 0,
        rating: 0,
        coverId: 'cover-indigo',
        customCoverDataUrl: '',
        notes: 'Queued up next after finishing Miles Morales.',
        sessions: [],
        updatedAt: now - 1000 * 60 * 60 * 60
      }
    ],
    followedStreamIds: ['st-1'],
    wishlistedReleaseIds: ['rel-1', 'rel-2']
  };
}

function normalizeSession(raw) {
  const hours = Math.max(0.5, Math.min(99, Number(raw?.hours) || 1));
  const progress = Math.max(0, Math.min(100, Math.round(Number(raw?.progress) || 0)));
  return {
    id: typeof raw?.id === 'string' && raw.id ? raw.id : `ses-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    hours,
    progress,
    note: typeof raw?.note === 'string' ? raw.note.slice(0, 160) : '',
    createdAt: Number(raw?.createdAt) || Date.now()
  };
}

function normalizeGame(raw) {
  const title = typeof raw?.title === 'string' && raw.title.trim() ? raw.title.trim().slice(0, 80) : 'Untitled Game';
  const platform = PLATFORMS.includes(raw?.platform) && raw.platform !== 'All' ? raw.platform : 'PC';
  const status = STATUSES.includes(raw?.status) && raw.status !== 'All' ? raw.status : 'Backlog';
  const priority = PRIORITIES.includes(raw?.priority) ? raw.priority : 'Normal';
  const progress = Math.max(0, Math.min(100, Math.round(Number(raw?.progress) || 0)));
  const hours = Math.max(0, Math.min(9999, Number(raw?.hours) || 0));
  const rating = Math.max(0, Math.min(5, Math.round(Number(raw?.rating) || 0)));
  const coverId = PRESET_COVERS.some((c) => c.id === raw?.coverId) ? raw.coverId : 'cover-cyan';
  const customCoverDataUrl =
    typeof raw?.customCoverDataUrl === 'string' && raw.customCoverDataUrl.startsWith('data:image/')
      ? raw.customCoverDataUrl
      : '';
  const sessions = Array.isArray(raw?.sessions) ? raw.sessions.map(normalizeSession) : [];
  return {
    id: typeof raw?.id === 'string' && raw.id ? raw.id : `game-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    platform,
    genre: typeof raw?.genre === 'string' && raw.genre.trim() ? raw.genre.trim().slice(0, 40) : 'Adventure',
    status,
    priority,
    progress,
    hours,
    rating,
    coverId,
    customCoverDataUrl,
    notes: typeof raw?.notes === 'string' ? raw.notes.slice(0, 240) : '',
    sessions,
    updatedAt: Number(raw?.updatedAt) || Date.now()
  };
}

function normalizeState(raw) {
  const defaults = createDefaultState();
  const rawTheme = raw?.preferences?.theme;
  const rawAccent = raw?.preferences?.accent;
  return {
    profile: { ...defaults.profile, ...(raw?.profile && typeof raw.profile === 'object' ? raw.profile : {}) },
    preferences: {
      theme: rawTheme === 'dark' ? 'dark' : 'light',
      accent: ACCENT_PRESETS.some((a) => a.id === rawAccent) ? rawAccent : 'cyan'
    },
    games: Array.isArray(raw?.games) ? raw.games.map(normalizeGame) : defaults.games,
    followedStreamIds: Array.isArray(raw?.followedStreamIds)
      ? raw.followedStreamIds.filter((id) => typeof id === 'string')
      : defaults.followedStreamIds,
    wishlistedReleaseIds: Array.isArray(raw?.wishlistedReleaseIds)
      ? raw.wishlistedReleaseIds.filter((id) => typeof id === 'string')
      : defaults.wishlistedReleaseIds
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return createDefaultState();
  }
}

let state = loadState();
let ui = {
  tab: 'games',
  search: '',
  platformFilter: 'All',
  statusFilter: 'All',
  releaseFilter: 'All',
  streamFilter: 'All',
  sortBy: 'recent',
  selectedCoverId: 'assassins',
  pendingCustomCover: '',
  selectedAvatarId: 'user-default',
  pendingCustomAvatar: '',
  modalGameRating: 0,
  historyGameId: null,
  pickedBacklogId: null,
  activeStreamId: null,
  confirmCallback: null,
  lastDeletedGame: null,
  toastTimer: null
};

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    showToast('Browser storage is full. Try removing custom uploaded images.');
  }
}

// ---------- Safe Visual Helpers ----------

function makeSvgElement(width, height, viewBox, buildChildren) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('width', String(width));
  svg.setAttribute('height', String(height));
  svg.setAttribute('aria-hidden', 'true');
  buildChildren(svg, ns);
  return svg;
}

function createInitialsMonogram(text) {
  const words = (text || 'G').trim().split(/\s+/);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return words[0].slice(0, 2).toUpperCase();
}

function createCoverSvgNode(bg1, bg2, monogram) {
  const uid = `g_${Math.random().toString(36).slice(2, 8)}`;
  return makeSvgElement(80, 80, '0 0 80 80', (svg, ns) => {
    const defs = document.createElementNS(ns, 'defs');
    const grad = document.createElementNS(ns, 'linearGradient');
    grad.setAttribute('id', uid);
    grad.setAttribute('x1', '0');
    grad.setAttribute('y1', '0');
    grad.setAttribute('x2', '1');
    grad.setAttribute('y2', '1');
    const s1 = document.createElementNS(ns, 'stop');
    s1.setAttribute('offset', '0%');
    s1.setAttribute('stop-color', bg1);
    const s2 = document.createElementNS(ns, 'stop');
    s2.setAttribute('offset', '100%');
    s2.setAttribute('stop-color', bg2);
    grad.append(s1, s2);
    defs.append(grad);

    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('width', '80');
    rect.setAttribute('height', '80');
    rect.setAttribute('fill', `url(#${uid})`);

    const ring = document.createElementNS(ns, 'circle');
    ring.setAttribute('cx', '64');
    ring.setAttribute('cy', '18');
    ring.setAttribute('r', '26');
    ring.setAttribute('fill', 'rgba(255,255,255,0.14)');

    const label = document.createElementNS(ns, 'text');
    label.setAttribute('x', '40');
    label.setAttribute('y', '47');
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('fill', '#ffffff');
    label.setAttribute('font-size', '22');
    label.setAttribute('font-weight', '700');
    label.setAttribute('font-family', 'Poppins, sans-serif');
    label.textContent = monogram;

    svg.append(defs, rect, ring, label);
  });
}

function createAvatarSvgNode(bg1, bg2, accent, initials) {
  const uid = `av_${Math.random().toString(36).slice(2, 8)}`;
  return makeSvgElement(96, 96, '0 0 96 96', (svg, ns) => {
    const defs = document.createElementNS(ns, 'defs');
    const grad = document.createElementNS(ns, 'linearGradient');
    grad.setAttribute('id', uid);
    grad.setAttribute('x1', '0');
    grad.setAttribute('y1', '0');
    grad.setAttribute('x2', '1');
    grad.setAttribute('y2', '1');
    const s1 = document.createElementNS(ns, 'stop');
    s1.setAttribute('offset', '0%');
    s1.setAttribute('stop-color', bg1);
    const s2 = document.createElementNS(ns, 'stop');
    s2.setAttribute('offset', '100%');
    s2.setAttribute('stop-color', bg2);
    grad.append(s1, s2);
    defs.append(grad);

    const bg = document.createElementNS(ns, 'rect');
    bg.setAttribute('width', '96');
    bg.setAttribute('height', '96');
    bg.setAttribute('fill', `url(#${uid})`);

    const orb = document.createElementNS(ns, 'circle');
    orb.setAttribute('cx', '72');
    orb.setAttribute('cy', '20');
    orb.setAttribute('r', '28');
    orb.setAttribute('fill', 'rgba(255,255,255,0.16)');

    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', '48');
    text.setAttribute('y', '58');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', accent);
    text.setAttribute('font-size', '30');
    text.setAttribute('font-weight', '700');
    text.setAttribute('font-family', 'Poppins, sans-serif');
    text.textContent = initials;

    svg.append(defs, bg, orb, text);
  });
}

function renderCoverNode(coverId, customDataUrl, titleText) {
  if (customDataUrl && customDataUrl.startsWith('data:image/')) {
    const img = document.createElement('img');
    img.src = customDataUrl;
    img.alt = `${titleText} cover`;
    img.referrerPolicy = 'no-referrer';
    return img;
  }
  const preset = PRESET_COVERS.find((c) => c.id === coverId) || PRESET_COVERS[3];
  if (preset.type === 'img') {
    const img = document.createElement('img');
    img.src = preset.src;
    img.alt = `${titleText} cover`;
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => {
      const parent = img.parentElement;
      if (parent) {
        parent.replaceChildren(createCoverSvgNode('#0b6e7a', '#35c9c3', createInitialsMonogram(titleText)));
      }
    };
    return img;
  }
  return createCoverSvgNode(preset.bg1, preset.bg2, createInitialsMonogram(titleText));
}

function renderAvatarNode(avatarId, customDataUrl, nameText) {
  if (customDataUrl && customDataUrl.startsWith('data:image/')) {
    const img = document.createElement('img');
    img.src = customDataUrl;
    img.alt = `${nameText} avatar`;
    img.referrerPolicy = 'no-referrer';
    return img;
  }
  const preset = PRESET_AVATARS.find((a) => a.id === avatarId) || PRESET_AVATARS[0];
  if (preset.type === 'img') {
    const img = document.createElement('img');
    img.src = preset.src;
    img.alt = `${nameText} avatar`;
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => {
      const parent = img.parentElement;
      if (parent) {
        parent.replaceChildren(createAvatarSvgNode('#0b6e7a', '#65dfc9', '#ffffff', createInitialsMonogram(nameText)));
      }
    };
    return img;
  }
  return createAvatarSvgNode(preset.bg1, preset.bg2, preset.accent, createInitialsMonogram(nameText));
}

function createBannerSvg(bg1, bg2, label) {
  const uid = `bn_${Math.random().toString(36).slice(2, 8)}`;
  return makeSvgElement(480, 270, '0 0 480 270', (svg, ns) => {
    const defs = document.createElementNS(ns, 'defs');
    const grad = document.createElementNS(ns, 'linearGradient');
    grad.setAttribute('id', uid);
    grad.setAttribute('x1', '0');
    grad.setAttribute('y1', '0');
    grad.setAttribute('x2', '1');
    grad.setAttribute('y2', '1');
    const s1 = document.createElementNS(ns, 'stop');
    s1.setAttribute('offset', '0%');
    s1.setAttribute('stop-color', bg1);
    const s2 = document.createElementNS(ns, 'stop');
    s2.setAttribute('offset', '100%');
    s2.setAttribute('stop-color', bg2);
    grad.append(s1, s2);
    defs.append(grad);

    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('width', '480');
    rect.setAttribute('height', '270');
    rect.setAttribute('fill', `url(#${uid})`);

    const c1 = document.createElementNS(ns, 'circle');
    c1.setAttribute('cx', '390');
    c1.setAttribute('cy', '50');
    c1.setAttribute('r', '110');
    c1.setAttribute('fill', 'rgba(255,255,255,0.12)');

    const c2 = document.createElementNS(ns, 'circle');
    c2.setAttribute('cx', '80');
    c2.setAttribute('cy', '220');
    c2.setAttribute('r', '90');
    c2.setAttribute('fill', 'rgba(255,255,255,0.08)');

    const text = document.createElementNS(ns, 'text');
    text.setAttribute('x', '240');
    text.setAttribute('y', '132');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', 'rgba(255,255,255,0.92)');
    text.setAttribute('font-size', '34');
    text.setAttribute('font-weight', '700');
    text.setAttribute('font-family', 'Poppins, sans-serif');
    text.textContent = label;

    svg.append(defs, rect, c1, c2, text);
  });
}

function createIconSvg(kind) {
  return makeSvgElement(17, 17, '0 0 24 24', (svg, ns) => {
    svg.setAttribute('fill', kind === 'star-filled' ? 'currentColor' : 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    const paths = {
      edit: ['M12 20h9', 'M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z'],
      trash: ['M3 6h18', 'M8 6V4h8v2', 'M19 6l-1 14H6L5 6', 'M10 11v6', 'M14 11v6'],
      check: ['M20 6 9 17l-5-5'],
      history: ['M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5', 'M12 7v5l3 2'],
      play: ['M6 4l14 8-14 8z'],
      sun: ['M12 4v2', 'M12 18v2', 'M4.93 4.93l1.41 1.41', 'M17.66 17.66l1.41 1.41', 'M2 12h2', 'M20 12h2', 'M6.34 17.66l-1.41 1.41', 'M19.07 4.93l-1.41 1.41'],
      moon: ['M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z'],
      star: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'],
      'star-filled': ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z']
    };
    if (kind === 'sun') {
      const circle = document.createElementNS(ns, 'circle');
      circle.setAttribute('cx', '12');
      circle.setAttribute('cy', '12');
      circle.setAttribute('r', '4');
      svg.append(circle);
    }
    (paths[kind] || []).forEach((d) => {
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      svg.append(p);
    });
  });
}

function formatHoursLabel(hours) {
  const num = Math.max(0, Number(hours) || 0);
  const rounded = Math.round(num * 10) / 10;
  return `${Number.isInteger(rounded) ? rounded : rounded.toFixed(1)}h`;
}

function formatSessionDate(ts) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(new Date(ts));
  } catch {
    return '';
  }
}

function formatNumberCompact(num) {
  if (num >= 1000) return `${(num / 1000).toFixed(num % 1000 === 0 ? 0 : 1)}K`;
  return String(num);
}

function resizeImageFileToDataUrl(file, maxSize = 256) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please choose a valid image file.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode image.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// ---------- Rendering ----------

const dom = {
  sidebar: document.getElementById('sidebar'),
  sidebarBackdrop: document.getElementById('sidebarBackdrop'),
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileViewTitle: document.getElementById('mobileViewTitle'),
  mobileAvatarMount: document.getElementById('mobileAvatarMount'),
  sidebarAvatarMount: document.getElementById('sidebarAvatarMount'),
  sidebarUserName: document.getElementById('sidebarUserName'),
  sidebarUserMeta: document.getElementById('sidebarUserMeta'),
  sidebarUserBio: document.getElementById('sidebarUserBio'),
  proBtn: document.getElementById('openProBtn'),
  proCardTitle: document.getElementById('proCardTitle'),
  proCardSubtitle: document.getElementById('proCardSubtitle'),
  countStreams: document.getElementById('countStreams'),
  countActive: document.getElementById('countActive'),
  countNew: document.getElementById('countNew'),
  countLibrary: document.getElementById('countLibrary'),
  viewTitle: document.getElementById('viewTitle'),
  viewSubtitle: document.getElementById('viewSubtitle'),
  pickNextBtn: document.getElementById('pickNextBtn'),
  addGameBtn: document.getElementById('addGameBtn'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  themeToggleIcon: document.getElementById('themeToggleIcon'),
  themeToggleLabel: document.getElementById('themeToggleLabel'),
  accentSwatches: document.getElementById('accentSwatches'),
  statsStrip: document.getElementById('statsStrip'),
  statActive: document.getElementById('statActive'),
  statCompleted: document.getElementById('statCompleted'),
  statAverage: document.getElementById('statAverage'),
  statHours: document.getElementById('statHours'),
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  primaryFilterGroup: document.getElementById('primaryFilterGroup'),
  secondaryFilterRow: document.getElementById('secondaryFilterRow'),
  statusFilterGroup: document.getElementById('statusFilterGroup'),
  sortWrap: document.getElementById('sortWrap'),
  sortSelect: document.getElementById('sortSelect'),
  contentArea: document.getElementById('contentArea'),
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toastMessage'),
  toastActionBtn: document.getElementById('toastActionBtn')
};

function applyAppearance() {
  document.documentElement.dataset.theme = state.preferences.theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.accent = state.preferences.accent || 'cyan';
}

function renderAppearanceControls() {
  const isDark = state.preferences.theme === 'dark';
  dom.themeToggleBtn.setAttribute('aria-pressed', String(isDark));
  dom.themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to Light Glass theme' : 'Switch to Dark Glass theme');
  dom.themeToggleIcon.replaceChildren(createIconSvg(isDark ? 'sun' : 'moon'));
  dom.themeToggleLabel.textContent = isDark ? 'Light Glass' : 'Dark Glass';

  dom.accentSwatches.replaceChildren(
    ...ACCENT_PRESETS.map((preset) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const selected = state.preferences.accent === preset.id;
      btn.className = `accent-swatch${selected ? ' is-selected' : ''}`;
      btn.style.backgroundColor = preset.swatch;
      btn.title = preset.label;
      btn.setAttribute('aria-label', `${preset.label} accent`);
      btn.setAttribute('aria-pressed', String(selected));
      btn.addEventListener('click', () => {
        state.preferences.accent = preset.id;
        applyAppearance();
        saveState();
        renderAppearanceControls();
      });
      return btn;
    })
  );
}

function renderSidebar() {
  const { name, handle, isPro, bio, avatarId, customAvatarDataUrl } = state.profile;
  const memberLabel = isPro ? 'Pro Member' : 'Standard Member';
  dom.sidebarUserName.textContent = name;
  dom.sidebarUserMeta.textContent = handle ? `${handle} · ${memberLabel}` : memberLabel;
  dom.sidebarUserBio.textContent = bio || 'Add a short bio from your profile settings.';

  dom.sidebarAvatarMount.replaceChildren(renderAvatarNode(avatarId, customAvatarDataUrl, name));
  dom.mobileAvatarMount.replaceChildren(renderAvatarNode(avatarId, customAvatarDataUrl, name));

  const activeCount = state.games.filter((g) => g.status === 'Playing').length;
  dom.countStreams.textContent = String(STREAMS_DATA.length);
  dom.countActive.textContent = String(activeCount);
  dom.countNew.textContent = String(RELEASES_DATA.length);
  dom.countLibrary.textContent = String(state.games.length);

  dom.proBtn.classList.toggle('is-pro-active', isPro);
  dom.proCardTitle.textContent = isPro ? 'Pro Member active' : 'Join Pro for free games.';
  dom.proCardSubtitle.textContent = isPro ? 'Manage plan & perks' : 'View membership plans';

  renderAppearanceControls();

  document.querySelectorAll('[data-tab]').forEach((btn) => {
    const isActive = btn.dataset.tab === ui.tab;
    btn.classList.toggle('is-active', isActive);
    if (isActive) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
}

function renderSummaryStats() {
  const total = state.games.length;
  const active = state.games.filter((g) => g.status === 'Playing').length;
  const completed = state.games.filter((g) => g.status === 'Completed').length;
  const avg = total === 0
    ? 0
    : Math.round(state.games.reduce((sum, g) => sum + Number(g.progress || 0), 0) / total);
  const hours = state.games.reduce((sum, g) => sum + Number(g.hours || 0), 0);

  dom.statActive.textContent = String(active);
  dom.statCompleted.textContent = String(completed);
  dom.statAverage.textContent = `${avg}%`;
  dom.statHours.textContent = `${Number.isInteger(hours) ? hours : hours.toFixed(1)}h`;
}

function renderFilterButtons(container, items, activeValue, onSelect) {
  container.replaceChildren(
    ...items.map((label) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${label === activeValue ? ' is-active' : ''}`;
      btn.textContent = label;
      btn.addEventListener('click', () => onSelect(label));
      return btn;
    })
  );
}

function renderToolbar() {
  dom.clearSearchBtn.hidden = ui.search.length === 0;

  const isGameTab = ui.tab === 'games' || ui.tab === 'library';
  dom.statsStrip.hidden = !isGameTab;
  dom.sortWrap.hidden = !isGameTab;
  dom.secondaryFilterRow.hidden = ui.tab !== 'library';

  if (isGameTab) {
    dom.searchInput.placeholder = 'Search games, genres, or notes';
    renderFilterButtons(dom.primaryFilterGroup, PLATFORMS, ui.platformFilter, (val) => {
      ui.platformFilter = val;
      renderApp();
    });
    if (ui.tab === 'library') {
      renderFilterButtons(dom.statusFilterGroup, STATUSES, ui.statusFilter, (val) => {
        ui.statusFilter = val;
        renderApp();
      });
    }
  } else if (ui.tab === 'streams') {
    dom.searchInput.placeholder = 'Search streams, streamers, or games';
    renderFilterButtons(dom.primaryFilterGroup, STREAM_FILTERS, ui.streamFilter, (val) => {
      ui.streamFilter = val;
      renderApp();
    });
  } else {
    dom.searchInput.placeholder = 'Search upcoming or recent releases';
    renderFilterButtons(dom.primaryFilterGroup, RELEASE_FILTERS, ui.releaseFilter, (val) => {
      ui.releaseFilter = val;
      renderApp();
    });
  }
}

function getFilteredGames(onlyActive) {
  const q = ui.search.trim().toLowerCase();
  const filtered = state.games.filter((g) => {
    if (onlyActive && g.status !== 'Playing') return false;
    if (!onlyActive && ui.statusFilter !== 'All' && g.status !== ui.statusFilter) return false;
    if (ui.platformFilter !== 'All' && g.platform !== ui.platformFilter) return false;
    if (q) {
      const hay = `${g.title} ${g.platform} ${g.genre} ${g.priority || ''} ${g.notes || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const priorityRank = { High: 0, Normal: 1, Low: 2 };
  const sorted = [...filtered];
  if (ui.sortBy === 'priority') {
    sorted.sort((a, b) => {
      const diff = (priorityRank[a.priority] ?? 1) - (priorityRank[b.priority] ?? 1);
      return diff !== 0 ? diff : (b.updatedAt || 0) - (a.updatedAt || 0);
    });
  } else if (ui.sortBy === 'rating-desc') {
    sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0) || (b.updatedAt || 0) - (a.updatedAt || 0));
  } else if (ui.sortBy === 'progress-desc') sorted.sort((a, b) => b.progress - a.progress);
  else if (ui.sortBy === 'progress-asc') sorted.sort((a, b) => a.progress - b.progress);
  else if (ui.sortBy === 'hours-desc') sorted.sort((a, b) => b.hours - a.hours);
  else if (ui.sortBy === 'title-asc') sorted.sort((a, b) => a.title.localeCompare(b.title));
  else sorted.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  return sorted;
}

function logQuickHour(gameId) {
  const target = state.games.find((g) => g.id === gameId);
  if (!target) return;
  const prevHours = target.hours;
  const prevStatus = target.status;
  const prevUpdated = target.updatedAt;
  const session = {
    id: `ses-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    hours: 1,
    progress: target.progress,
    note: 'Quick +1h session',
    createdAt: Date.now()
  };

  target.hours = Math.round((Number(target.hours || 0) + 1) * 10) / 10;
  if (target.status === 'Backlog') target.status = 'Playing';
  target.sessions = [session, ...(Array.isArray(target.sessions) ? target.sessions : [])];
  target.updatedAt = Date.now();
  saveState();
  renderApp();

  showToast(`Logged +1h on ${target.title}`, 'Undo', () => {
    const g = state.games.find((item) => item.id === gameId);
    if (!g) return;
    g.hours = prevHours;
    g.status = prevStatus;
    g.updatedAt = prevUpdated;
    g.sessions = (g.sessions || []).filter((s) => s.id !== session.id);
    saveState();
    renderApp();
    showToast('Session reverted');
  });
}

function buildGameCard(game) {
  const card = document.createElement('article');
  card.className = 'card';

  const cover = document.createElement('div');
  cover.className = 'card-cover';
  cover.append(renderCoverNode(game.coverId, game.customCoverDataUrl, game.title));

  const info = document.createElement('div');
  info.className = 'card-info';

  const titleRow = document.createElement('div');
  titleRow.className = 'card-title-row';
  const title = document.createElement('h2');
  title.className = 'card-title';
  title.textContent = game.title;
  titleRow.append(title);

  const meta = document.createElement('p');
  meta.className = 'card-meta';
  const parts = [game.platform];
  if (game.genre) parts.push(game.genre);
  parts.push(game.status);
  if ((game.status === 'Backlog' || game.status === 'Paused') && game.priority && game.priority !== 'Normal') {
    parts.push(`${game.priority} priority`);
  }
  parts.push(formatHoursLabel(game.hours));
  if (game.rating > 0) parts.push(`★ ${game.rating}/5`);
  if (Array.isArray(game.sessions) && game.sessions.length > 0) {
    parts.push(`${game.sessions.length} ${game.sessions.length === 1 ? 'session' : 'sessions'}`);
  }
  meta.textContent = parts.join(' · ');

  info.append(titleRow, meta);

  if (game.notes) {
    const note = document.createElement('p');
    note.className = 'card-note';
    note.textContent = game.notes;
    info.append(note);
  }

  const progressWrap = document.createElement('div');
  progressWrap.className = 'progress-control';
  const range = document.createElement('input');
  range.type = 'range';
  range.min = '0';
  range.max = '100';
  range.value = String(game.progress);
  range.className = 'glass-range';
  range.style.setProperty('--fill', `${game.progress}%`);
  range.setAttribute('aria-label', `${game.title} completion percentage`);

  const right = document.createElement('div');
  right.className = 'card-right';
  const pct = document.createElement('span');
  pct.className = 'percentage';
  pct.textContent = `${game.progress}%`;

  range.addEventListener('input', () => {
    const val = Number(range.value);
    range.style.setProperty('--fill', `${val}%`);
    pct.textContent = `${val}%`;
  });

  range.addEventListener('change', () => {
    const val = Number(range.value);
    const target = state.games.find((g) => g.id === game.id);
    if (!target) return;
    target.progress = val;
    target.updatedAt = Date.now();
    if (val === 100 && target.status !== 'Completed') {
      target.status = 'Completed';
      showToast(`Completed ${target.title}`);
    } else if (val < 100 && target.status === 'Completed') {
      target.status = 'Playing';
    }
    saveState();
    renderApp();
  });

  progressWrap.append(range);
  info.append(progressWrap);

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const quickHourBtn = document.createElement('button');
  quickHourBtn.type = 'button';
  quickHourBtn.className = 'quick-hour-btn';
  quickHourBtn.title = 'Quick log +1 hour';
  quickHourBtn.setAttribute('aria-label', `Log 1 hour for ${game.title}`);
  quickHourBtn.textContent = '+1h';
  quickHourBtn.addEventListener('click', () => logQuickHour(game.id));
  actions.append(quickHourBtn);

  const historyBtn = document.createElement('button');
  historyBtn.type = 'button';
  historyBtn.className = 'icon-btn';
  historyBtn.title = 'Play history & log session';
  historyBtn.setAttribute('aria-label', `Open play history for ${game.title}`);
  historyBtn.append(createIconSvg('history'));
  historyBtn.addEventListener('click', () => openHistoryModal(game.id));
  actions.append(historyBtn);

  if (game.status === 'Backlog' || game.status === 'Paused') {
    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'icon-btn';
    playBtn.title = 'Start playing';
    playBtn.setAttribute('aria-label', `Move ${game.title} to Active Games`);
    playBtn.append(createIconSvg('play'));
    playBtn.addEventListener('click', () => {
      const target = state.games.find((g) => g.id === game.id);
      if (!target) return;
      const prevStatus = target.status;
      target.status = 'Playing';
      target.updatedAt = Date.now();
      saveState();
      renderApp();
      showToast(`Moved ${target.title} to Active Games`, 'Undo', () => {
        const g = state.games.find((item) => item.id === game.id);
        if (!g) return;
        g.status = prevStatus;
        saveState();
        renderApp();
      });
    });
    actions.append(playBtn);
  }

  if (game.status !== 'Completed') {
    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'icon-btn';
    doneBtn.title = 'Mark as completed';
    doneBtn.setAttribute('aria-label', `Mark ${game.title} completed`);
    doneBtn.append(createIconSvg('check'));
    doneBtn.addEventListener('click', () => {
      const target = state.games.find((g) => g.id === game.id);
      if (!target) return;
      target.progress = 100;
      target.status = 'Completed';
      target.updatedAt = Date.now();
      saveState();
      renderApp();
      showToast(`Marked ${target.title} as completed`);
    });
    actions.append(doneBtn);
  }

  const editBtn = document.createElement('button');
  editBtn.type = 'button';
  editBtn.className = 'icon-btn';
  editBtn.title = 'Edit game';
  editBtn.setAttribute('aria-label', `Edit ${game.title}`);
  editBtn.append(createIconSvg('edit'));
  editBtn.addEventListener('click', () => openGameModal(game));

  const delBtn = document.createElement('button');
  delBtn.type = 'button';
  delBtn.className = 'icon-btn icon-btn--danger';
  delBtn.title = 'Delete game';
  delBtn.setAttribute('aria-label', `Delete ${game.title}`);
  delBtn.append(createIconSvg('trash'));
  delBtn.addEventListener('click', () => promptDeleteGame(game));

  actions.append(editBtn, delBtn);
  right.append(pct, actions);

  card.append(cover, info, right);
  return card;
}

function buildEmptyState(heading, message, buttonLabel, onAction) {
  const wrap = document.createElement('div');
  wrap.className = 'empty-state';
  const h3 = document.createElement('h3');
  h3.textContent = heading;
  const p = document.createElement('p');
  p.textContent = message;
  wrap.append(h3, p);
  if (buttonLabel && onAction) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-primary btn-sm';
    btn.textContent = buttonLabel;
    btn.addEventListener('click', onAction);
    wrap.append(btn);
  }
  return wrap;
}

function renderGamesView(onlyActive) {
  const games = getFilteredGames(onlyActive);
  if (games.length === 0) {
    const hasFilters = ui.search.trim() || ui.platformFilter !== 'All' || (!onlyActive && ui.statusFilter !== 'All');
    if (hasFilters) {
      dom.contentArea.replaceChildren(
        buildEmptyState(
          'No matching games',
          'Try clearing your search or choosing a different platform filter.',
          'Reset Filters',
          () => {
            ui.search = '';
            dom.searchInput.value = '';
            ui.platformFilter = 'All';
            ui.statusFilter = 'All';
            renderApp();
          }
        )
      );
    } else {
      dom.contentArea.replaceChildren(
        buildEmptyState(
          onlyActive ? 'No active games yet' : 'Your library is empty',
          'Add a game to start tracking progress, hours played, and personal notes.',
          'Add Your First Game',
          () => openGameModal(null)
        )
      );
    }
    return;
  }

  const list = document.createElement('div');
  list.className = 'cards-list';
  games.forEach((g) => list.append(buildGameCard(g)));
  dom.contentArea.replaceChildren(list);
}

function renderStreamsView() {
  const q = ui.search.trim().toLowerCase();
  const list = STREAMS_DATA.filter((st) => {
    const isFollowed = state.followedStreamIds.includes(st.id);
    if (ui.streamFilter === 'Live' && st.status !== 'Live') return false;
    if (ui.streamFilter === 'Recorded' && st.status !== 'Recorded') return false;
    if (ui.streamFilter === 'Following' && !isFollowed) return false;
    if (q) {
      const hay = `${st.title} ${st.streamer} ${st.gameTitle} ${st.platform}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (list.length === 0) {
    dom.contentArea.replaceChildren(
      buildEmptyState(
        'No streams found',
        ui.streamFilter === 'Following'
          ? 'Follow streamers from the All or Live tabs to build your feed.'
          : 'Adjust your search or stream filter to see available channels.',
        'Show All Streams',
        () => {
          ui.search = '';
          dom.searchInput.value = '';
          ui.streamFilter = 'All';
          renderApp();
        }
      )
    );
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'media-grid';

  list.forEach((st) => {
    const isFollowed = state.followedStreamIds.includes(st.id);
    const card = document.createElement('article');
    card.className = 'media-card';

    const thumb = document.createElement('div');
    thumb.className = 'media-thumb';
    if (st.cover) {
      const img = document.createElement('img');
      img.src = st.cover;
      img.alt = st.gameTitle;
      img.referrerPolicy = 'no-referrer';
      thumb.append(img);
    } else {
      thumb.append(createBannerSvg(st.gradient[0], st.gradient[1], st.gameTitle));
    }

    const scrim = document.createElement('div');
    scrim.className = 'media-scrim';
    const scrimText = document.createElement('span');
    scrimText.className = 'media-scrim-text';
    scrimText.textContent = `${st.duration} · ${formatNumberCompact(st.viewers)} viewers`;
    scrim.append(scrimText);
    thumb.append(scrim);

    const body = document.createElement('div');
    body.className = 'media-body';
    const meta = document.createElement('p');
    meta.className = 'card-meta';
    meta.textContent = `${st.streamer} · ${st.gameTitle} · ${st.platform}`;
    const title = document.createElement('h2');
    title.className = 'media-title';
    title.textContent = st.title;
    const desc = document.createElement('p');
    desc.className = 'media-desc';
    desc.textContent = st.description;

    const footer = document.createElement('div');
    footer.className = 'media-footer';

    const followBtn = document.createElement('button');
    followBtn.type = 'button';
    followBtn.className = `btn btn-sm ${isFollowed ? 'btn-primary' : 'btn-secondary'}`;
    followBtn.textContent = isFollowed ? 'Following' : 'Follow';
    followBtn.addEventListener('click', () => {
      if (isFollowed) {
        state.followedStreamIds = state.followedStreamIds.filter((id) => id !== st.id);
        showToast(`Unfollowed ${st.streamer}`);
      } else {
        state.followedStreamIds.push(st.id);
        showToast(`Following ${st.streamer}`);
      }
      saveState();
      renderApp();
    });

    const previewBtn = document.createElement('button');
    previewBtn.type = 'button';
    previewBtn.className = 'btn btn-secondary btn-sm';
    previewBtn.textContent = 'Details';
    previewBtn.addEventListener('click', () => openStreamModal(st));

    footer.append(followBtn, previewBtn);
    body.append(meta, title, desc, footer);
    card.append(thumb, body);
    grid.append(card);
  });

  dom.contentArea.replaceChildren(grid);
}

function renderNewReleasesView() {
  const q = ui.search.trim().toLowerCase();
  const list = RELEASES_DATA.filter((rel) => {
    const isWish = state.wishlistedReleaseIds.includes(rel.id);
    if (ui.releaseFilter === 'Upcoming' && rel.stage !== 'Upcoming') return false;
    if (ui.releaseFilter === 'Just Released' && rel.stage !== 'Just Released') return false;
    if (ui.releaseFilter === 'Wishlisted' && !isWish) return false;
    if (q) {
      const hay = `${rel.title} ${rel.platform} ${rel.genre} ${rel.description}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (list.length === 0) {
    dom.contentArea.replaceChildren(
      buildEmptyState(
        'No releases match',
        'Try another filter or browse all upcoming and recent titles.',
        'Show All Releases',
        () => {
          ui.search = '';
          dom.searchInput.value = '';
          ui.releaseFilter = 'All';
          renderApp();
        }
      )
    );
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'media-grid';

  list.forEach((rel) => {
    const isWish = state.wishlistedReleaseIds.includes(rel.id);
    const alreadyOwned = state.games.some((g) => g.title.toLowerCase() === rel.title.toLowerCase());
    const preset = PRESET_COVERS.find((c) => c.id === rel.coverId) || PRESET_COVERS[3];

    const card = document.createElement('article');
    card.className = 'media-card';

    const thumb = document.createElement('div');
    thumb.className = 'media-thumb';
    thumb.append(createBannerSvg(preset.bg1 || '#0b6e7a', preset.bg2 || '#35c9c3', rel.title));

    const scrim = document.createElement('div');
    scrim.className = 'media-scrim';
    const scrimText = document.createElement('span');
    scrimText.className = 'media-scrim-text';
    scrimText.textContent = `${rel.stage} · ${rel.releaseWindow}`;
    scrim.append(scrimText);
    thumb.append(scrim);

    const body = document.createElement('div');
    body.className = 'media-body';
    const meta = document.createElement('p');
    meta.className = 'card-meta';
    meta.textContent = `${rel.platform} · ${rel.genre}`;
    const title = document.createElement('h2');
    title.className = 'media-title';
    title.textContent = rel.title;
    const desc = document.createElement('p');
    desc.className = 'media-desc';
    desc.textContent = rel.description;

    const footer = document.createElement('div');
    footer.className = 'media-footer';

    const wishBtn = document.createElement('button');
    wishBtn.type = 'button';
    wishBtn.className = `btn btn-sm ${isWish ? 'btn-primary' : 'btn-secondary'}`;
    wishBtn.textContent = isWish ? 'Wishlisted' : 'Wishlist';
    wishBtn.addEventListener('click', () => {
      if (isWish) {
        state.wishlistedReleaseIds = state.wishlistedReleaseIds.filter((id) => id !== rel.id);
        showToast(`Removed ${rel.title} from wishlist`);
      } else {
        state.wishlistedReleaseIds.push(rel.id);
        showToast(`Added ${rel.title} to wishlist`);
      }
      saveState();
      renderApp();
    });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-secondary btn-sm';
    addBtn.disabled = alreadyOwned;
    addBtn.textContent = alreadyOwned ? 'In Library' : 'Add to Library';
    addBtn.addEventListener('click', () => {
      if (alreadyOwned) return;
      state.games.unshift({
        id: `game-${Date.now()}`,
        title: rel.title,
        platform: rel.platform,
        genre: rel.genre,
        status: rel.stage === 'Just Released' ? 'Playing' : 'Backlog',
        priority: 'Normal',
        progress: 0,
        hours: 0,
        rating: 0,
        coverId: rel.coverId,
        customCoverDataUrl: '',
        notes: rel.stage === 'Upcoming' ? `Launches ${rel.releaseWindow}.` : '',
        sessions: [],
        updatedAt: Date.now()
      });
      saveState();
      renderApp();
      showToast(`Added ${rel.title} to Library`);
    });

    footer.append(wishBtn, addBtn);
    body.append(meta, title, desc, footer);
    card.append(thumb, body);
    grid.append(card);
  });

  dom.contentArea.replaceChildren(grid);
}

function renderApp() {
  const headings = {
    games: ['Active Games', 'Track live progress across the games you are playing now.'],
    library: ['Game Library', 'Browse, filter, and organize your full game collection.'],
    streams: ['Live Streams', 'Follow creators and jump straight into games you want to track.'],
    new: ['New & Upcoming', 'Keep tabs on recent launches and save upcoming games to your wishlist.']
  };
  const [title, subtitle] = headings[ui.tab];
  dom.viewTitle.textContent = title;
  dom.viewSubtitle.textContent = subtitle;
  dom.mobileViewTitle.textContent = title;

  renderSidebar();
  renderSummaryStats();
  renderToolbar();

  if (ui.tab === 'games') renderGamesView(true);
  else if (ui.tab === 'library') renderGamesView(false);
  else if (ui.tab === 'streams') renderStreamsView();
  else renderNewReleasesView();
}

// ---------- Modals & Actions ----------

function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = false;
  closeMobileSidebar();
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.hidden = true;
}

function closeAllModals() {
  [
    'gameModalBackdrop',
    'profileModalBackdrop',
    'proModalBackdrop',
    'confirmModalBackdrop',
    'streamModalBackdrop',
    'historyModalBackdrop',
    'backlogPickerModalBackdrop'
  ].forEach(closeModal);
}

function openMobileSidebar() {
  dom.sidebar.classList.add('is-open');
  dom.sidebarBackdrop.hidden = false;
  dom.mobileMenuBtn.setAttribute('aria-expanded', 'true');
}

function closeMobileSidebar() {
  dom.sidebar.classList.remove('is-open');
  dom.sidebarBackdrop.hidden = true;
  dom.mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

function showToast(message, actionLabel, onAction) {
  if (ui.toastTimer) clearTimeout(ui.toastTimer);
  dom.toastMessage.textContent = message;
  if (actionLabel && onAction) {
    dom.toastActionBtn.textContent = actionLabel;
    dom.toastActionBtn.hidden = false;
    dom.toastActionBtn.onclick = () => {
      onAction();
      dom.toast.hidden = true;
    };
  } else {
    dom.toastActionBtn.hidden = true;
    dom.toastActionBtn.onclick = null;
  }
  dom.toast.hidden = false;
  ui.toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 4200);
}

function renderStarPicker(container, value, onChange) {
  const buttons = [1, 2, 3, 4, 5].map((star) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const filled = star <= value;
    btn.className = `star-btn${filled ? ' is-filled' : ''}`;
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', String(value === star));
    btn.setAttribute('aria-label', `Rate ${star} out of 5 stars`);
    btn.append(createIconSvg(filled ? 'star-filled' : 'star'));
    btn.addEventListener('click', () => onChange(star === value ? 0 : star));
    return btn;
  });

  if (value > 0) {
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'star-clear-btn';
    clearBtn.textContent = 'Clear';
    clearBtn.addEventListener('click', () => onChange(0));
    buttons.push(clearBtn);
  }

  container.replaceChildren(...buttons);
}

// Game Add / Edit Modal
function renderCoverPicker() {
  const container = document.getElementById('coverPicker');
  const titleHint = document.getElementById('gameTitleInput').value.trim() || 'Game';
  container.replaceChildren(
    ...PRESET_COVERS.map((preset) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `picker-option${!ui.pendingCustomCover && ui.selectedCoverId === preset.id ? ' is-selected' : ''}`;
      btn.title = preset.label;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(!ui.pendingCustomCover && ui.selectedCoverId === preset.id));
      if (preset.type === 'img') {
        const img = document.createElement('img');
        img.src = preset.src;
        img.alt = preset.label;
        img.referrerPolicy = 'no-referrer';
        btn.append(img);
      } else {
        btn.append(createCoverSvgNode(preset.bg1, preset.bg2, createInitialsMonogram(titleHint)));
      }
      btn.addEventListener('click', () => {
        ui.selectedCoverId = preset.id;
        ui.pendingCustomCover = '';
        document.getElementById('gameCoverUploadNote').textContent = 'Optional · Stored locally in your browser';
        renderCoverPicker();
      });
      return btn;
    })
  );
}

function syncModalProgressUI(value) {
  const clamped = Math.max(0, Math.min(100, Number(value) || 0));
  const input = document.getElementById('gameProgressInput');
  input.value = String(clamped);
  input.style.setProperty('--fill', `${clamped}%`);
  document.getElementById('modalProgressReadout').textContent = `${clamped}%`;
}

function renderGameRatingPicker() {
  renderStarPicker(document.getElementById('gameRatingPicker'), ui.modalGameRating, (nextRating) => {
    ui.modalGameRating = nextRating;
    renderGameRatingPicker();
  });
}

function openGameModal(game) {
  const isEdit = Boolean(game);
  document.getElementById('gameModalTitle').textContent = isEdit ? 'Edit Game' : 'Add Game';
  document.getElementById('gameSubmitBtn').textContent = isEdit ? 'Save Changes' : 'Add Game';
  document.getElementById('gameIdInput').value = isEdit ? game.id : '';
  document.getElementById('gameTitleInput').value = isEdit ? game.title : '';
  document.getElementById('gamePlatformInput').value = isEdit ? game.platform : state.profile.platform;
  document.getElementById('gameStatusInput').value = isEdit ? game.status : 'Playing';
  document.getElementById('gamePriorityInput').value = isEdit ? (game.priority || 'Normal') : 'Normal';
  document.getElementById('gameGenreInput').value = isEdit ? game.genre : '';
  document.getElementById('gameHoursInput').value = isEdit ? String(game.hours) : '0';
  document.getElementById('gameNotesInput').value = isEdit ? game.notes || '' : '';
  document.getElementById('gameTitleError').hidden = true;
  document.getElementById('modalDeleteGameBtn').hidden = !isEdit;
  document.getElementById('gameCoverUploadNote').textContent = isEdit && game.customCoverDataUrl
    ? 'Custom cover active (pick a preset to replace)'
    : 'Optional · Stored locally in your browser';

  ui.selectedCoverId = isEdit ? game.coverId : 'cover-cyan';
  ui.pendingCustomCover = isEdit ? game.customCoverDataUrl || '' : '';
  ui.modalGameRating = isEdit ? (game.rating || 0) : 0;
  syncModalProgressUI(isEdit ? game.progress : 0);
  renderGameRatingPicker();
  renderCoverPicker();

  const delBtn = document.getElementById('modalDeleteGameBtn');
  delBtn.onclick = isEdit
    ? () => {
        closeModal('gameModalBackdrop');
        promptDeleteGame(game);
      }
    : null;

  openModal('gameModalBackdrop');
  setTimeout(() => document.getElementById('gameTitleInput').focus(), 40);
}

function promptDeleteGame(game) {
  document.getElementById('confirmModalTitle').textContent = 'Delete Game';
  document.getElementById('confirmModalCopy').textContent = `Remove "${game.title}" from your tracker? You can undo right after deleting.`;
  document.getElementById('confirmActionBtn').textContent = 'Delete Game';
  ui.confirmCallback = () => {
    const idx = state.games.findIndex((g) => g.id === game.id);
    if (idx === -1) return;
    const [removed] = state.games.splice(idx, 1);
    ui.lastDeletedGame = { game: removed, index: idx };
    saveState();
    renderApp();
    showToast(`Removed ${removed.title}`, 'Undo', () => {
      if (!ui.lastDeletedGame) return;
      state.games.splice(ui.lastDeletedGame.index, 0, ui.lastDeletedGame.game);
      ui.lastDeletedGame = null;
      saveState();
      renderApp();
      showToast('Game restored');
    });
  };
  openModal('confirmModalBackdrop');
}

// Profile Modal
function renderAvatarPicker() {
  const name = document.getElementById('profileNameInput').value.trim() || state.profile.name;
  document.getElementById('profilePreviewAvatar').replaceChildren(
    renderAvatarNode(ui.selectedAvatarId, ui.pendingCustomAvatar, name)
  );
  const grid = document.getElementById('avatarPicker');
  grid.replaceChildren(
    ...PRESET_AVATARS.map((av) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const selected = !ui.pendingCustomAvatar && ui.selectedAvatarId === av.id;
      btn.className = `picker-option picker-option--round${selected ? ' is-selected' : ''}`;
      btn.title = av.label;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(selected));
      if (av.type === 'img') {
        const img = document.createElement('img');
        img.src = av.src;
        img.alt = av.label;
        img.referrerPolicy = 'no-referrer';
        btn.append(img);
      } else {
        btn.append(createAvatarSvgNode(av.bg1, av.bg2, av.accent, createInitialsMonogram(name)));
      }
      btn.addEventListener('click', () => {
        ui.selectedAvatarId = av.id;
        ui.pendingCustomAvatar = '';
        renderAvatarPicker();
      });
      return btn;
    })
  );
}

function openProfileModal() {
  document.getElementById('profileNameInput').value = state.profile.name;
  document.getElementById('profileHandleInput').value = state.profile.handle;
  document.getElementById('profilePlatformInput').value = state.profile.platform;
  document.getElementById('profilePlanDisplay').value = state.profile.isPro ? 'Pro Member' : 'Standard Member';
  document.getElementById('profileBioInput').value = state.profile.bio || '';
  document.getElementById('profileNameError').hidden = true;
  ui.selectedAvatarId = state.profile.avatarId;
  ui.pendingCustomAvatar = state.profile.customAvatarDataUrl || '';
  renderAvatarPicker();
  openModal('profileModalBackdrop');
}

// Pro Membership Modal
function renderProModal() {
  const isAnnual = state.profile.billing === 'annual';
  document.querySelectorAll('[data-billing]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.billing === state.profile.billing);
  });
  const priceEl = document.getElementById('proPriceDisplay');
  priceEl.replaceChildren(
    document.createTextNode(isAnnual ? '$4.50 ' : '$6 '),
    Object.assign(document.createElement('span'), { textContent: isAnnual ? '/ month (billed yearly)' : '/ month' })
  );

  const standardCard = document.getElementById('planStandardCard');
  const proCard = document.getElementById('planProCard');
  const standardBtn = document.getElementById('selectStandardBtn');
  const proBtn = document.getElementById('selectProBtn');

  standardCard.classList.toggle('is-current', !state.profile.isPro);
  proCard.classList.toggle('is-current', state.profile.isPro);

  standardBtn.textContent = !state.profile.isPro ? 'Current Plan' : 'Switch to Standard';
  standardBtn.disabled = !state.profile.isPro;
  proBtn.textContent = state.profile.isPro ? 'Pro Active' : 'Activate Pro';
  proBtn.disabled = state.profile.isPro;
}

function openProModal() {
  renderProModal();
  openModal('proModalBackdrop');
}

// Stream Details Modal
function openStreamModal(stream) {
  ui.activeStreamId = stream.id;
  document.getElementById('streamModalTitle').textContent = stream.title;
  const body = document.getElementById('streamModalBody');

  const thumb = document.createElement('div');
  thumb.className = 'media-thumb';
  if (stream.cover) {
    const img = document.createElement('img');
    img.src = stream.cover;
    img.alt = stream.gameTitle;
    img.referrerPolicy = 'no-referrer';
    thumb.append(img);
  } else {
    thumb.append(createBannerSvg(stream.gradient[0], stream.gradient[1], stream.gameTitle));
  }
  const scrim = document.createElement('div');
  scrim.className = 'media-scrim';
  const scrimText = document.createElement('span');
  scrimText.className = 'media-scrim-text';
  scrimText.textContent = `${stream.duration} · ${formatNumberCompact(stream.viewers)} viewers`;
  scrim.append(scrimText);
  thumb.append(scrim);

  const meta = document.createElement('p');
  meta.className = 'card-meta';
  meta.textContent = `${stream.streamer} on ${stream.platform} · Playing ${stream.gameTitle} (${stream.gamePlatform})`;
  const copy = document.createElement('p');
  copy.className = 'stream-modal-copy';
  copy.textContent = stream.description;

  const alreadyTracked = state.games.some(
    (g) => g.title.toLowerCase() === stream.gameTitle.toLowerCase()
  );
  const trackBtn = document.getElementById('streamTrackGameBtn');
  trackBtn.disabled = alreadyTracked;
  trackBtn.textContent = alreadyTracked ? 'Already in Library' : 'Track Game in Library';

  body.replaceChildren(thumb, meta, copy);
  openModal('streamModalBackdrop');
}

// Play History & Session Log Modal
function renderHistoryModal() {
  const game = state.games.find((g) => g.id === ui.historyGameId);
  if (!game) return;

  document.getElementById('historyModalTitle').textContent = game.title;
  document.getElementById('historyModalSubtitle').textContent = `${game.platform} · ${game.genre || 'Adventure'} · ${game.status}`;

  const summary = document.getElementById('historySummary');
  const ident = document.createElement('div');
  ident.className = 'history-game-ident';
  const coverWrap = document.createElement('div');
  coverWrap.className = 'history-game-cover';
  coverWrap.append(renderCoverNode(game.coverId, game.customCoverDataUrl, game.title));

  const identText = document.createElement('div');
  const hTitle = document.createElement('div');
  hTitle.className = 'history-game-title';
  hTitle.textContent = `${formatHoursLabel(game.hours)} total · ${game.progress}% complete`;
  const hMeta = document.createElement('div');
  hMeta.className = 'history-game-meta';
  const sessions = Array.isArray(game.sessions) ? game.sessions : [];
  hMeta.textContent = `${sessions.length} ${sessions.length === 1 ? 'session' : 'sessions'} logged · ${game.priority || 'Normal'} priority`;
  identText.append(hTitle, hMeta);
  ident.append(coverWrap, identText);

  const ratingBox = document.createElement('div');
  ratingBox.className = 'star-rating-input';
  ratingBox.setAttribute('role', 'radiogroup');
  ratingBox.setAttribute('aria-label', `Rate ${game.title}`);
  renderStarPicker(ratingBox, game.rating || 0, (nextRating) => {
    game.rating = nextRating;
    game.updatedAt = Date.now();
    saveState();
    renderHistoryModal();
    renderApp();
    showToast(nextRating > 0 ? `Rated ${game.title} ${nextRating}/5` : `Cleared rating for ${game.title}`);
  });

  summary.replaceChildren(ident, ratingBox);

  document.getElementById('sessionProgressInput').value = String(game.progress);

  const listEl = document.getElementById('historyList');
  if (sessions.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'history-empty';
    empty.textContent = 'No play sessions logged yet. Use +1h on any card or log a session above.';
    listEl.replaceChildren(empty);
    return;
  }

  const ordered = [...sessions].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  listEl.replaceChildren(
    ...ordered.map((ses) => {
      const row = document.createElement('div');
      row.className = 'history-item';

      const main = document.createElement('div');
      main.className = 'history-item-main';
      const top = document.createElement('div');
      top.className = 'history-item-top';
      top.textContent = `+${formatHoursLabel(ses.hours)} · Progress ${ses.progress}%`;
      main.append(top);

      if (ses.note) {
        const note = document.createElement('p');
        note.className = 'history-item-note';
        note.textContent = ses.note;
        main.append(note);
      }

      const dateEl = document.createElement('span');
      dateEl.className = 'history-item-date';
      dateEl.textContent = formatSessionDate(ses.createdAt);
      main.append(dateEl);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'icon-btn icon-btn--danger';
      delBtn.title = 'Remove session';
      delBtn.setAttribute('aria-label', 'Remove play session');
      delBtn.append(createIconSvg('trash'));
      delBtn.addEventListener('click', () => {
        game.sessions = (game.sessions || []).filter((item) => item.id !== ses.id);
        game.hours = Math.max(0, Math.round((Number(game.hours || 0) - Number(ses.hours || 0)) * 10) / 10);
        game.updatedAt = Date.now();
        saveState();
        renderHistoryModal();
        renderApp();
        showToast('Session removed');
      });

      row.append(main, delBtn);
      return row;
    })
  );
}

function openHistoryModal(gameId) {
  ui.historyGameId = gameId;
  document.getElementById('sessionHoursInput').value = '1';
  document.getElementById('sessionNoteInput').value = '';
  renderHistoryModal();
  openModal('historyModalBackdrop');
}

// Backlog Picker Modal
function pickBacklogCandidate(excludeId = null) {
  const poolAll = state.games.filter((g) => g.status === 'Backlog' || g.status === 'Paused');
  if (poolAll.length === 0) return null;

  const platformPool = ui.platformFilter !== 'All'
    ? poolAll.filter((g) => g.platform === ui.platformFilter)
    : poolAll;
  const basePool = platformPool.length > 0 ? platformPool : poolAll;
  const candidates = basePool.length > 1 && excludeId
    ? basePool.filter((g) => g.id !== excludeId)
    : basePool;

  const weights = { High: 4, Normal: 2, Low: 1 };
  const totalWeight = candidates.reduce((sum, g) => sum + (weights[g.priority] ?? 2), 0);
  let roll = Math.random() * totalWeight;
  for (const g of candidates) {
    roll -= weights[g.priority] ?? 2;
    if (roll <= 0) return g;
  }
  return candidates[0];
}

function renderBacklogPicker() {
  const body = document.getElementById('backlogPickerBody');
  const footer = document.getElementById('backlogPickerFooter');
  const game = state.games.find((g) => g.id === ui.pickedBacklogId);

  if (!game) {
    footer.hidden = true;
    body.replaceChildren(
      buildEmptyState(
        'No backlog or paused games',
        'Add a game with Backlog or Paused status to get smart next-to-play picks.',
        'Add Backlog Game',
        () => {
          closeModal('backlogPickerModalBackdrop');
          openGameModal(null);
          document.getElementById('gameStatusInput').value = 'Backlog';
        }
      )
    );
    return;
  }

  footer.hidden = false;
  const card = document.createElement('div');
  card.className = 'backlog-spotlight';

  const cover = document.createElement('div');
  cover.className = 'backlog-spotlight-cover';
  cover.append(renderCoverNode(game.coverId, game.customCoverDataUrl, game.title));

  const info = document.createElement('div');
  info.className = 'backlog-spotlight-info';

  const title = document.createElement('h3');
  title.className = 'backlog-spotlight-title';
  title.textContent = game.title;

  const meta = document.createElement('p');
  meta.className = 'backlog-spotlight-meta';
  meta.textContent = `${game.platform} · ${game.genre || 'Adventure'} · ${game.status} · ${game.priority || 'Normal'} priority · ${game.progress}%`;

  info.append(title, meta);

  if (game.notes) {
    const notes = document.createElement('p');
    notes.className = 'backlog-spotlight-notes';
    notes.textContent = game.notes;
    info.append(notes);
  }

  card.append(cover, info);
  body.replaceChildren(card);
}

function openBacklogPicker() {
  const pick = pickBacklogCandidate(null);
  ui.pickedBacklogId = pick ? pick.id : null;
  renderBacklogPicker();
  openModal('backlogPickerModalBackdrop');
}

// ---------- Event Wiring ----------

function wireEvents() {
  document.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.tab = btn.dataset.tab;
      closeMobileSidebar();
      renderApp();
    });
  });

  dom.themeToggleBtn.addEventListener('click', () => {
    state.preferences.theme = state.preferences.theme === 'dark' ? 'light' : 'dark';
    applyAppearance();
    saveState();
    renderAppearanceControls();
  });

  dom.mobileMenuBtn.addEventListener('click', openMobileSidebar);
  dom.sidebarBackdrop.addEventListener('click', closeMobileSidebar);
  document.getElementById('mobileProfileBtn').addEventListener('click', openProfileModal);
  document.getElementById('openProfileBtn').addEventListener('click', openProfileModal);
  dom.proBtn.addEventListener('click', openProModal);
  dom.pickNextBtn.addEventListener('click', openBacklogPicker);
  dom.addGameBtn.addEventListener('click', () => openGameModal(null));

  dom.searchInput.addEventListener('input', () => {
    ui.search = dom.searchInput.value;
    renderToolbar();
    if (ui.tab === 'games') renderGamesView(true);
    else if (ui.tab === 'library') renderGamesView(false);
    else if (ui.tab === 'streams') renderStreamsView();
    else renderNewReleasesView();
  });

  dom.clearSearchBtn.addEventListener('click', () => {
    ui.search = '';
    dom.searchInput.value = '';
    dom.searchInput.focus();
    renderApp();
  });

  dom.sortSelect.addEventListener('change', () => {
    ui.sortBy = dom.sortSelect.value;
    renderApp();
  });

  // Modal close buttons & backdrop clicks
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeMobileSidebar();
    }
  });

  // Game form events
  document.getElementById('gameProgressInput').addEventListener('input', (e) => {
    syncModalProgressUI(e.target.value);
    if (Number(e.target.value) === 100) {
      document.getElementById('gameStatusInput').value = 'Completed';
    }
  });

  document.getElementById('gameStatusInput').addEventListener('change', (e) => {
    if (e.target.value === 'Completed') syncModalProgressUI(100);
    else if (e.target.value === 'Backlog') syncModalProgressUI(0);
  });

  document.getElementById('progressMinusBtn').addEventListener('click', () => {
    const val = Number(document.getElementById('gameProgressInput').value) - 5;
    syncModalProgressUI(val);
  });

  document.getElementById('progressPlusBtn').addEventListener('click', () => {
    const val = Number(document.getElementById('gameProgressInput').value) + 5;
    syncModalProgressUI(val);
    if (val >= 100) document.getElementById('gameStatusInput').value = 'Completed';
  });

  document.getElementById('gameTitleInput').addEventListener('input', renderCoverPicker);

  document.getElementById('gameCoverUpload').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      ui.pendingCustomCover = await resizeImageFileToDataUrl(file, 256);
      document.getElementById('gameCoverUploadNote').textContent = `Custom image ready (${file.name})`;
      renderCoverPicker();
    } catch (err) {
      showToast(err.message || 'Could not load cover image');
    }
    e.target.value = '';
  });

  document.getElementById('gameForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('gameIdInput').value;
    const title = document.getElementById('gameTitleInput').value.trim();
    const titleErr = document.getElementById('gameTitleError');
    if (!title) {
      titleErr.hidden = false;
      document.getElementById('gameTitleInput').focus();
      return;
    }
    titleErr.hidden = true;

    const progress = Number(document.getElementById('gameProgressInput').value) || 0;
    let status = document.getElementById('gameStatusInput').value;
    if (progress === 100 && status === 'Playing') status = 'Completed';

    const payload = {
      title,
      platform: document.getElementById('gamePlatformInput').value,
      status,
      priority: document.getElementById('gamePriorityInput').value,
      genre: document.getElementById('gameGenreInput').value.trim() || 'Adventure',
      hours: Math.max(0, Number(document.getElementById('gameHoursInput').value) || 0),
      progress,
      rating: ui.modalGameRating,
      coverId: ui.selectedCoverId,
      customCoverDataUrl: ui.pendingCustomCover,
      notes: document.getElementById('gameNotesInput').value.trim(),
      updatedAt: Date.now()
    };

    if (id) {
      const target = state.games.find((g) => g.id === id);
      if (target) Object.assign(target, payload);
      showToast(`Updated ${title}`);
    } else {
      state.games.unshift({ id: `game-${Date.now()}`, sessions: [], ...payload });
      showToast(`Added ${title}`);
    }

    saveState();
    closeModal('gameModalBackdrop');
    renderApp();
  });

  // Profile form events
  document.getElementById('profileNameInput').addEventListener('input', renderAvatarPicker);

  document.getElementById('profileAvatarUpload').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      ui.pendingCustomAvatar = await resizeImageFileToDataUrl(file, 220);
      renderAvatarPicker();
      showToast('Avatar preview updated — save to apply');
    } catch (err) {
      showToast(err.message || 'Could not load image');
    }
    e.target.value = '';
  });

  document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('profileNameInput').value.trim();
    const errEl = document.getElementById('profileNameError');
    if (!name) {
      errEl.hidden = false;
      document.getElementById('profileNameInput').focus();
      return;
    }
    errEl.hidden = true;
    const rawHandle = document.getElementById('profileHandleInput').value.trim();
    state.profile.name = name;
    state.profile.handle = rawHandle ? (rawHandle.startsWith('@') ? rawHandle : `@${rawHandle}`) : '';
    state.profile.platform = document.getElementById('profilePlatformInput').value;
    state.profile.bio = document.getElementById('profileBioInput').value.trim();
    state.profile.avatarId = ui.selectedAvatarId;
    state.profile.customAvatarDataUrl = ui.pendingCustomAvatar;

    saveState();
    closeModal('profileModalBackdrop');
    renderApp();
    showToast('Profile saved');
  });

  document.getElementById('importDataInput').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.games)) {
        showToast('Invalid backup file. Expected an FM Glass JSON export.');
        return;
      }
      const nextState = normalizeState(parsed);
      closeModal('profileModalBackdrop');
      document.getElementById('confirmModalTitle').textContent = 'Import Backup';
      document.getElementById('confirmModalCopy').textContent = `Replace your current tracker with ${nextState.games.length} games from "${file.name}"?`;
      document.getElementById('confirmActionBtn').textContent = 'Import Data';
      ui.confirmCallback = () => {
        state = nextState;
        ui.search = '';
        dom.searchInput.value = '';
        ui.platformFilter = 'All';
        ui.statusFilter = 'All';
        ui.streamFilter = 'All';
        ui.releaseFilter = 'All';
        applyAppearance();
        saveState();
        renderApp();
        showToast(`Imported ${state.games.length} games from backup`);
      };
      openModal('confirmModalBackdrop');
    } catch {
      showToast('Could not read JSON file. Check that it is valid JSON.');
    }
  });

  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fm-glass-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported backup JSON');
  });

  document.getElementById('resetDataBtn').addEventListener('click', () => {
    closeModal('profileModalBackdrop');
    document.getElementById('confirmModalTitle').textContent = 'Reset Demo Data';
    document.getElementById('confirmModalCopy').textContent = 'Restore the default sample profile, games, and preferences? This replaces your current local data.';
    document.getElementById('confirmActionBtn').textContent = 'Reset Data';
    ui.confirmCallback = () => {
      state = createDefaultState();
      ui.search = '';
      dom.searchInput.value = '';
      ui.platformFilter = 'All';
      ui.statusFilter = 'All';
      ui.streamFilter = 'All';
      ui.releaseFilter = 'All';
      applyAppearance();
      saveState();
      renderApp();
      showToast('Demo data restored');
    };
    openModal('confirmModalBackdrop');
  });

  // Session Log Form & Quick Duration
  document.querySelectorAll('[data-session-hours]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('sessionHoursInput').value = btn.dataset.sessionHours;
    });
  });

  document.getElementById('sessionLogForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const game = state.games.find((g) => g.id === ui.historyGameId);
    if (!game) return;
    const hours = Math.max(0.5, Math.min(99, Number(document.getElementById('sessionHoursInput').value) || 0));
    const progress = Math.max(0, Math.min(100, Math.round(Number(document.getElementById('sessionProgressInput').value) || 0)));
    const note = document.getElementById('sessionNoteInput').value.trim();

    const session = {
      id: `ses-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      hours,
      progress,
      note,
      createdAt: Date.now()
    };

    game.sessions = [session, ...(Array.isArray(game.sessions) ? game.sessions : [])];
    game.hours = Math.round((Number(game.hours || 0) + hours) * 10) / 10;
    game.progress = progress;
    if (progress === 100) game.status = 'Completed';
    else if (game.status === 'Backlog') game.status = 'Playing';
    game.updatedAt = Date.now();

    document.getElementById('sessionNoteInput').value = '';
    saveState();
    renderHistoryModal();
    renderApp();
    showToast(`Logged +${formatHoursLabel(hours)} for ${game.title}`);
  });

  // Backlog Picker Modal
  document.getElementById('rerollBacklogBtn').addEventListener('click', () => {
    const nextPick = pickBacklogCandidate(ui.pickedBacklogId);
    ui.pickedBacklogId = nextPick ? nextPick.id : null;
    renderBacklogPicker();
  });

  document.getElementById('startPickedGameBtn').addEventListener('click', () => {
    const game = state.games.find((g) => g.id === ui.pickedBacklogId);
    if (!game) return;
    game.status = 'Playing';
    game.updatedAt = Date.now();
    ui.tab = 'games';
    saveState();
    closeModal('backlogPickerModalBackdrop');
    renderApp();
    showToast(`Now playing ${game.title}`);
  });

  // Confirm modal
  document.getElementById('confirmActionBtn').addEventListener('click', () => {
    const fn = ui.confirmCallback;
    ui.confirmCallback = null;
    closeModal('confirmModalBackdrop');
    if (fn) fn();
  });

  // Pro membership modal
  document.querySelectorAll('[data-billing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.profile.billing = btn.dataset.billing;
      saveState();
      renderProModal();
    });
  });

  document.getElementById('selectStandardBtn').addEventListener('click', () => {
    state.profile.isPro = false;
    saveState();
    renderProModal();
    renderSidebar();
    showToast('Switched to Standard plan');
  });

  document.getElementById('selectProBtn').addEventListener('click', () => {
    state.profile.isPro = true;
    saveState();
    renderProModal();
    renderSidebar();
    showToast('Pro Member activated');
  });

  // Stream modal track game
  document.getElementById('streamTrackGameBtn').addEventListener('click', () => {
    const st = STREAMS_DATA.find((s) => s.id === ui.activeStreamId);
    if (!st) return;
    const exists = state.games.some((g) => g.title.toLowerCase() === st.gameTitle.toLowerCase());
    if (exists) return;
    state.games.unshift({
      id: `game-${Date.now()}`,
      title: st.gameTitle,
      platform: st.gamePlatform,
      genre: st.genre,
      status: 'Backlog',
      priority: 'Normal',
      progress: 0,
      hours: 0,
      rating: 0,
      coverId: 'cover-cyan',
      customCoverDataUrl: '',
      notes: `Discovered via ${st.streamer} on ${st.platform}.`,
      sessions: [],
      updatedAt: Date.now()
    });
    saveState();
    closeModal('streamModalBackdrop');
    renderApp();
    showToast(`Added ${st.gameTitle} to Library`);
  });
}

applyAppearance();
wireEvents();
renderApp();
