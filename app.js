const STORAGE_KEY = 'fm_glass_tracker_v1';
const CHECKPOINT_STORAGE_KEY = 'fm_glass_checkpoint_v1';
const SYNC_CHANNEL_NAME = 'fm_glass_sync_v1';
const TAB_ID = `tab-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

const PLATFORMS = ['All', 'PS5', 'PC', 'Xbox', 'Switch'];
const STATUSES = ['All', 'Playing', 'Completed', 'Paused', 'Backlog'];
const PRIORITIES = ['High', 'Normal', 'Low'];
const RELEASE_FILTERS = ['All', 'Upcoming', 'Just Released', 'Wishlisted'];
const STREAM_FILTERS = ['All', 'Live', 'Following', 'Recorded'];
const JOURNAL_MOODS = [
  { id: 'hyped', label: 'Hyped' },
  { id: 'relaxed', label: 'Relaxed' },
  { id: 'challenged', label: 'Challenged' },
  { id: 'focused', label: 'Focused' },
  { id: 'nostalgic', label: 'Nostalgic' },
  { id: 'completed', label: 'Completed' }
];
const TIMER_ALERT_CYCLE = [45, 60, 30, 0];
const SHELF_COLORS = ['teal', 'cobalt', 'amber', 'rose', 'violet'];
const SUGGESTED_TAGS = ['Co-op', 'Story', 'Soulslike', 'Open World', 'Roguelike', 'Short', 'Indie', 'Platinum'];
const DEFAULT_SHELVES = [
  { id: 'sh-weekend', name: 'Weekend Co-op', color: 'teal' },
  { id: 'sh-platinum', name: 'Platinum Hunt', color: 'amber' }
];
const CSV_FIELD_OPTIONS = [
  { id: 'ignore', label: '— Ignore —' },
  { id: 'title', label: 'Title' },
  { id: 'platform', label: 'Platform' },
  { id: 'status', label: 'Status' },
  { id: 'priority', label: 'Priority' },
  { id: 'genre', label: 'Genre' },
  { id: 'progress', label: 'Progress (%)' },
  { id: 'hours', label: 'Hours' },
  { id: 'rating', label: 'Rating (0-5)' },
  { id: 'tags', label: 'Tags' },
  { id: 'notes', label: 'Notes' }
];

const ACCENT_PRESETS = [
  { id: 'cyan', label: 'Cyan Lagoon', swatch: '#14b8a6' },
  { id: 'cobalt', label: 'Ocean Cobalt', swatch: '#3b82f6' },
  { id: 'emerald', label: 'Emerald Mint', swatch: '#10b981' },
  { id: 'amber', label: 'Sunset Amber', swatch: '#f59e0b' },
  { id: 'rose', label: 'Rose Quartz', swatch: '#ec4899' }
];

const DEFAULT_SHORTCUTS = {
  search: '/',
  quickAdd: 'q',
  newGame: 'n',
  pickNext: 'p',
  toggleTheme: 't',
  tabStreams: '1',
  tabGames: '2',
  tabStats: '3',
  tabNew: '4',
  tabLibrary: '5',
  showShortcuts: '?'
};

const SHORTCUT_META = [
  { id: 'search', label: 'Focus search bar' },
  { id: 'quickAdd', label: 'Toggle quick-add bar' },
  { id: 'newGame', label: 'Open Add Game modal' },
  { id: 'pickNext', label: 'Pick next backlog game' },
  { id: 'toggleTheme', label: 'Toggle Dark / Light Glass' },
  { id: 'tabStreams', label: 'Open Streams tab' },
  { id: 'tabGames', label: 'Open Active Games tab' },
  { id: 'tabStats', label: 'Open Stats tab' },
  { id: 'tabNew', label: 'Open New & Upcoming tab' },
  { id: 'tabLibrary', label: 'Open Library tab' },
  { id: 'showShortcuts', label: 'Open Keyboard Shortcuts' }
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
    releaseDate: '2027-02-18',
    releaseWindow: 'Feb 18, 2027',
    stage: 'Upcoming',
    coverId: 'cover-indigo',
    description: 'Set across northern Japan in 1603 with expansive open vistas and grounded blade combat.'
  },
  {
    id: 'rel-2',
    title: 'Hollow Knight: Silksong',
    platform: 'Switch',
    genre: 'Metroidvania',
    releaseDate: '2026-12-10',
    releaseWindow: 'Released Dec 2026',
    stage: 'Just Released',
    coverId: 'cover-cyan',
    description: 'Fast acrobatic platforming and intricate boss encounters in a brand-new haunted kingdom.'
  },
  {
    id: 'rel-3',
    title: 'Fable',
    platform: 'Xbox',
    genre: 'Action RPG',
    releaseDate: '2027-04-22',
    releaseWindow: 'Apr 22, 2027',
    stage: 'Upcoming',
    coverId: 'cover-emerald',
    description: 'A witty fantasy reboot in Albion focused on player choice, humor, and dynamic storytelling.'
  },
  {
    id: 'rel-4',
    title: 'Slay the Spire 2',
    platform: 'PC',
    genre: 'Deckbuilder',
    releaseDate: '2026-11-12',
    releaseWindow: 'Released Nov 2026',
    stage: 'Just Released',
    coverId: 'cover-amber',
    description: 'New playable classes, alternate spire biomes, and expanded relic combinations.'
  }
];

const FRIENDS_DATA = [
  { id: 'fr-mira', name: 'Mira Vance', handle: '@mvance', platform: 'PS5', status: 'Playing Valhalla', bg1: '#0b6e7a', bg2: '#35c9c3' },
  { id: 'fr-devon', name: 'Devon Cole', handle: '@dcole', platform: 'PS5', status: 'In Miles Morales', bg1: '#1f3c61', bg2: '#4d8bc9' },
  { id: 'fr-nora', name: 'Nora Lin', handle: '@noralin', platform: 'Switch', status: 'Online · Co-op', bg1: '#146b5c', bg2: '#65dfc9' },
  { id: 'fr-tarek', name: 'Tarek Haddad', handle: '@thaddad', platform: 'PC', status: 'In Hades', bg1: '#5b3f8c', bg2: '#8a72cc' },
  { id: 'fr-sora', name: 'Sora Takahashi', handle: '@stakahashi', platform: 'Xbox', status: 'Playing Fable Beta', bg1: '#8c5a18', bg2: '#e2b05a' }
];

const FRIEND_ACTIVITY_DATA = [
  {
    id: 'act-1',
    friendId: 'fr-mira',
    type: 'achievement',
    badgeId: 'done-5',
    badgeTitle: 'Trophy Hunter',
    badgeTier: 'gold',
    badgeIcon: 'trophy',
    summary: 'Unlocked Trophy Hunter after completing 5 games',
    detail: 'Finished the main story and epilogue in Elden Ring.',
    gameTitle: 'Elden Ring',
    platform: 'PS5',
    genre: 'Action RPG',
    offsetMins: 24,
    baseLikes: 7
  },
  {
    id: 'act-2',
    friendId: 'fr-devon',
    type: 'session',
    hours: 2.5,
    progress: 82,
    gameTitle: 'Spider-Man: Miles Morales',
    platform: 'PS5',
    genre: 'Action',
    summary: 'Logged 2.5h in Spider-Man: Miles Morales',
    detail: 'No-hit run across the Roxxon lab encounters.',
    offsetMins: 68,
    baseLikes: 4
  },
  {
    id: 'act-3',
    friendId: 'fr-nora',
    type: 'session',
    hours: 1.5,
    progress: 54,
    gameTitle: 'Hollow Knight: Silksong',
    platform: 'Switch',
    genre: 'Metroidvania',
    summary: 'Logged 1.5h in Hollow Knight: Silksong',
    detail: 'Finally cleared the belltower boss on attempt 11.',
    offsetMins: 165,
    baseLikes: 9
  },
  {
    id: 'act-4',
    friendId: 'fr-mira',
    type: 'session',
    hours: 3,
    progress: 74,
    gameTitle: "Assassin's Creed Valhalla",
    platform: 'PS5',
    genre: 'Action RPG',
    summary: "Logged 3h in Assassin's Creed Valhalla",
    detail: 'Wrapped up the Cent alliance arc and two world events.',
    offsetMins: 320,
    baseLikes: 5
  },
  {
    id: 'act-5',
    friendId: 'fr-nora',
    type: 'achievement',
    badgeId: 'hours-50',
    badgeTitle: 'Dedicated Gamer',
    badgeTier: 'silver',
    badgeIcon: 'flame',
    summary: 'Unlocked Dedicated Gamer (50 total hours)',
    detail: 'Hit the milestone during weekend co-op night.',
    gameTitle: 'Sackboy: A Big Adventure',
    platform: 'Switch',
    genre: 'Platformer',
    offsetMins: 740,
    baseLikes: 6
  },
  {
    id: 'act-6',
    friendId: 'fr-tarek',
    type: 'achievement',
    badgeId: 'hours-100',
    badgeTitle: 'Centurion',
    badgeTier: 'silver',
    badgeIcon: 'shield',
    summary: 'Unlocked Centurion (100 total hours)',
    detail: 'Over a hundred runs deep chasing 32-Heat clears.',
    gameTitle: 'Hades',
    platform: 'PC',
    genre: 'Roguelike',
    offsetMins: 960,
    baseLikes: 11
  },
  {
    id: 'act-7',
    friendId: 'fr-devon',
    type: 'achievement',
    badgeId: 'done-1',
    badgeTitle: 'Credits Rolled',
    badgeTier: 'bronze',
    badgeIcon: 'check',
    summary: 'Unlocked Credits Rolled for finishing Alan Wake 2',
    detail: 'Loved the final chapter twist.',
    gameTitle: 'Alan Wake 2',
    platform: 'PS5',
    genre: 'Survival Horror',
    offsetMins: 1480,
    baseLikes: 8
  },
  {
    id: 'act-8',
    friendId: 'fr-sora',
    type: 'session',
    hours: 2,
    progress: 38,
    gameTitle: 'Slay the Spire 2',
    platform: 'PC',
    genre: 'Deckbuilder',
    summary: 'Logged 2h in Slay the Spire 2',
    detail: 'First Ascension clear with the Necrobinder deck.',
    offsetMins: 1920,
    baseLikes: 3
  }
];

const ACHIEVEMENTS_CATALOG = [
  { id: 'hours-10', title: 'First Spark', description: 'Log 10 total hours', category: 'hours', tier: 'bronze', icon: 'spark', targetHours: 10, targetCompleted: 0 },
  { id: 'hours-25', title: 'Steady Player', description: 'Log 25 total hours', category: 'hours', tier: 'bronze', icon: 'clock', targetHours: 25, targetCompleted: 0 },
  { id: 'hours-50', title: 'Dedicated Gamer', description: 'Log 50 total hours', category: 'hours', tier: 'silver', icon: 'flame', targetHours: 50, targetCompleted: 0 },
  { id: 'hours-100', title: 'Centurion', description: 'Log 100 total hours', category: 'hours', tier: 'silver', icon: 'shield', targetHours: 100, targetCompleted: 0 },
  { id: 'hours-250', title: 'Marathoner', description: 'Log 250 total hours', category: 'hours', tier: 'gold', icon: 'bolt', targetHours: 250, targetCompleted: 0 },
  { id: 'hours-500', title: 'Legend of Time', description: 'Log 500 total hours', category: 'hours', tier: 'platinum', icon: 'crown', targetHours: 500, targetCompleted: 0 },
  { id: 'done-1', title: 'Credits Rolled', description: 'Complete 1 game', category: 'completed', tier: 'bronze', icon: 'check', targetHours: 0, targetCompleted: 1 },
  { id: 'done-3', title: 'Finisher', description: 'Complete 3 games', category: 'completed', tier: 'silver', icon: 'flag', targetHours: 0, targetCompleted: 3 },
  { id: 'done-5', title: 'Trophy Hunter', description: 'Complete 5 games', category: 'completed', tier: 'gold', icon: 'trophy', targetHours: 0, targetCompleted: 5 },
  { id: 'done-10', title: 'Completionist', description: 'Complete 10 games', category: 'completed', tier: 'gold', icon: 'medal', targetHours: 0, targetCompleted: 10 },
  { id: 'done-20', title: 'Hall of Fame', description: 'Complete 20 games', category: 'completed', tier: 'platinum', icon: 'star', targetHours: 0, targetCompleted: 20 },
  { id: 'master-100-5', title: 'Grandmaster', description: '100+ hours & 5 completed', category: 'combo', tier: 'platinum', icon: 'gem', targetHours: 100, targetCompleted: 5 }
];

const TIER_RANK = { bronze: 1, silver: 2, gold: 3, platinum: 4 };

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
      accent: 'cyan',
      viewMode: 'list',
      goals: {
        monthlyHours: 25,
        monthlyCompleted: 2,
        dailyMinutes: 60
      },
      shelves: DEFAULT_SHELVES.map((s) => ({ ...s })),
      playQueue: ['game-spiderman', 'game-sackboy', 'game-alanwake'],
      shortcuts: { ...DEFAULT_SHORTCUTS },
      sidebarCollapsed: false,
      timerAlertMins: 45,
      soundChimes: true,
      autoPromoteWishlisted: true,
      autoBackup: {
        enabled: false,
        mode: 'changes-10'
      },
      steamApiKey: '',
      lastBackupAt: 0,
      backupReminderDismissedAt: 0,
      changesSinceBackup: 0
    },
    activeTimer: null,
    achievements: {
      unlocked: {}
    },
    customReleases: [],
    promotedReleaseIds: ['rel-2'],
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
        tags: ['Open World', 'Vikings'],
        shelfIds: ['sh-platinum'],
        checklist: [
          { id: 'chk-val-1', text: 'Complete Norway prologue', done: true },
          { id: 'chk-val-2', text: 'Finish Sciropescire arc', done: true },
          { id: 'chk-val-3', text: 'Defeat all Zealots in England', done: false }
        ],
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
        journal: [
          {
            id: 'jrn-val-1',
            title: 'Siege of Sciropescire',
            mood: 'hyped',
            rating: 4,
            note: 'Best castle assault in the story so far — dual axes feel unstoppable after the rune upgrades.',
            screenshotDataUrl: '',
            createdAt: now - 1000 * 60 * 60 * 22
          }
        ],
        completedAt: 0,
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
        tags: ['Story', 'Fast-Paced'],
        shelfIds: ['sh-platinum'],
        checklist: [
          { id: 'chk-spm-1', text: 'Clear all Underground hideouts', done: true },
          { id: 'chk-spm-2', text: 'Clear Roxxon labs', done: false }
        ],
        sessions: [
          {
            id: 'ses-spm-1',
            hours: 1.5,
            progress: 85,
            note: 'Cleared two Roxxon underground bases.',
            createdAt: now - 1000 * 60 * 120
          }
        ],
        completedAt: 0,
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
        tags: ['Co-op', 'Family'],
        shelfIds: ['sh-weekend'],
        checklist: [
          { id: 'chk-sb-1', text: 'Collect all Dreamer Orbs in World 2', done: true },
          { id: 'chk-sb-2', text: 'Ace the Crablantis boss stage', done: false }
        ],
        sessions: [
          {
            id: 'ses-sb-1',
            hours: 2,
            progress: 42,
            note: 'Co-op levels in The Kingdom of Crablantis.',
            createdAt: now - 1000 * 60 * 60 * 50
          }
        ],
        completedAt: 0,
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
        tags: ['Roguelike', 'Indie'],
        shelfIds: ['sh-platinum'],
        checklist: [
          { id: 'chk-had-1', text: 'Escape the Underworld 10 times', done: true },
          { id: 'chk-had-2', text: 'Clear 16 Heat run', done: true }
        ],
        sessions: [
          {
            id: 'ses-had-1',
            hours: 1,
            progress: 100,
            note: 'Final 16 Heat clear against Hades.',
            createdAt: now - 1000 * 60 * 60 * 74
          }
        ],
        completedAt: now - 1000 * 60 * 60 * 74,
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
        tags: ['Open World', 'Story'],
        shelfIds: [],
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
        tags: ['Story', 'Atmospheric'],
        shelfIds: ['sh-weekend'],
        sessions: [],
        updatedAt: now - 1000 * 60 * 60 * 60
      }
    ],
    followedStreamIds: ['st-1'],
    followedFriendIds: ['fr-mira', 'fr-devon', 'fr-nora'],
    likedActivityIds: [],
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

function normalizeChecklistItem(raw) {
  const text = typeof raw?.text === 'string' && raw.text.trim() ? raw.text.trim().slice(0, 100) : '';
  if (!text) return null;
  return {
    id: typeof raw?.id === 'string' && raw.id ? raw.id : `chk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    text,
    done: Boolean(raw?.done)
  };
}

function normalizeShortcuts(raw) {
  const out = { ...DEFAULT_SHORTCUTS };
  if (!raw || typeof raw !== 'object') return out;
  Object.keys(DEFAULT_SHORTCUTS).forEach((key) => {
    const val = raw[key];
    if (typeof val === 'string' && val.trim().length > 0 && val.trim().length <= 12) {
      out[key] = val.trim().toLowerCase();
    }
  });
  return out;
}

function normalizeTagsList(rawTags) {
  const source = Array.isArray(rawTags)
    ? rawTags
    : typeof rawTags === 'string'
      ? rawTags.split(',')
      : [];
  const seen = new Set();
  const out = [];
  source.forEach((t) => {
    const clean = typeof t === 'string' ? t.trim().slice(0, 24) : '';
    if (!clean) return;
    const key = clean.toLowerCase();
    if (!seen.has(key) && out.length < 6) {
      seen.add(key);
      out.push(clean);
    }
  });
  return out;
}

function normalizeShelf(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const name = typeof raw.name === 'string' ? raw.name.trim().slice(0, 28) : '';
  if (!name) return null;
  const color = SHELF_COLORS.includes(raw.color) ? raw.color : 'teal';
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : `sh-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    color
  };
}

function isSafeSteamImageUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host.endsWith('.steamstatic.com') ||
      host.endsWith('.steampowered.com') ||
      host === 'avatars.steamstatic.com'
    );
  } catch {
    return false;
  }
}

function normalizeStoreMeta(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const appIdNum = Number(raw.appId);
  const appId = Number.isInteger(appIdNum) && appIdNum > 0 ? appIdNum : 0;
  const developer = typeof raw.developer === 'string' ? raw.developer.trim().slice(0, 60) : '';
  const yearNum = Number(raw.releaseYear);
  const releaseYear = Number.isInteger(yearNum) && yearNum >= 1970 && yearNum <= 2035 ? yearNum : 0;
  const mcNum = Number(raw.metacritic);
  const metacritic = Number.isFinite(mcNum) && mcNum > 0 && mcNum <= 100 ? Math.round(mcNum) : 0;
  const shortDesc = typeof raw.shortDesc === 'string' ? raw.shortDesc.trim().slice(0, 220) : '';
  const coverUrl = isSafeSteamImageUrl(raw.coverUrl) ? raw.coverUrl.trim() : '';
  if (!appId && !developer && !releaseYear && !metacritic && !shortDesc && !coverUrl) return null;
  return { appId, developer, releaseYear, metacritic, shortDesc, coverUrl };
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
  const storeMeta = normalizeStoreMeta(raw?.storeMeta);
  const coverUrl = isSafeSteamImageUrl(raw?.coverUrl)
    ? raw.coverUrl.trim()
    : (storeMeta?.coverUrl || '');
  const sessions = Array.isArray(raw?.sessions) ? raw.sessions.map(normalizeSession) : [];
  const checklist = Array.isArray(raw?.checklist)
    ? raw.checklist.map(normalizeChecklistItem).filter(Boolean)
    : [];
  const journal = Array.isArray(raw?.journal)
    ? raw.journal.map(normalizeJournalEntry).filter(Boolean)
    : [];
  const tags = normalizeTagsList(raw?.tags);
  const shelfIds = Array.isArray(raw?.shelfIds)
    ? [...new Set(raw.shelfIds.filter((id) => typeof id === 'string' && id))]
    : [];
  const completedAt = Number(raw?.completedAt) || (status === 'Completed' ? Number(raw?.updatedAt) || Date.now() : 0);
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
    coverUrl,
    storeMeta,
    notes: typeof raw?.notes === 'string' ? raw.notes.slice(0, 240) : '',
    tags,
    shelfIds,
    checklist,
    journal,
    sessions,
    completedAt,
    updatedAt: Number(raw?.updatedAt) || Date.now()
  };
}

function normalizeJournalEntry(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const note = typeof raw.note === 'string' ? raw.note.trim().slice(0, 600) : '';
  const screenshotDataUrl =
    typeof raw.screenshotDataUrl === 'string' && raw.screenshotDataUrl.startsWith('data:image/')
      ? raw.screenshotDataUrl
      : '';
  if (!note && !screenshotDataUrl) return null;
  const mood = JOURNAL_MOODS.some((m) => m.id === raw.mood) ? raw.mood : 'focused';
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : `jrn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: typeof raw.title === 'string' ? raw.title.trim().slice(0, 80) : '',
    mood,
    rating: Math.max(0, Math.min(5, Math.round(Number(raw.rating) || 0))),
    note,
    screenshotDataUrl,
    createdAt: Number(raw.createdAt) || Date.now()
  };
}

function normalizeAchievements(raw) {
  const unlocked = {};
  const validIds = new Set(ACHIEVEMENTS_CATALOG.map((b) => b.id));
  if (raw && typeof raw === 'object' && raw.unlocked && typeof raw.unlocked === 'object') {
    Object.entries(raw.unlocked).forEach(([id, ts]) => {
      if (validIds.has(id) && Number(ts) > 0) {
        unlocked[id] = Number(ts);
      }
    });
  }
  return { unlocked };
}

function getAchievementMetrics() {
  const totalHours = Math.round(
    state.games.reduce((sum, g) => sum + Number(g.hours || 0), 0) * 10
  ) / 10;
  const completedCount = state.games.filter((g) => g.status === 'Completed').length;
  return { totalHours, completedCount };
}

function meetsAchievement(badge, metrics) {
  const hoursOk = badge.targetHours <= 0 || metrics.totalHours >= badge.targetHours;
  const completedOk = badge.targetCompleted <= 0 || metrics.completedCount >= badge.targetCompleted;
  return hoursOk && completedOk;
}

function evaluateAchievements(options = {}) {
  const notify = Boolean(options.notify);
  if (!state.achievements || typeof state.achievements !== 'object') {
    state.achievements = { unlocked: {} };
  }
  if (!state.achievements.unlocked || typeof state.achievements.unlocked !== 'object') {
    state.achievements.unlocked = {};
  }
  const metrics = getAchievementMetrics();
  const newlyUnlocked = [];
  const now = Date.now();
  ACHIEVEMENTS_CATALOG.forEach((badge) => {
    if (!state.achievements.unlocked[badge.id] && meetsAchievement(badge, metrics)) {
      state.achievements.unlocked[badge.id] = now;
      newlyUnlocked.push(badge);
    }
  });
  if (notify && newlyUnlocked.length > 0) {
    newlyUnlocked.forEach((badge) => queueAchievementPopup(badge));
  }
  return newlyUnlocked;
}

function normalizeActiveTimer(raw, games) {
  if (!raw || typeof raw !== 'object' || typeof raw.gameId !== 'string') return null;
  if (Array.isArray(games) && !games.some((g) => g.id === raw.gameId)) return null;
  const elapsedMs = Math.max(0, Number(raw.elapsedMs) || 0);
  const isRunning = Boolean(raw.isRunning);
  const startedAt = isRunning ? (Number(raw.startedAt) || Date.now()) : 0;
  return {
    gameId: raw.gameId,
    elapsedMs,
    startedAt,
    isRunning,
    lastAlertMilestoneMins: Math.max(0, Number(raw.lastAlertMilestoneMins) || 0)
  };
}

function normalizeIsoDate(raw) {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return '';
  const [y, m, d] = trimmed.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return '';
  return trimmed;
}

function formatReleaseWindowFromIso(isoDate) {
  if (!isoDate) return 'TBA';
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(dt);
  } catch {
    return isoDate;
  }
}

function normalizeRelease(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const title = typeof raw.title === 'string' ? raw.title.trim().slice(0, 80) : '';
  if (!title) return null;
  const releaseDate = normalizeIsoDate(raw.releaseDate);
  const today = getDayKey(Date.now());
  const stage = releaseDate
    ? (releaseDate <= today ? 'Just Released' : 'Upcoming')
    : (raw.stage === 'Just Released' ? 'Just Released' : 'Upcoming');
  const releaseWindow = releaseDate
    ? formatReleaseWindowFromIso(releaseDate)
    : (typeof raw.releaseWindow === 'string' && raw.releaseWindow.trim() ? raw.releaseWindow.trim().slice(0, 40) : 'TBA');
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : `crel-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    platform: ['PS5', 'PC', 'Xbox', 'Switch'].includes(raw.platform) ? raw.platform : 'PS5',
    genre: typeof raw.genre === 'string' && raw.genre.trim() ? raw.genre.trim().slice(0, 40) : 'Adventure',
    releaseDate,
    releaseWindow,
    stage,
    coverId: PRESET_COVERS.some((c) => c.id === raw.coverId) ? raw.coverId : 'cover-cyan',
    description: typeof raw.description === 'string' ? raw.description.trim().slice(0, 180) : '',
    isCustom: true
  };
}

function normalizeState(raw) {
  const defaults = createDefaultState();
  const rawTheme = raw?.preferences?.theme;
  const rawAccent = raw?.preferences?.accent;
  const rawViewMode = raw?.preferences?.viewMode;
  const rawGoals = raw?.preferences?.goals;
  const games = Array.isArray(raw?.games) ? raw.games.map(normalizeGame) : defaults.games;
  const shelves = Array.isArray(raw?.preferences?.shelves)
    ? raw.preferences.shelves.map(normalizeShelf).filter(Boolean)
    : defaults.shelves;
  const validShelfIds = new Set(shelves.map((s) => s.id));
  games.forEach((g) => {
    g.shelfIds = (g.shelfIds || []).filter((id) => validShelfIds.has(id));
  });
  const gameIdSet = new Set(games.map((g) => g.id));
  const rawQueue = Array.isArray(raw?.preferences?.playQueue)
    ? raw.preferences.playQueue
    : defaults.playQueue;
  const playQueue = [...new Set(rawQueue.filter((id) => typeof id === 'string' && gameIdSet.has(id)))];
  const customReleases = Array.isArray(raw?.customReleases)
    ? raw.customReleases.map(normalizeRelease).filter(Boolean)
    : [];

  return {
    profile: { ...defaults.profile, ...(raw?.profile && typeof raw.profile === 'object' ? raw.profile : {}) },
    preferences: {
      theme: rawTheme === 'dark' ? 'dark' : 'light',
      accent: ACCENT_PRESETS.some((a) => a.id === rawAccent) ? rawAccent : 'cyan',
      viewMode: rawViewMode === 'grid' ? 'grid' : 'list',
      goals: {
        monthlyHours: Math.max(1, Math.min(500, Math.round(Number(rawGoals?.monthlyHours) || 25))),
        monthlyCompleted: Math.max(1, Math.min(100, Math.round(Number(rawGoals?.monthlyCompleted) || 2))),
        dailyMinutes: Math.max(15, Math.min(720, Math.round(Number(rawGoals?.dailyMinutes) || 60)))
      },
      shelves,
      playQueue,
      shortcuts: normalizeShortcuts(raw?.preferences?.shortcuts),
      sidebarCollapsed: Boolean(raw?.preferences?.sidebarCollapsed),
      timerAlertMins: TIMER_ALERT_CYCLE.includes(Number(raw?.preferences?.timerAlertMins))
        ? Number(raw.preferences.timerAlertMins)
        : 45,
      soundChimes: raw?.preferences?.soundChimes !== false,
      autoPromoteWishlisted: raw?.preferences?.autoPromoteWishlisted !== false,
      autoBackup: {
        enabled: Boolean(raw?.preferences?.autoBackup?.enabled),
        mode: ['changes-10', 'changes-20', 'daily'].includes(raw?.preferences?.autoBackup?.mode)
          ? raw.preferences.autoBackup.mode
          : 'changes-10'
      },
      steamApiKey: typeof raw?.preferences?.steamApiKey === 'string' ? raw.preferences.steamApiKey.slice(0, 64) : '',
      lastBackupAt: Number(raw?.preferences?.lastBackupAt) || 0,
      backupReminderDismissedAt: Number(raw?.preferences?.backupReminderDismissedAt) || 0,
      changesSinceBackup: Math.max(0, Number(raw?.preferences?.changesSinceBackup) || 0)
    },
    activeTimer: normalizeActiveTimer(raw?.activeTimer, games),
    achievements: normalizeAchievements(raw?.achievements),
    games,
    customReleases,
    promotedReleaseIds: Array.isArray(raw?.promotedReleaseIds)
      ? [...new Set(raw.promotedReleaseIds.filter((id) => typeof id === 'string'))]
      : defaults.promotedReleaseIds,
    followedStreamIds: Array.isArray(raw?.followedStreamIds)
      ? raw.followedStreamIds.filter((id) => typeof id === 'string')
      : defaults.followedStreamIds,
    followedFriendIds: Array.isArray(raw?.followedFriendIds)
      ? raw.followedFriendIds.filter((id) => typeof id === 'string')
      : defaults.followedFriendIds,
    likedActivityIds: Array.isArray(raw?.likedActivityIds)
      ? raw.likedActivityIds.filter((id) => typeof id === 'string')
      : defaults.likedActivityIds,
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
// Silently backfill already-earned badges on first load or migration so users aren't spammed
evaluateAchievements({ notify: false });
const sessionStartSnapshot = JSON.parse(JSON.stringify(state));

const syncRuntime = {
  channel: null,
  peers: new Map(),
  lastSyncAt: Date.now(),
  lastSyncedRaw: localStorage.getItem(STORAGE_KEY) || JSON.stringify(state),
  isSyncing: false,
  pulseTimer: null,
  activityLog: [{ id: 'sync-init', label: 'Session started (local storage ready)', at: Date.now() }]
};

let ui = {
  tab: 'games',
  statsSubView: 'overview',
  librarySubView: 'collection',
  heatmapRange: '26w',
  heatmapPlatform: 'All',
  heatmapSelectedKey: '',
  replayYear: 'all',
  replayTheme: 'signature',
  search: '',
  platformFilter: 'All',
  statusFilter: 'All',
  shelfFilter: 'All',
  releaseFilter: 'All',
  streamFilter: 'All',
  socialFilter: 'All',
  managingFriends: false,
  achievementFilter: 'All',
  platformChartMetric: 'hours',
  sortBy: 'recent',
  queueExpandedInGames: false,
  draggingQueueId: null,
  selectedCoverId: 'assassins',
  pendingCustomCover: '',
  pendingStoreCoverUrl: '',
  pendingStoreMeta: null,
  selectedAvatarId: 'user-default',
  pendingCustomAvatar: '',
  modalGameRating: 0,
  modalShelfIds: [],
  historyGameId: null,
  historyTab: 'sessions',
  journalMood: 'focused',
  journalRating: 0,
  journalMoodFilter: 'All',
  pendingJournalShot: '',
  quickAddOpen: false,
  editingGoals: false,
  recordingShortcutId: null,
  pickedBacklogId: null,
  activeStreamId: null,
  confirmCallback: null,
  lastDeletedGame: null,
  cmdQuery: '',
  cmdSelectedIndex: 0,
  csvWizard: null,
  steamWizard: null,
  diffWizard: null,
  selectMode: false,
  selectedGameIds: [],
  focusNoteDraft: '',
  toastTimer: null,
  achievementQueue: [],
  achievementToastTimer: null,
  achievementToastActive: false
};

const UNDO_STACK_LIMIT = 20;
const undoStack = [];

function cloneJsonSafe(val) {
  return JSON.parse(JSON.stringify(val));
}

function pushUndoSnapshot(label) {
  undoStack.push({
    label: label || 'Last change',
    games: cloneJsonSafe(state.games),
    shelves: cloneJsonSafe(state.preferences?.shelves || []),
    playQueue: cloneJsonSafe(state.preferences?.playQueue || []),
    activeTimer: cloneJsonSafe(state.activeTimer || null)
  });
  if (undoStack.length > UNDO_STACK_LIMIT) undoStack.shift();
}

function performUndo() {
  const snap = undoStack.pop();
  if (!snap) {
    showToast('Nothing to undo');
    return false;
  }
  state.games = snap.games.map(normalizeGame);
  state.preferences.shelves = snap.shelves.map(normalizeShelf).filter(Boolean);
  const validIds = new Set(state.games.map((g) => g.id));
  state.preferences.playQueue = (snap.playQueue || []).filter((id) => validIds.has(id));
  state.activeTimer = normalizeActiveTimer(snap.activeTimer, state.games);
  syncTimerInterval();
  saveState({ silentAchievements: true });
  const histGame = ui.historyGameId ? state.games.find((g) => g.id === ui.historyGameId) : null;
  if (!histGame) ui.historyGameId = null;
  if (!document.getElementById('historyModalBackdrop')?.hidden && histGame) {
    renderHistoryModal();
    renderJournalPane(histGame);
    renderChecklistPane(histGame);
  }
  if (!document.getElementById('shelfManagerModalBackdrop')?.hidden) {
    renderShelfManagerList();
  }
  renderApp();
  showToast(`Undid: ${snap.label}`);
  return true;
}

function showUndoToast(message) {
  showToast(message, 'Undo', performUndo);
}

function maybeTriggerAutoBackup() {
  const cfg = state.preferences?.autoBackup;
  if (!cfg || !cfg.enabled) return;
  const changes = state.preferences.changesSinceBackup || 0;
  const last = state.preferences.lastBackupAt || 0;
  const DAY = 1000 * 60 * 60 * 24;
  let due = false;
  if (cfg.mode === 'changes-10' && changes >= 10) due = true;
  else if (cfg.mode === 'changes-20' && changes >= 20) due = true;
  else if (cfg.mode === 'daily' && changes > 0 && Date.now() - last >= DAY) due = true;
  if (!due) return;

  const stamp = new Date().toISOString().slice(0, 10);
  state.preferences.lastBackupAt = Date.now();
  state.preferences.changesSinceBackup = 0;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fm-glass-auto-backup-${stamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Auto-backup downloaded');
    renderBackupBanner();
  } catch {
    // Keep silent if browser blocks background download
  }
}

function saveState(options = {}) {
  if (!options.isBackupAction && options.trackChange !== false) {
    state.preferences.changesSinceBackup = (state.preferences.changesSinceBackup || 0) + 1;
    evaluateAchievements({ notify: !options.silentAchievements });
  }
  const serialized = JSON.stringify(state);
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    showToast('Browser storage is full. Try removing custom uploaded images.');
    return;
  }
  syncRuntime.lastSyncedRaw = serialized;
  syncRuntime.lastSyncAt = Date.now();
  pulseSyncChip(options.syncLabel || 'Saved locally & synced');
  broadcastTabSyncMessage({
    type: 'STATE_UPDATED',
    syncLabel: options.syncLabel || 'Library updated'
  });
  if (!options.isBackupAction && options.trackChange !== false) {
    maybeTriggerAutoBackup();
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

function renderCoverNode(coverId, customDataUrl, titleText, coverUrl = '') {
  if (customDataUrl && customDataUrl.startsWith('data:image/')) {
    const img = document.createElement('img');
    img.src = customDataUrl;
    img.alt = `${titleText} cover`;
    img.referrerPolicy = 'no-referrer';
    return img;
  }
  const preset = PRESET_COVERS.find((c) => c.id === coverId) || PRESET_COVERS[3];
  const makeFallbackNode = () => {
    if (preset.type === 'img') {
      const fImg = document.createElement('img');
      fImg.src = preset.src;
      fImg.alt = `${titleText} cover`;
      fImg.referrerPolicy = 'no-referrer';
      fImg.onerror = () => {
        const p = fImg.parentElement;
        if (p) p.replaceChildren(createCoverSvgNode('#0b6e7a', '#35c9c3', createInitialsMonogram(titleText)));
      };
      return fImg;
    }
    return createCoverSvgNode(preset.bg1, preset.bg2, createInitialsMonogram(titleText));
  };

  if (coverUrl && isSafeSteamImageUrl(coverUrl)) {
    const img = document.createElement('img');
    img.src = coverUrl;
    img.alt = `${titleText} cover`;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    img.onerror = () => {
      const parent = img.parentElement;
      if (parent) {
        parent.replaceChildren(makeFallbackNode());
      }
    };
    return img;
  }
  return makeFallbackNode();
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
      pause: ['M7 4h4v16H7z', 'M13 4h4v16h-4z'],
      timer: ['M10 2h4', 'M12 14l3-3'],
      queue: ['M4 6h12', 'M4 12h12', 'M4 18h8', 'M17 15v6', 'M14 18h6'],
      queued: ['M4 6h12', 'M4 12h12', 'M4 18h7', 'm15 18 2 2 4-4'],
      grip: ['M9 6h.01', 'M9 12h.01', 'M9 18h.01', 'M15 6h.01', 'M15 12h.01', 'M15 18h.01'],
      up: ['m18 15-6-6-6 6'],
      down: ['m6 9 6 6 6-6'],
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
    } else if (kind === 'timer') {
      const circle = document.createElementNS(ns, 'circle');
      circle.setAttribute('cx', '12');
      circle.setAttribute('cy', '14');
      circle.setAttribute('r', '8');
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
  countStats: document.getElementById('countStats'),
  countNew: document.getElementById('countNew'),
  countLibrary: document.getElementById('countLibrary'),
  viewTitle: document.getElementById('viewTitle'),
  viewSubtitle: document.getElementById('viewSubtitle'),
  subviewTabs: document.getElementById('subviewTabs'),
  toggleQuickAddBtn: document.getElementById('toggleQuickAddBtn'),
  pickNextBtn: document.getElementById('pickNextBtn'),
  addGameBtn: document.getElementById('addGameBtn'),
  backupBanner: document.getElementById('backupBanner'),
  backupBannerTitle: document.getElementById('backupBannerTitle'),
  backupBannerText: document.getElementById('backupBannerText'),
  bannerExportBtn: document.getElementById('bannerExportBtn'),
  bannerDismissBtn: document.getElementById('bannerDismissBtn'),
  quickAddBar: document.getElementById('quickAddBar'),
  quickAddTitle: document.getElementById('quickAddTitle'),
  quickAddPlatform: document.getElementById('quickAddPlatform'),
  quickAddStatus: document.getElementById('quickAddStatus'),
  closeQuickAddBtn: document.getElementById('closeQuickAddBtn'),
  toolbarSection: document.getElementById('toolbarSection'),
  themeToggleBtn: document.getElementById('themeToggleBtn'),
  themeToggleIcon: document.getElementById('themeToggleIcon'),
  themeToggleLabel: document.getElementById('themeToggleLabel'),
  accentSwatches: document.getElementById('accentSwatches'),
  shortcutsKeyHint: document.getElementById('shortcutsKeyHint'),
  statsStrip: document.getElementById('statsStrip'),
  statActive: document.getElementById('statActive'),
  statCompleted: document.getElementById('statCompleted'),
  statAverage: document.getElementById('statAverage'),
  statHours: document.getElementById('statHours'),
  dailyStreakWidget: document.getElementById('dailyStreakWidget'),
  searchInput: document.getElementById('searchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  primaryFilterGroup: document.getElementById('primaryFilterGroup'),
  secondaryFilterRow: document.getElementById('secondaryFilterRow'),
  statusFilterGroup: document.getElementById('statusFilterGroup'),
  shelfFilterGroup: document.getElementById('shelfFilterGroup'),
  manageShelvesBtn: document.getElementById('manageShelvesBtn'),
  playQueuePanel: document.getElementById('playQueuePanel'),
  commandPaletteBtn: document.getElementById('commandPaletteBtn'),
  sortWrap: document.getElementById('sortWrap'),
  sortSelect: document.getElementById('sortSelect'),
  contentArea: document.getElementById('contentArea'),
  sidebarBadgesBtn: document.getElementById('sidebarBadgesBtn'),
  sidebarBadgesIcons: document.getElementById('sidebarBadgesIcons'),
  sidebarBadgesLabel: document.getElementById('sidebarBadgesLabel'),
  sidebarSyncChip: document.getElementById('sidebarSyncChip'),
  sidebarSyncDot: document.getElementById('sidebarSyncDot'),
  sidebarSyncLabel: document.getElementById('sidebarSyncLabel'),
  sidebarSyncMeta: document.getElementById('sidebarSyncMeta'),
  sidebarGoalsBtn: document.getElementById('sidebarGoalsBtn'),
  sidebarGoalsMonth: document.getElementById('sidebarGoalsMonth'),
  sidebarGoalsDays: document.getElementById('sidebarGoalsDays'),
  sidebarHoursRing: document.getElementById('sidebarHoursRing'),
  sidebarHoursVal: document.getElementById('sidebarHoursVal'),
  sidebarCompletedRing: document.getElementById('sidebarCompletedRing'),
  sidebarCompletedVal: document.getElementById('sidebarCompletedVal'),
  achievementToast: document.getElementById('achievementToast'),
  achievementToastEmblem: document.getElementById('achievementToastEmblem'),
  achievementToastTitle: document.getElementById('achievementToastTitle'),
  achievementToastDesc: document.getElementById('achievementToastDesc'),
  d3Tooltip: document.getElementById('d3ChartTooltip'),
  activeSessionStrip: document.getElementById('activeSessionStrip'),
  sessionLiveDot: document.getElementById('sessionLiveDot'),
  sessionStripCover: document.getElementById('sessionStripCover'),
  sessionStripTitle: document.getElementById('sessionStripTitle'),
  sessionStripState: document.getElementById('sessionStripState'),
  sessionStripClock: document.getElementById('sessionStripClock'),
  sessionPauseBtn: document.getElementById('sessionPauseBtn'),
  sessionFinishBtn: document.getElementById('sessionFinishBtn'),
  sessionDiscardBtn: document.getElementById('sessionDiscardBtn'),
  viewModeToggle: document.getElementById('viewModeToggle'),
  installAppBtn: document.getElementById('installAppBtn'),
  installAppLabel: document.getElementById('installAppLabel'),
  offlinePill: document.getElementById('offlinePill'),
  sidebarCollapseBtn: document.getElementById('sidebarCollapseBtn'),
  glassShell: document.querySelector('.glass'),
  sessionAlertsBtn: document.getElementById('sessionAlertsBtn'),
  sessionAlertsLabel: document.getElementById('sessionAlertsLabel'),
  sessionFocusBtn: document.getElementById('sessionFocusBtn'),
  toggleSelectModeBtn: document.getElementById('toggleSelectModeBtn'),
  bulkActionBar: document.getElementById('bulkActionBar'),
  bulkSelectedCount: document.getElementById('bulkSelectedCount'),
  bulkSelectAllBtn: document.getElementById('bulkSelectAllBtn'),
  bulkClearBtn: document.getElementById('bulkClearBtn'),
  bulkStatusSelect: document.getElementById('bulkStatusSelect'),
  bulkApplyStatusBtn: document.getElementById('bulkApplyStatusBtn'),
  bulkShelfSelect: document.getElementById('bulkShelfSelect'),
  bulkApplyShelfBtn: document.getElementById('bulkApplyShelfBtn'),
  bulkTagInput: document.getElementById('bulkTagInput'),
  bulkApplyTagBtn: document.getElementById('bulkApplyTagBtn'),
  bulkEnrichBtn: document.getElementById('bulkEnrichBtn'),
  bulkDeleteBtn: document.getElementById('bulkDeleteBtn'),
  focusOverlayBackdrop: document.getElementById('focusOverlayBackdrop'),
  focusStatusPill: document.getElementById('focusStatusPill'),
  focusLiveDot: document.getElementById('focusLiveDot'),
  focusStatusText: document.getElementById('focusStatusText'),
  focusChimeToggleBtn: document.getElementById('focusChimeToggleBtn'),
  focusTestChimeBtn: document.getElementById('focusTestChimeBtn'),
  focusGameCover: document.getElementById('focusGameCover'),
  focusGameTitle: document.getElementById('focusGameTitle'),
  focusGameMeta: document.getElementById('focusGameMeta'),
  focusClockDisplay: document.getElementById('focusClockDisplay'),
  focusBreakMeta: document.getElementById('focusBreakMeta'),
  focusProgressReadout: document.getElementById('focusProgressReadout'),
  focusProgressRange: document.getElementById('focusProgressRange'),
  focusLiveNoteInput: document.getElementById('focusLiveNoteInput'),
  focusChecklistCount: document.getElementById('focusChecklistCount'),
  focusChecklistHost: document.getElementById('focusChecklistHost'),
  focusDiscardBtn: document.getElementById('focusDiscardBtn'),
  focusPauseBtn: document.getElementById('focusPauseBtn'),
  focusFinishBtn: document.getElementById('focusFinishBtn'),
  toast: document.getElementById('toast'),
  toastMessage: document.getElementById('toastMessage'),
  toastActionBtn: document.getElementById('toastActionBtn')
};

function applyAppearance() {
  document.documentElement.dataset.theme = state.preferences.theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.accent = state.preferences.accent || 'cyan';
  const collapsed = Boolean(state.preferences.sidebarCollapsed);
  if (dom.glassShell) {
    dom.glassShell.classList.toggle('is-sidebar-collapsed', collapsed);
  }
  if (dom.sidebarCollapseBtn) {
    dom.sidebarCollapseBtn.setAttribute('aria-pressed', String(collapsed));
    dom.sidebarCollapseBtn.setAttribute('aria-label', collapsed ? 'Expand sidebar' : 'Collapse sidebar to icon rail');
    dom.sidebarCollapseBtn.title = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
  }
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
  const totalSessions = state.games.reduce((sum, g) => sum + (Array.isArray(g.sessions) ? g.sessions.length : 0), 0);
  dom.countStreams.textContent = String(STREAMS_DATA.length);
  dom.countActive.textContent = String(activeCount);
  dom.countStats.textContent = String(totalSessions);
  dom.countNew.textContent = String(getAllReleases().length);
  dom.countLibrary.textContent = String(state.games.length);
  dom.shortcutsKeyHint.textContent = formatKeyLabel(state.preferences.shortcuts.showShortcuts);

  dom.proBtn.classList.toggle('is-pro-active', isPro);
  dom.proCardTitle.textContent = isPro ? 'Pro Member active' : 'Join Pro for free games.';
  dom.proCardSubtitle.textContent = isPro ? 'Manage plan & perks' : 'View membership plans';

  const unlockedEntries = ACHIEVEMENTS_CATALOG
    .filter((b) => Boolean(state.achievements?.unlocked?.[b.id]))
    .sort((a, b) => (TIER_RANK[b.tier] || 0) - (TIER_RANK[a.tier] || 0) || (b.targetHours + b.targetCompleted) - (a.targetHours + a.targetCompleted));

  dom.sidebarBadgesLabel.textContent = `${unlockedEntries.length} / ${ACHIEVEMENTS_CATALOG.length} Badges`;
  if (unlockedEntries.length === 0) {
    const emptyDot = document.createElement('span');
    emptyDot.className = 'sidebar-badge-dot sidebar-badge-dot--locked';
    emptyDot.append(createBadgeIconSvg('trophy', 12));
    dom.sidebarBadgesIcons.replaceChildren(emptyDot);
  } else {
    dom.sidebarBadgesIcons.replaceChildren(
      ...unlockedEntries.slice(0, 4).map((b) => {
        const dot = document.createElement('span');
        dot.className = `sidebar-badge-dot tier--${b.tier}`;
        dot.title = b.title;
        dot.append(createBadgeIconSvg(b.icon, 12));
        return dot;
      })
    );
  }

  const gStats = getMonthlyGoalStats();
  if (dom.sidebarGoalsMonth) dom.sidebarGoalsMonth.textContent = `${gStats.monthShort} Goals`;
  if (dom.sidebarGoalsDays) dom.sidebarGoalsDays.textContent = gStats.daysLeft === 1 ? '1 day left' : `${gStats.daysLeft}d left`;
  if (dom.sidebarHoursRing) {
    dom.sidebarHoursRing.replaceChildren(
      createProgressRingSvg({
        size: 36,
        strokeWidth: 4,
        pct: gStats.hoursPct,
        colorVar: 'var(--range-2)',
        label: `${Math.round(gStats.hoursPct)}%`,
        compact: true
      })
    );
  }
  if (dom.sidebarHoursVal) dom.sidebarHoursVal.textContent = `${formatHoursLabel(gStats.monthHours)}/${gStats.hoursTarget}h`;
  if (dom.sidebarCompletedRing) {
    dom.sidebarCompletedRing.replaceChildren(
      createProgressRingSvg({
        size: 36,
        strokeWidth: 4,
        pct: gStats.completedPct,
        colorVar: 'var(--goal-complete-ring)',
        label: `${Math.round(gStats.completedPct)}%`,
        compact: true
      })
    );
  }
  if (dom.sidebarCompletedVal) dom.sidebarCompletedVal.textContent = `${gStats.monthCompleted}/${gStats.completedTarget}`;

  renderAppearanceControls();
  renderSidebarSyncChip();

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

function formatKeyLabel(key) {
  if (!key) return '?';
  if (key === ' ') return 'Space';
  return key.length === 1 ? key.toUpperCase() : key;
}

function renderBackupBanner() {
  const now = Date.now();
  const DAY = 1000 * 60 * 60 * 24;
  const lastBackup = state.preferences.lastBackupAt || 0;
  const dismissedAt = state.preferences.backupReminderDismissedAt || 0;
  const changes = state.preferences.changesSinceBackup || 0;

  const recentlyDismissed = dismissedAt > 0 && now - dismissedAt < 3 * DAY;
  const overdue = lastBackup > 0 && now - lastBackup > 7 * DAY;
  const unsavedEdits = lastBackup === 0 && changes >= 5;
  const shouldShow = !recentlyDismissed && (overdue || unsavedEdits);

  dom.backupBanner.hidden = !shouldShow;
  if (!shouldShow) return;

  if (overdue) {
    const days = Math.floor((now - lastBackup) / DAY);
    dom.backupBannerTitle.textContent = `Last backup was ${days} days ago`;
    dom.backupBannerText.textContent = 'Export a JSON or CSV copy to keep your local library safe.';
  } else {
    dom.backupBannerTitle.textContent = `${changes} unsaved edits since your last backup`;
    dom.backupBannerText.textContent = 'Data lives in this browser. Export a quick backup copy anytime.';
  }
}

function getShelves() {
  return Array.isArray(state.preferences?.shelves) ? state.preferences.shelves : [];
}

function getPlayQueueIds() {
  const valid = new Set(state.games.map((g) => g.id));
  return (Array.isArray(state.preferences?.playQueue) ? state.preferences.playQueue : []).filter((id) => valid.has(id));
}

function isGameInQueue(gameId) {
  return getPlayQueueIds().includes(gameId);
}

function toggleGameInQueue(gameId) {
  const game = state.games.find((g) => g.id === gameId);
  if (!game) return;
  const queue = [...getPlayQueueIds()];
  const idx = queue.indexOf(gameId);
  if (idx >= 0) {
    pushUndoSnapshot(`Remove ${game.title} from queue`);
    queue.splice(idx, 1);
    state.preferences.playQueue = queue;
    saveState();
    renderApp();
    showUndoToast(`Removed ${game.title} from Play Queue`);
  } else {
    pushUndoSnapshot(`Add ${game.title} to queue`);
    queue.push(gameId);
    state.preferences.playQueue = queue;
    saveState();
    renderApp();
    showUndoToast(`Added ${game.title} to Play Queue (#${queue.length})`);
  }
}

function reorderPlayQueue(sourceId, targetId) {
  if (!sourceId || !targetId || sourceId === targetId) return;
  const queue = [...getPlayQueueIds()];
  const from = queue.indexOf(sourceId);
  const to = queue.indexOf(targetId);
  if (from === -1 || to === -1) return;
  pushUndoSnapshot('Reorder Play Queue');
  const [moved] = queue.splice(from, 1);
  queue.splice(to, 0, moved);
  state.preferences.playQueue = queue;
  saveState();
  renderPlayQueuePanel();
  showUndoToast('Play Queue reordered');
}

function moveQueueItemByOffset(gameId, offset) {
  const queue = [...getPlayQueueIds()];
  const from = queue.indexOf(gameId);
  const to = from + offset;
  if (from === -1 || to < 0 || to >= queue.length) return;
  pushUndoSnapshot('Reorder Play Queue');
  const [moved] = queue.splice(from, 1);
  queue.splice(to, 0, moved);
  state.preferences.playQueue = queue;
  saveState();
  renderPlayQueuePanel();
  showUndoToast('Play Queue reordered');
}

function renderPlayQueuePanel() {
  const host = dom.playQueuePanel;
  if (!host) return;
  const isGameTab = ui.tab === 'games' || (ui.tab === 'library' && ui.librarySubView === 'collection');
  if (!isGameTab) {
    host.hidden = true;
    return;
  }

  const queueGames = getPlayQueueIds()
    .map((id) => state.games.find((g) => g.id === id))
    .filter(Boolean);

  if (queueGames.length === 0 && ui.tab !== 'library') {
    host.hidden = true;
    return;
  }

  host.hidden = false;
  const expanded = ui.tab === 'library' || ui.queueExpandedInGames;

  const head = document.createElement('div');
  head.className = 'play-queue-head';

  const headLeft = document.createElement('div');
  headLeft.className = 'play-queue-title-wrap';
  const title = document.createElement('h2');
  title.className = 'play-queue-title';
  title.textContent = 'Play Queue';
  const countBadge = document.createElement('span');
  countBadge.className = 'play-queue-count';
  countBadge.textContent = String(queueGames.length);
  const hint = document.createElement('span');
  hint.className = 'play-queue-hint';
  hint.textContent = queueGames.length > 0
    ? 'Drag rows to prioritize what you play next'
    : 'Click +Queue on any game card to line up what to play next';
  headLeft.append(title, countBadge, hint);

  head.append(headLeft);

  if (ui.tab === 'games') {
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'btn btn-secondary btn-sm play-queue-toggle';
    toggleBtn.textContent = expanded ? 'Hide Queue' : `Show Queue (${queueGames.length})`;
    toggleBtn.setAttribute('aria-expanded', String(expanded));
    toggleBtn.addEventListener('click', () => {
      ui.queueExpandedInGames = !ui.queueExpandedInGames;
      renderPlayQueuePanel();
    });
    head.append(toggleBtn);
  }

  if (!expanded) {
    host.replaceChildren(head);
    return;
  }

  if (queueGames.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'play-queue-empty';
    empty.textContent = 'Your Play Queue is empty. Use the queue icon on any game card to add games.';
    host.replaceChildren(head, empty);
    return;
  }

  const list = document.createElement('div');
  list.className = 'play-queue-list';
  list.setAttribute('role', 'list');

  queueGames.forEach((game, idx) => {
    const row = document.createElement('div');
    row.className = 'play-queue-item';
    row.draggable = true;
    row.dataset.queueId = game.id;
    row.setAttribute('role', 'listitem');

    row.addEventListener('dragstart', (e) => {
      ui.draggingQueueId = game.id;
      row.classList.add('is-dragging');
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', game.id);
      }
    });

    row.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (ui.draggingQueueId && ui.draggingQueueId !== game.id) {
        row.classList.add('is-drop-target');
      }
    });

    row.addEventListener('dragleave', () => {
      row.classList.remove('is-drop-target');
    });

    row.addEventListener('drop', (e) => {
      e.preventDefault();
      row.classList.remove('is-drop-target');
      const src = ui.draggingQueueId || (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');
      ui.draggingQueueId = null;
      if (src && src !== game.id) reorderPlayQueue(src, game.id);
    });

    row.addEventListener('dragend', () => {
      ui.draggingQueueId = null;
      list.querySelectorAll('.play-queue-item').forEach((el) => {
        el.classList.remove('is-dragging', 'is-drop-target');
      });
    });

    const grip = document.createElement('span');
    grip.className = 'queue-grip';
    grip.title = 'Drag to reorder';
    grip.setAttribute('aria-hidden', 'true');
    grip.append(createIconSvg('grip'));

    const rank = document.createElement('span');
    rank.className = 'queue-rank';
    rank.textContent = `#${idx + 1}`;

    const cover = document.createElement('div');
    cover.className = 'queue-item-cover';
    cover.append(renderCoverNode(game.coverId, game.customCoverDataUrl, game.title, game.coverUrl));

    const copy = document.createElement('div');
    copy.className = 'queue-item-copy';
    const gTitle = document.createElement('strong');
    gTitle.textContent = game.title;
    const gMeta = document.createElement('span');
    gMeta.textContent = `${game.platform} · ${game.status} · ${game.progress}%`;
    copy.append(gTitle, gMeta);

    const actions = document.createElement('div');
    actions.className = 'queue-item-actions';

    const upBtn = document.createElement('button');
    upBtn.type = 'button';
    upBtn.className = 'icon-btn icon-btn--sm';
    upBtn.title = 'Move up in queue';
    upBtn.setAttribute('aria-label', `Move ${game.title} up in queue`);
    upBtn.disabled = idx === 0;
    upBtn.append(createIconSvg('up'));
    upBtn.addEventListener('click', () => moveQueueItemByOffset(game.id, -1));

    const downBtn = document.createElement('button');
    downBtn.type = 'button';
    downBtn.className = 'icon-btn icon-btn--sm';
    downBtn.title = 'Move down in queue';
    downBtn.setAttribute('aria-label', `Move ${game.title} down in queue`);
    downBtn.disabled = idx === queueGames.length - 1;
    downBtn.append(createIconSvg('down'));
    downBtn.addEventListener('click', () => moveQueueItemByOffset(game.id, 1));

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'btn btn-primary btn-sm queue-start-btn';
    playBtn.textContent = game.status === 'Playing' ? 'Play' : 'Start';
    playBtn.addEventListener('click', () => {
      if (game.status !== 'Playing') {
        pushUndoSnapshot(`Start ${game.title}`);
        game.status = 'Playing';
        game.updatedAt = Date.now();
        saveState();
      }
      startGameTimer(game.id);
      renderApp();
    });

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'icon-btn icon-btn--sm icon-btn--danger';
    removeBtn.title = 'Remove from queue';
    removeBtn.setAttribute('aria-label', `Remove ${game.title} from Play Queue`);
    removeBtn.append(createIconSvg('trash'));
    removeBtn.addEventListener('click', () => toggleGameInQueue(game.id));

    actions.append(upBtn, downBtn, playBtn, removeBtn);
    row.append(grip, rank, cover, copy, actions);
    list.append(row);
  });

  host.replaceChildren(head, list);
}

function renderShelfFilterGroup() {
  if (!dom.shelfFilterGroup) return;
  const shelves = getShelves();
  if (ui.shelfFilter !== 'All' && !shelves.some((s) => s.id === ui.shelfFilter)) {
    ui.shelfFilter = 'All';
  }
  const allBtn = document.createElement('button');
  allBtn.type = 'button';
  allBtn.className = `filter-btn${ui.shelfFilter === 'All' ? ' is-active' : ''}`;
  allBtn.textContent = 'All Shelves';
  allBtn.setAttribute('aria-pressed', String(ui.shelfFilter === 'All'));
  allBtn.addEventListener('click', () => {
    ui.shelfFilter = 'All';
    renderApp();
  });

  const nodes = [allBtn];
  shelves.forEach((shelf) => {
    const count = state.games.filter((g) => Array.isArray(g.shelfIds) && g.shelfIds.includes(shelf.id)).length;
    const btn = document.createElement('button');
    btn.type = 'button';
    const isAct = ui.shelfFilter === shelf.id;
    btn.className = `filter-btn shelf-filter-btn${isAct ? ' is-active' : ''}`;
    btn.setAttribute('aria-pressed', String(isAct));

    const dot = document.createElement('span');
    dot.className = `shelf-dot shelf-color--${shelf.color}`;
    dot.setAttribute('aria-hidden', 'true');

    const lbl = document.createElement('span');
    lbl.textContent = `${shelf.name} (${count})`;

    btn.append(dot, lbl);
    btn.addEventListener('click', () => {
      ui.shelfFilter = shelf.id;
      renderApp();
    });
    nodes.push(btn);
  });
  dom.shelfFilterGroup.replaceChildren(...nodes);
}

function renderSubviewTabs() {
  const host = dom.subviewTabs;
  if (!host) return;
  let tabs = null;
  let activeId = '';
  let onSelect = null;

  if (ui.tab === 'stats') {
    tabs = [
      ['overview', 'Overview'],
      ['heatmap', 'Playtime Heatmap'],
      ['replay', 'Gaming Replay']
    ];
    activeId = ui.statsSubView || 'overview';
    onSelect = (id) => {
      ui.statsSubView = id;
      renderApp();
    };
  } else if (ui.tab === 'library') {
    tabs = [
      ['collection', 'Collection'],
      ['insights', 'Collection Insights']
    ];
    activeId = ui.librarySubView || 'collection';
    onSelect = (id) => {
      ui.librarySubView = id;
      renderApp();
    };
  }

  if (!tabs) {
    host.hidden = true;
    host.replaceChildren();
    return;
  }

  host.hidden = false;
  const nodes = tabs.map(([id, label]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    const isAct = activeId === id;
    btn.className = `subview-tab-btn${isAct ? ' is-active' : ''}`;
    btn.textContent = label;
    btn.dataset.subview = id;
    btn.setAttribute('aria-pressed', String(isAct));
    btn.addEventListener('click', () => {
      if (activeId !== id) onSelect(id);
    });
    return btn;
  });
  host.replaceChildren(...nodes);
}

function pruneSelectedGameIds() {
  const valid = new Set(state.games.map((g) => g.id));
  ui.selectedGameIds = ui.selectedGameIds.filter((id) => valid.has(id));
}

function isGameSelected(id) {
  return ui.selectedGameIds.includes(id);
}

function renderBulkActionBar() {
  if (!dom.bulkActionBar) return;
  pruneSelectedGameIds();
  const isGameCollection = ui.tab === 'games' || (ui.tab === 'library' && ui.librarySubView === 'collection');
  const active = isGameCollection && (ui.selectMode || ui.selectedGameIds.length > 0);
  if (dom.glassShell) {
    dom.glassShell.classList.toggle('is-select-mode', active);
  }
  document.body.classList.toggle('has-bulk-bar', active);
  dom.bulkActionBar.hidden = !active;
  if (!active) return;

  const count = ui.selectedGameIds.length;
  if (dom.bulkSelectedCount) {
    dom.bulkSelectedCount.textContent = `${count} selected`;
  }
  const hasSelection = count > 0;
  if (dom.bulkStatusSelect) dom.bulkStatusSelect.disabled = !hasSelection;
  if (dom.bulkApplyStatusBtn) dom.bulkApplyStatusBtn.disabled = !hasSelection;
  if (dom.bulkApplyShelfBtn) dom.bulkApplyShelfBtn.disabled = !hasSelection || getShelves().length === 0;
  if (dom.bulkTagInput) dom.bulkTagInput.disabled = !hasSelection;
  if (dom.bulkApplyTagBtn) dom.bulkApplyTagBtn.disabled = !hasSelection;
  if (dom.bulkEnrichBtn) dom.bulkEnrichBtn.disabled = !hasSelection;
  if (dom.bulkDeleteBtn) dom.bulkDeleteBtn.disabled = !hasSelection;

  if (dom.bulkShelfSelect) {
    const prev = dom.bulkShelfSelect.value;
    const shelves = getShelves();
    if (shelves.length === 0) {
      dom.bulkShelfSelect.replaceChildren(Object.assign(document.createElement('option'), { value: '', textContent: 'No shelves' }));
      dom.bulkShelfSelect.disabled = true;
    } else {
      dom.bulkShelfSelect.disabled = !hasSelection;
      const opts = [
        Object.assign(document.createElement('option'), { value: '', textContent: 'Add to shelf…' }),
        ...shelves.map((s) => Object.assign(document.createElement('option'), { value: s.id, textContent: s.name }))
      ];
      dom.bulkShelfSelect.replaceChildren(...opts);
      if (prev && shelves.some((s) => s.id === prev)) dom.bulkShelfSelect.value = prev;
    }
  }
}

function toggleGameSelection(gameId) {
  const idx = ui.selectedGameIds.indexOf(gameId);
  const nextSelected = idx === -1;
  if (nextSelected) ui.selectedGameIds.push(gameId);
  else ui.selectedGameIds.splice(idx, 1);

  if (ui.selectedGameIds.length > 0) ui.selectMode = true;
  document.querySelectorAll(`.card[data-game-id="${CSS.escape(gameId)}"]`).forEach((cardEl) => {
    cardEl.classList.toggle('is-selected', nextSelected);
    const cb = cardEl.querySelector('.card-select-check');
    if (cb) cb.checked = nextSelected;
  });
  if (dom.toggleSelectModeBtn) {
    dom.toggleSelectModeBtn.classList.toggle('is-active', ui.selectMode);
    dom.toggleSelectModeBtn.setAttribute('aria-pressed', String(ui.selectMode));
    dom.toggleSelectModeBtn.textContent = ui.selectMode ? 'Done' : 'Select';
  }
  renderBulkActionBar();
}

function toggleSelectMode(force) {
  const next = typeof force === 'boolean' ? force : !ui.selectMode;
  ui.selectMode = next;
  if (!next) {
    ui.selectedGameIds = [];
  }
  renderApp();
}

function renderToolbar() {
  dom.clearSearchBtn.hidden = ui.search.length === 0;

  const isGameCollection = ui.tab === 'games' || (ui.tab === 'library' && ui.librarySubView === 'collection');
  const isLibraryInsights = ui.tab === 'library' && ui.librarySubView === 'insights';
  const isStatsTab = ui.tab === 'stats';
  dom.toolbarSection.hidden = isStatsTab || isLibraryInsights;
  dom.statsStrip.hidden = !isGameCollection;
  dom.sortWrap.hidden = !isGameCollection;
  if (dom.toggleSelectModeBtn) {
    dom.toggleSelectModeBtn.hidden = !isGameCollection;
    dom.toggleSelectModeBtn.classList.toggle('is-active', isGameCollection && ui.selectMode);
    dom.toggleSelectModeBtn.setAttribute('aria-pressed', String(isGameCollection && ui.selectMode));
    dom.toggleSelectModeBtn.textContent = ui.selectMode ? 'Done' : 'Select';
  }
  if (dom.viewModeToggle) {
    dom.viewModeToggle.hidden = !isGameCollection;
    const mode = state.preferences?.viewMode === 'grid' ? 'grid' : 'list';
    dom.viewModeToggle.querySelectorAll('[data-view-mode]').forEach((btn) => {
      const isAct = btn.dataset.viewMode === mode;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });
  }
  dom.secondaryFilterRow.hidden = !(ui.tab === 'library' && ui.librarySubView === 'collection');
  dom.quickAddBar.hidden = !(isGameCollection && ui.quickAddOpen);
  dom.toggleQuickAddBtn.hidden = !isGameCollection;

  renderPlayQueuePanel();
  renderBulkActionBar();

  if (isStatsTab || isLibraryInsights) return;

  if (isGameCollection) {
    dom.searchInput.placeholder = 'Search games, genres, tags, or notes';
    renderFilterButtons(dom.primaryFilterGroup, PLATFORMS, ui.platformFilter, (val) => {
      ui.platformFilter = val;
      renderApp();
    });
    if (ui.tab === 'library') {
      renderFilterButtons(dom.statusFilterGroup, STATUSES, ui.statusFilter, (val) => {
        ui.statusFilter = val;
        renderApp();
      });
      renderShelfFilterGroup();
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
  const shelves = getShelves();
  const filtered = state.games.filter((g) => {
    if (onlyActive && g.status !== 'Playing') return false;
    if (!onlyActive && ui.statusFilter !== 'All' && g.status !== ui.statusFilter) return false;
    if (!onlyActive && ui.shelfFilter !== 'All' && !(g.shelfIds || []).includes(ui.shelfFilter)) return false;
    if (ui.platformFilter !== 'All' && g.platform !== ui.platformFilter) return false;
    if (q) {
      const shelfNames = (g.shelfIds || [])
        .map((id) => shelves.find((s) => s.id === id)?.name || '')
        .join(' ');
      const tagsText = (g.tags || []).join(' ');
      const hay = `${g.title} ${g.platform} ${g.genre} ${g.priority || ''} ${tagsText} ${shelfNames} ${g.notes || ''}`.toLowerCase();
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
  pushUndoSnapshot(`+1h on ${target.title}`);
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

  showUndoToast(`Logged +1h on ${target.title}`);
}

function buildGameCard(game) {
  const card = document.createElement('article');
  const selected = isGameSelected(game.id);
  card.className = `card${selected ? ' is-selected' : ''}`;
  card.dataset.gameId = game.id;

  const selectWrap = document.createElement('label');
  selectWrap.className = 'card-select-wrap';
  selectWrap.title = 'Select game for batch editing';
  const selectCheck = document.createElement('input');
  selectCheck.type = 'checkbox';
  selectCheck.className = 'card-select-check';
  selectCheck.checked = selected;
  selectCheck.setAttribute('aria-label', `Select ${game.title}`);
  selectCheck.addEventListener('click', (e) => e.stopPropagation());
  selectCheck.addEventListener('change', () => toggleGameSelection(game.id));
  selectWrap.append(selectCheck);

  const cover = document.createElement('div');
  cover.className = 'card-cover';
  cover.append(renderCoverNode(game.coverId, game.customCoverDataUrl, game.title, game.coverUrl), selectWrap);

  const info = document.createElement('div');
  info.className = 'card-info';

  const titleRow = document.createElement('div');
  titleRow.className = 'card-title-row';
  const title = document.createElement('h2');
  title.className = 'card-title';
  title.textContent = game.title;
  titleRow.append(title);

  if (game.storeMeta?.metacritic > 0) {
    const mc = game.storeMeta.metacritic;
    const mcBadge = document.createElement('span');
    mcBadge.className = `mc-score-badge ${mc >= 80 ? 'is-great' : mc >= 60 ? 'is-good' : 'is-mixed'}`;
    mcBadge.title = `Metacritic score: ${mc}/100`;
    mcBadge.textContent = `MC ${mc}`;
    titleRow.append(mcBadge);
  }

  const meta = document.createElement('p');
  meta.className = 'card-meta';
  const parts = [game.platform];
  if (game.genre) parts.push(game.genre);
  if (game.storeMeta?.releaseYear) parts.push(String(game.storeMeta.releaseYear));
  parts.push(game.status);
  if ((game.status === 'Backlog' || game.status === 'Paused') && game.priority && game.priority !== 'Normal') {
    parts.push(`${game.priority} priority`);
  }
  parts.push(formatHoursLabel(game.hours));
  if (game.rating > 0) parts.push(`★ ${game.rating}/5`);
  if (Array.isArray(game.sessions) && game.sessions.length > 0) {
    parts.push(`${game.sessions.length} ${game.sessions.length === 1 ? 'session' : 'sessions'}`);
  }
  if (Array.isArray(game.checklist) && game.checklist.length > 0) {
    const done = game.checklist.filter((item) => item.done).length;
    parts.push(`${done}/${game.checklist.length} goals`);
  }
  if (Array.isArray(game.journal) && game.journal.length > 0) {
    parts.push(`${game.journal.length} ${game.journal.length === 1 ? 'entry' : 'entries'}`);
  }
  meta.textContent = parts.join(' · ');

  info.append(titleRow, meta);

  const gameShelves = getShelves().filter((s) => (game.shelfIds || []).includes(s.id));
  const gameTags = Array.isArray(game.tags) ? game.tags : [];
  if (gameShelves.length > 0 || gameTags.length > 0) {
    const badgesRow = document.createElement('div');
    badgesRow.className = 'card-badges-row';
    gameShelves.forEach((shelf) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `card-shelf-chip shelf-color--${shelf.color}`;
      btn.title = `Filter Library by ${shelf.name}`;
      const dot = document.createElement('span');
      dot.className = `shelf-dot shelf-color--${shelf.color}`;
      dot.setAttribute('aria-hidden', 'true');
      const lbl = document.createElement('span');
      lbl.textContent = shelf.name;
      btn.append(dot, lbl);
      btn.addEventListener('click', () => {
        ui.tab = 'library';
        ui.shelfFilter = shelf.id;
        renderApp();
      });
      badgesRow.append(btn);
    });
    gameTags.forEach((tag) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'card-tag-chip';
      btn.title = `Search tag "${tag}"`;
      btn.textContent = `#${tag}`;
      btn.addEventListener('click', () => {
        ui.search = tag;
        dom.searchInput.value = tag;
        renderApp();
      });
      badgesRow.append(btn);
    });
    info.append(badgesRow);
  }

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
    pushUndoSnapshot(`Progress update on ${target.title}`);
    target.progress = val;
    target.updatedAt = Date.now();
    if (val === 100 && target.status !== 'Completed') {
      target.status = 'Completed';
      target.completedAt = Date.now();
      showUndoToast(`Completed ${target.title}`);
    } else if (val < 100 && target.status === 'Completed') {
      target.status = 'Playing';
      target.completedAt = 0;
      showUndoToast(`Updated ${target.title} to ${val}%`);
    } else {
      showUndoToast(`Updated ${target.title} to ${val}%`);
    }
    saveState();
    renderApp();
  });

  progressWrap.append(range);
  info.append(progressWrap);

  const actions = document.createElement('div');
  actions.className = 'card-actions';

  const isTimerForThis = state.activeTimer?.gameId === game.id;
  const isTimerRunning = isTimerForThis && state.activeTimer?.isRunning;
  const timerBtn = document.createElement('button');
  timerBtn.type = 'button';
  timerBtn.className = `icon-btn timer-card-btn${isTimerForThis ? ' is-timing' : ''}`;
  timerBtn.title = isTimerRunning ? 'Timer running (click to pause)' : isTimerForThis ? 'Resume play timer' : 'Start live play timer';
  timerBtn.setAttribute('aria-label', isTimerRunning ? `Pause timer for ${game.title}` : `Start timer for ${game.title}`);
  timerBtn.append(createIconSvg(isTimerRunning ? 'pause' : 'timer'));
  timerBtn.addEventListener('click', () => {
    if (isTimerForThis) toggleTimerPause();
    else startGameTimer(game.id);
  });
  actions.append(timerBtn);

  const inQueue = isGameInQueue(game.id);
  const queueBtn = document.createElement('button');
  queueBtn.type = 'button';
  queueBtn.className = `icon-btn queue-card-btn${inQueue ? ' is-queued' : ''}`;
  queueBtn.title = inQueue ? 'In Play Queue (click to remove)' : 'Add to Play Queue';
  queueBtn.setAttribute('aria-label', inQueue ? `Remove ${game.title} from Play Queue` : `Add ${game.title} to Play Queue`);
  queueBtn.append(createIconSvg(inQueue ? 'queued' : 'queue'));
  queueBtn.addEventListener('click', () => toggleGameInQueue(game.id));
  actions.append(queueBtn);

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
      pushUndoSnapshot(`Move ${target.title} to Playing`);
      target.status = 'Playing';
      target.updatedAt = Date.now();
      saveState();
      renderApp();
      showUndoToast(`Moved ${target.title} to Active Games`);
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
      pushUndoSnapshot(`Complete ${target.title}`);
      target.progress = 100;
      target.status = 'Completed';
      target.completedAt = Date.now();
      target.updatedAt = Date.now();
      saveState();
      renderApp();
      showUndoToast(`Marked ${target.title} as completed`);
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
    const hasFilters = ui.search.trim()
      || ui.platformFilter !== 'All'
      || (!onlyActive && (ui.statusFilter !== 'All' || ui.shelfFilter !== 'All'));
    if (hasFilters) {
      dom.contentArea.replaceChildren(
        buildEmptyState(
          'No matching games',
          'Try clearing your search or choosing a different filter or shelf.',
          'Reset Filters',
          () => {
            ui.search = '';
            dom.searchInput.value = '';
            ui.platformFilter = 'All';
            ui.statusFilter = 'All';
            ui.shelfFilter = 'All';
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

  const isGrid = state.preferences?.viewMode === 'grid';
  const list = document.createElement('div');
  list.className = isGrid ? 'cards-list cards-grid' : 'cards-list';
  games.forEach((g) => {
    const card = buildGameCard(g);
    if (isGrid) card.classList.add('card--grid');
    list.append(card);
  });
  const nodes = [list];
  if (onlyActive) {
    nodes.push(buildSocialActivityWidget({ compact: true }));
  }
  dom.contentArea.replaceChildren(...nodes);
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

  dom.contentArea.replaceChildren(grid, buildSocialActivityWidget({ compact: false }));
}

function formatOffsetLabel(mins) {
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  if (hrs < 48) return 'Yesterday';
  return `${Math.floor(hrs / 24)}d ago`;
}

function createHeartIconSvg(filled) {
  return makeSvgElement(15, 15, '0 0 24 24', (svg, ns) => {
    const path = document.createElementNS(ns, 'path');
    path.setAttribute(
      'd',
      'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z'
    );
    path.setAttribute('fill', filled ? 'currentColor' : 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
  });
}

function buildSocialActivityWidget({ compact = false } = {}) {
  const followedSet = new Set(state.followedFriendIds || []);
  const likedSet = new Set(state.likedActivityIds || []);
  const activeFilter = compact ? 'All' : (ui.socialFilter || 'All');

  const panel = document.createElement('section');
  panel.className = `social-feed-panel${compact ? ' social-feed-panel--compact' : ''}`;
  panel.id = compact ? 'socialActivityPreview' : 'socialActivityFeed';
  panel.setAttribute('aria-label', 'Friends social activity feed');

  // Header
  const head = document.createElement('div');
  head.className = 'social-feed-head';

  const titleWrap = document.createElement('div');
  titleWrap.className = 'social-feed-heading';
  const heading = document.createElement('h2');
  heading.textContent = 'Friends Activity';
  const sub = document.createElement('span');
  sub.className = 'social-feed-meta';
  sub.textContent = followedSet.size === 0
    ? 'Follow friends to see recent achievements and sessions'
    : `Following ${followedSet.size} ${followedSet.size === 1 ? 'friend' : 'friends'} · Recent achievements & sessions`;
  titleWrap.append(heading, sub);

  const controls = document.createElement('div');
  controls.className = 'social-feed-controls';

  if (compact) {
    const viewAllBtn = document.createElement('button');
    viewAllBtn.type = 'button';
    viewAllBtn.className = 'btn btn-secondary btn-sm';
    viewAllBtn.textContent = 'View all';
    viewAllBtn.addEventListener('click', () => {
      ui.tab = 'streams';
      renderApp();
    });
    controls.append(viewAllBtn);
  } else {
    const filterGroup = document.createElement('div');
    filterGroup.className = 'filter-group social-filter-group';
    filterGroup.setAttribute('role', 'group');
    filterGroup.setAttribute('aria-label', 'Filter friend activity');
    [
      ['All', 'All'],
      ['achievement', 'Achievements'],
      ['session', 'Sessions']
    ].forEach(([val, lbl]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `filter-btn${activeFilter === val ? ' is-active' : ''}`;
      btn.textContent = lbl;
      btn.setAttribute('aria-pressed', String(activeFilter === val));
      btn.addEventListener('click', () => {
        ui.socialFilter = val;
        renderApp();
      });
      filterGroup.append(btn);
    });

    const manageBtn = document.createElement('button');
    manageBtn.type = 'button';
    manageBtn.className = `btn btn-sm ${ui.managingFriends ? 'btn-primary' : 'btn-secondary'}`;
    manageBtn.textContent = ui.managingFriends ? 'Done' : 'Friends';
    manageBtn.setAttribute('aria-expanded', String(Boolean(ui.managingFriends)));
    manageBtn.addEventListener('click', () => {
      ui.managingFriends = !ui.managingFriends;
      renderApp();
    });

    controls.append(filterGroup, manageBtn);
  }

  head.append(titleWrap, controls);
  panel.append(head);

  // Inline Manage Friends drawer (Streams tab)
  if (!compact && ui.managingFriends) {
    const roster = document.createElement('div');
    roster.className = 'friends-roster';
    FRIENDS_DATA.forEach((fr) => {
      const isFollowed = followedSet.has(fr.id);
      const row = document.createElement('div');
      row.className = 'friend-roster-row';

      const ident = document.createElement('div');
      ident.className = 'friend-roster-ident';
      const av = document.createElement('span');
      av.className = 'social-avatar';
      av.append(createAvatarSvgNode(fr.bg1, fr.bg2, '#ffffff', createInitialsMonogram(fr.name)));
      const info = document.createElement('div');
      info.className = 'friend-roster-copy';
      const nm = document.createElement('strong');
      nm.textContent = fr.name;
      const meta = document.createElement('span');
      meta.textContent = `${fr.handle} · ${fr.platform} · ${fr.status}`;
      info.append(nm, meta);
      ident.append(av, info);

      const fBtn = document.createElement('button');
      fBtn.type = 'button';
      fBtn.className = `btn btn-sm ${isFollowed ? 'btn-primary' : 'btn-secondary'}`;
      fBtn.textContent = isFollowed ? 'Following' : 'Follow';
      fBtn.addEventListener('click', () => {
        if (isFollowed) {
          state.followedFriendIds = state.followedFriendIds.filter((id) => id !== fr.id);
          showToast(`Unfollowed ${fr.name}`);
        } else {
          state.followedFriendIds.push(fr.id);
          showToast(`Following ${fr.name}`);
        }
        saveState();
        renderApp();
      });

      row.append(ident, fBtn);
      roster.append(row);
    });
    panel.append(roster);
  }

  // Feed items
  let items = FRIEND_ACTIVITY_DATA
    .filter((item) => followedSet.has(item.friendId))
    .filter((item) => activeFilter === 'All' || item.type === activeFilter)
    .sort((a, b) => a.offsetMins - b.offsetMins);

  if (compact) items = items.slice(0, 3);

  const list = document.createElement('div');
  list.className = 'social-feed-list';

  if (items.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'social-feed-empty';
    const msg = document.createElement('p');
    msg.textContent = followedSet.size === 0
      ? 'You are not following any friends yet.'
      : 'No matching friend activity right now.';
    empty.append(msg);
    if (followedSet.size === 0) {
      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'btn btn-primary btn-sm';
      openBtn.textContent = 'Find Friends';
      openBtn.addEventListener('click', () => {
        ui.tab = 'streams';
        ui.managingFriends = true;
        renderApp();
      });
      empty.append(openBtn);
    }
    list.append(empty);
  } else {
    items.forEach((item) => {
      const friend = FRIENDS_DATA.find((f) => f.id === item.friendId);
      if (!friend) return;
      const isLiked = likedSet.has(item.id);
      const likeCount = item.baseLikes + (isLiked ? 1 : 0);
      const owned = state.games.some((g) => g.title.toLowerCase() === (item.gameTitle || '').toLowerCase());

      const row = document.createElement('article');
      row.className = `social-item social-item--${item.type}`;

      // Left avatar
      const avatarWrap = document.createElement('span');
      avatarWrap.className = 'social-avatar';
      avatarWrap.append(createAvatarSvgNode(friend.bg1, friend.bg2, '#ffffff', createInitialsMonogram(friend.name)));

      // Middle content
      const body = document.createElement('div');
      body.className = 'social-item-body';

      const topLine = document.createElement('div');
      topLine.className = 'social-item-top';
      const author = document.createElement('strong');
      author.className = 'social-item-author';
      author.textContent = friend.name;
      const handle = document.createElement('span');
      handle.className = 'social-item-handle';
      handle.textContent = friend.handle;
      const sep = document.createElement('span');
      sep.className = 'social-item-time';
      sep.textContent = `· ${formatOffsetLabel(item.offsetMins)}`;
      topLine.append(author, handle, sep);

      const summary = document.createElement('p');
      summary.className = 'social-item-summary';
      summary.textContent = item.summary;

      body.append(topLine, summary);

      if (item.type === 'achievement') {
        const achCard = document.createElement('div');
        achCard.className = 'social-ach-chip';
        const emb = document.createElement('span');
        emb.className = `badge-emblem is-unlocked tier--${item.badgeTier} social-ach-emblem`;
        emb.append(createBadgeIconSvg(item.badgeIcon, 14));
        const achText = document.createElement('span');
        achText.textContent = `${item.badgeTitle} · ${item.detail}`;
        achCard.append(emb, achText);
        body.append(achCard);
      } else if (item.detail) {
        const note = document.createElement('p');
        note.className = 'social-item-note';
        note.textContent = `${item.platform} · ${item.progress}% · "${item.detail}"`;
        body.append(note);
      }

      // Right actions
      const actions = document.createElement('div');
      actions.className = 'social-item-actions';

      const cheerBtn = document.createElement('button');
      cheerBtn.type = 'button';
      cheerBtn.className = `social-cheer-btn${isLiked ? ' is-liked' : ''}`;
      cheerBtn.setAttribute('aria-pressed', String(isLiked));
      cheerBtn.setAttribute('aria-label', isLiked ? `Remove cheer from ${friend.name}'s update` : `Cheer ${friend.name}'s update`);
      const countEl = document.createElement('span');
      countEl.textContent = String(likeCount);
      cheerBtn.append(createHeartIconSvg(isLiked), countEl);
      cheerBtn.addEventListener('click', () => {
        if (isLiked) {
          state.likedActivityIds = state.likedActivityIds.filter((id) => id !== item.id);
        } else {
          state.likedActivityIds.push(item.id);
        }
        saveState();
        renderApp();
      });
      actions.append(cheerBtn);

      if (!compact && item.gameTitle && !owned) {
        const trackBtn = document.createElement('button');
        trackBtn.type = 'button';
        trackBtn.className = 'btn btn-secondary btn-sm social-track-btn';
        trackBtn.textContent = 'Track';
        trackBtn.setAttribute('aria-label', `Add ${item.gameTitle} to backlog`);
        trackBtn.addEventListener('click', () => {
          state.games.unshift({
            id: `game-${Date.now()}`,
            title: item.gameTitle,
            platform: item.platform || 'PC',
            genre: item.genre || 'Adventure',
            status: 'Backlog',
            priority: 'Normal',
            progress: 0,
            hours: 0,
            rating: 0,
            coverId: 'cover-cyan',
            customCoverDataUrl: '',
            notes: `Spotted in ${friend.name}'s activity feed.`,
            checklist: [],
            sessions: [],
            completedAt: 0,
            updatedAt: Date.now()
          });
          saveState();
          renderApp();
          showToast(`Added ${item.gameTitle} to Library`);
        });
        actions.append(trackBtn);
      }

      row.append(avatarWrap, body, actions);
      list.append(row);
    });
  }

  panel.append(list);
  return panel;
}

function getReleaseCountdownInfo(rel) {
  const todayKey = getDayKey(Date.now());
  const iso = normalizeIsoDate(rel.releaseDate);
  if (!iso) {
    const released = rel.stage === 'Just Released';
    return {
      iso: '',
      stage: released ? 'Just Released' : 'Upcoming',
      badgeText: released ? 'Available' : (rel.releaseWindow || 'TBA'),
      released,
      isToday: false,
      diffDays: null
    };
  }
  const [y, m, d] = iso.split('-').map(Number);
  const [ty, tm, td] = todayKey.split('-').map(Number);
  const targetMs = new Date(y, m - 1, d).getTime();
  const todayMs = new Date(ty, tm - 1, td).getTime();
  const diffDays = Math.round((targetMs - todayMs) / 86400000);
  if (diffDays > 1) {
    return {
      iso,
      stage: 'Upcoming',
      badgeText: `In ${diffDays}d`,
      released: false,
      isToday: false,
      diffDays
    };
  }
  if (diffDays === 1) {
    return {
      iso,
      stage: 'Upcoming',
      badgeText: 'Tomorrow',
      released: false,
      isToday: false,
      diffDays: 1
    };
  }
  if (diffDays === 0) {
    return {
      iso,
      stage: 'Just Released',
      badgeText: 'Launches Today!',
      released: true,
      isToday: true,
      diffDays: 0
    };
  }
  return {
    iso,
    stage: 'Just Released',
    badgeText: 'Just Released',
    released: true,
    isToday: false,
    diffDays
  };
}

function getAllReleases() {
  const custom = (Array.isArray(state.customReleases) ? state.customReleases : []).map((rel) => {
    const info = getReleaseCountdownInfo(rel);
    return {
      ...rel,
      isCustom: true,
      stage: info.stage,
      releaseWindow: rel.releaseDate ? formatReleaseWindowFromIso(rel.releaseDate) : (rel.releaseWindow || 'TBA'),
      countdown: info
    };
  });
  const builtin = RELEASES_DATA.map((rel) => {
    const info = getReleaseCountdownInfo(rel);
    return {
      ...rel,
      isCustom: false,
      stage: info.stage,
      countdown: info
    };
  });
  return [...custom, ...builtin];
}

function promoteReleasedWishlistedTitles(options = {}) {
  if (state.preferences?.autoPromoteWishlisted === false) return [];
  if (!Array.isArray(state.promotedReleaseIds)) state.promotedReleaseIds = [];
  const all = getAllReleases();
  const promotedTitles = [];
  let changed = false;

  all.forEach((rel) => {
    if (!state.wishlistedReleaseIds.includes(rel.id)) return;
    if (!rel.countdown.released) return;
    if (state.promotedReleaseIds.includes(rel.id)) return;

    state.promotedReleaseIds.push(rel.id);
    changed = true;
    const exists = state.games.some((g) => g.title.toLowerCase() === rel.title.toLowerCase());
    if (!exists) {
      state.games.unshift({
        id: `game-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        title: rel.title,
        platform: rel.platform,
        genre: rel.genre || 'Adventure',
        status: 'Backlog',
        priority: 'High',
        progress: 0,
        hours: 0,
        rating: 0,
        coverId: rel.coverId || 'cover-cyan',
        customCoverDataUrl: '',
        notes: rel.releaseDate
          ? `Auto-promoted from Wishlist on launch day (${formatReleaseWindowFromIso(rel.releaseDate)}).`
          : 'Auto-promoted from Wishlist on launch.',
        tags: ['Launch Day'],
        shelfIds: [],
        sessions: [],
        checklist: [],
        journal: [],
        completedAt: 0,
        updatedAt: Date.now()
      });
      promotedTitles.push(rel.title);
    }
  });

  if (changed && !options.skipSave) {
    saveState({ trackChange: false, syncLabel: 'Wishlisted release promoted' });
  }
  if (options.notify && promotedTitles.length > 0) {
    const label = promotedTitles.length === 1
      ? `Launch day! "${promotedTitles[0]}" auto-promoted from Wishlist to Backlog`
      : `Launch day! Promoted ${promotedTitles.length} wishlisted games to Backlog`;
    showToast(label, 'View Library', () => {
      ui.tab = 'library';
      ui.statusFilter = 'Backlog';
      renderApp();
    });
  }
  return promotedTitles;
}

function escapeIcsText(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function exportWishlistIcs() {
  const wishlistedWithDates = getAllReleases().filter(
    (rel) => state.wishlistedReleaseIds.includes(rel.id) && normalizeIsoDate(rel.releaseDate)
  );
  if (wishlistedWithDates.length === 0) {
    showToast('Wishlist a release with a launch date before exporting .ics');
    return;
  }

  const dtStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//FM Glass//Gaming Release Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH'
  ];

  wishlistedWithDates.forEach((rel) => {
    const [y, m, d] = rel.releaseDate.split('-').map(Number);
    const startStr = `${String(y).padStart(4, '0')}${String(m).padStart(2, '0')}${String(d).padStart(2, '0')}`;
    const nextDate = new Date(y, m - 1, d + 1);
    const endStr = `${String(nextDate.getFullYear()).padStart(4, '0')}${String(nextDate.getMonth() + 1).padStart(2, '0')}${String(nextDate.getDate()).padStart(2, '0')}`;

    lines.push(
      'BEGIN:VEVENT',
      `UID:${rel.id}@fmglass.local`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART;VALUE=DATE:${startStr}`,
      `DTEND;VALUE=DATE:${endStr}`,
      `SUMMARY:${escapeIcsText(`${rel.title} Launches (${rel.platform})`)}`,
      `DESCRIPTION:${escapeIcsText(`${rel.genre} — ${rel.description || 'Tracked in FM Glass Wishlist.'}`)}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  const blob = new Blob([`${lines.join('\r\n')}\r\n`], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fm-glass-wishlist-launches.ics';
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Exported ${wishlistedWithDates.length} launch ${wishlistedWithDates.length === 1 ? 'date' : 'dates'} to .ics`);
}

function openReleaseModal(rel = null) {
  const isEdit = Boolean(rel);
  document.getElementById('releaseModalTitle').textContent = isEdit ? 'Edit Release' : 'Add Upcoming Release';
  document.getElementById('releaseIdInput').value = isEdit ? rel.id : '';
  document.getElementById('releaseTitleInput').value = isEdit ? rel.title : '';
  document.getElementById('releasePlatformInput').value = isEdit ? rel.platform : (state.profile.platform || 'PS5');
  document.getElementById('releaseGenreInput').value = isEdit ? rel.genre : '';
  document.getElementById('releaseDateInput').value = isEdit ? (rel.releaseDate || '') : '';
  document.getElementById('releaseCoverInput').value = isEdit ? (rel.coverId || 'cover-cyan') : 'cover-cyan';
  document.getElementById('releaseDescInput').value = isEdit ? (rel.description || '') : '';
  document.getElementById('releaseTitleError').hidden = true;
  openModal('releaseModalBackdrop');
  setTimeout(() => document.getElementById('releaseTitleInput')?.focus(), 40);
}

function renderNewReleasesView() {
  const toolbar = document.createElement('div');
  toolbar.className = 'releases-toolbar';

  const leftBtns = document.createElement('div');
  leftBtns.className = 'releases-toolbar-actions';

  const addReleaseBtn = document.createElement('button');
  addReleaseBtn.type = 'button';
  addReleaseBtn.className = 'btn btn-primary btn-sm';
  addReleaseBtn.id = 'addReleaseBtn';
  addReleaseBtn.textContent = '+ Add Release';
  addReleaseBtn.addEventListener('click', () => openReleaseModal(null));

  const exportIcsBtn = document.createElement('button');
  exportIcsBtn.type = 'button';
  exportIcsBtn.className = 'btn btn-secondary btn-sm';
  exportIcsBtn.id = 'exportWishlistIcsBtn';
  exportIcsBtn.textContent = 'Export Wishlist .ics';
  exportIcsBtn.addEventListener('click', exportWishlistIcs);

  leftBtns.append(addReleaseBtn, exportIcsBtn);

  const promoteLabel = document.createElement('label');
  promoteLabel.className = 'auto-promote-toggle';
  const promoteCheck = document.createElement('input');
  promoteCheck.type = 'checkbox';
  promoteCheck.id = 'autoPromoteToggle';
  promoteCheck.checked = state.preferences?.autoPromoteWishlisted !== false;
  promoteCheck.addEventListener('change', () => {
    state.preferences.autoPromoteWishlisted = promoteCheck.checked;
    if (promoteCheck.checked) {
      const promoted = promoteReleasedWishlistedTitles({ notify: true, skipSave: true });
      saveState({ trackChange: false });
      if (promoted.length === 0) showToast('Auto-promote on launch day enabled');
      renderApp();
    } else {
      saveState({ trackChange: false });
      showToast('Auto-promote on launch day paused');
    }
  });
  const promoteCopy = document.createElement('span');
  promoteCopy.textContent = 'Auto-promote wishlisted on launch day';
  promoteLabel.append(promoteCheck, promoteCopy);

  toolbar.append(leftBtns, promoteLabel);

  const q = ui.search.trim().toLowerCase();
  const list = getAllReleases().filter((rel) => {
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
      toolbar,
      buildEmptyState(
        'No releases match',
        'Try another filter or add a custom upcoming title with its launch date.',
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
    const countdownChip = document.createElement('span');
    countdownChip.className = `release-countdown-chip${rel.countdown.isToday ? ' is-today' : rel.countdown.released ? ' is-released' : ''}`;
    countdownChip.textContent = rel.countdown.badgeText;
    scrim.append(scrimText, countdownChip);
    thumb.append(scrim);

    const body = document.createElement('div');
    body.className = 'media-body';
    const meta = document.createElement('p');
    meta.className = 'card-meta';
    meta.textContent = `${rel.platform} · ${rel.genre}${rel.isCustom ? ' · Custom' : ''}`;
    const title = document.createElement('h2');
    title.className = 'media-title';
    title.textContent = rel.title;
    const desc = document.createElement('p');
    desc.className = 'media-desc';
    desc.textContent = rel.description || 'Tracked upcoming launch.';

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
        const promoted = promoteReleasedWishlistedTitles({ notify: true, skipSave: true });
        if (!promoted.includes(rel.title)) {
          showToast(`Added ${rel.title} to wishlist`);
        }
      }
      saveState({ trackChange: false });
      renderApp();
    });

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn-secondary btn-sm';
    addBtn.disabled = alreadyOwned;
    addBtn.textContent = alreadyOwned ? 'In Library' : 'Add to Library';
    addBtn.addEventListener('click', () => {
      if (alreadyOwned) return;
      pushUndoSnapshot(`Add ${rel.title} from Releases`);
      if (!state.promotedReleaseIds.includes(rel.id)) {
        state.promotedReleaseIds.push(rel.id);
      }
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
        tags: [],
        shelfIds: [],
        sessions: [],
        checklist: [],
        journal: [],
        completedAt: 0,
        updatedAt: Date.now()
      });
      saveState();
      renderApp();
      showUndoToast(`Added ${rel.title} to Library`);
    });

    footer.append(wishBtn, addBtn);

    if (rel.isCustom) {
      const inlineActions = document.createElement('div');
      inlineActions.className = 'card-actions-inline';

      const editRelBtn = document.createElement('button');
      editRelBtn.type = 'button';
      editRelBtn.className = 'icon-btn icon-btn--sm';
      editRelBtn.title = 'Edit custom release';
      editRelBtn.setAttribute('aria-label', `Edit ${rel.title}`);
      editRelBtn.append(createIconSvg('edit'));
      editRelBtn.addEventListener('click', () => openReleaseModal(rel));

      const delRelBtn = document.createElement('button');
      delRelBtn.type = 'button';
      delRelBtn.className = 'icon-btn icon-btn--sm icon-btn--danger';
      delRelBtn.title = 'Delete custom release';
      delRelBtn.setAttribute('aria-label', `Delete ${rel.title}`);
      delRelBtn.append(createIconSvg('trash'));
      delRelBtn.addEventListener('click', () => {
        state.customReleases = (state.customReleases || []).filter((item) => item.id !== rel.id);
        state.wishlistedReleaseIds = state.wishlistedReleaseIds.filter((id) => id !== rel.id);
        saveState({ trackChange: false });
        renderApp();
        showToast(`Removed ${rel.title} from releases`);
      });

      inlineActions.append(editRelBtn, delRelBtn);
      footer.append(inlineActions);
    }

    body.append(meta, title, desc, footer);
    card.append(thumb, body);
    grid.append(card);
  });

  dom.contentArea.replaceChildren(toolbar, grid);
}

// ---------- Stats & Analytics View ----------

function getDayKey(ts) {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getAllSessions() {
  const list = [];
  state.games.forEach((g) => {
    (g.sessions || []).forEach((s) => list.push({ ...s, gameTitle: g.title, platform: g.platform }));
  });
  return list;
}

function computeStreaks(sessions) {
  const daysSet = new Set(sessions.map((s) => getDayKey(s.createdAt)));
  if (daysSet.size === 0) return { current: 0, longest: 0 };

  let current = 0;
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);
  if (!daysSet.has(getDayKey(cursor.getTime()))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (daysSet.has(getDayKey(cursor.getTime()))) {
    current += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const sortedDays = [...daysSet].sort();
  let longest = 1;
  let run = 1;
  for (let i = 1; i < sortedDays.length; i += 1) {
    const prev = new Date(`${sortedDays[i - 1]}T12:00:00`);
    const next = new Date(`${sortedDays[i]}T12:00:00`);
    const diffDays = Math.round((next - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      run += 1;
      if (run > longest) longest = run;
    } else {
      run = 1;
    }
  }
  return { current, longest };
}

function formatMinutesGoalLabel(mins) {
  const safe = Math.max(0, Math.round(Number(mins) || 0));
  if (safe < 60) return `${safe}m`;
  const h = Math.floor(safe / 60);
  const m = safe % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

function computeDailyGoalStreak(sessions, dailyMinutes) {
  const targetMins = Math.max(15, Math.min(720, Math.round(Number(dailyMinutes) || 60)));
  const dayMinutes = new Map();
  (sessions || []).forEach((s) => {
    const key = getDayKey(s.createdAt);
    const mins = Math.round(Number(s.hours || 0) * 60);
    dayMinutes.set(key, (dayMinutes.get(key) || 0) + mins);
  });

  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const todayKey = getDayKey(today.getTime());
  const todayMinutes = dayMinutes.get(todayKey) || 0;
  const todayMet = todayMinutes >= targetMins;
  const todayPct = Math.min(100, (todayMinutes / targetMins) * 100);
  const remainingMinutes = Math.max(0, targetMins - todayMinutes);

  const metDays = new Set();
  dayMinutes.forEach((mins, key) => {
    if (mins >= targetMins) metDays.add(key);
  });

  let current = 0;
  const cursor = new Date(today);
  if (!todayMet) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (metDays.has(getDayKey(cursor.getTime()))) {
    current += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  const sortedMetDays = [...metDays].sort();
  let longest = sortedMetDays.length > 0 ? 1 : 0;
  let run = 1;
  for (let i = 1; i < sortedMetDays.length; i += 1) {
    const prev = new Date(`${sortedMetDays[i - 1]}T12:00:00`);
    const next = new Date(`${sortedMetDays[i]}T12:00:00`);
    const diffDays = Math.round((next - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      run += 1;
      if (run > longest) longest = run;
    } else {
      run = 1;
    }
  }

  const last7 = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = getDayKey(d.getTime());
    const mins = dayMinutes.get(key) || 0;
    last7.push({
      key,
      shortDay: d.toLocaleDateString(undefined, { weekday: 'narrow' }),
      dayLabel: d.toLocaleDateString(undefined, { weekday: 'short' }),
      dateLabel: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      minutes: mins,
      hours: Math.round((mins / 60) * 10) / 10,
      pct: Math.min(100, (mins / targetMins) * 100),
      met: mins >= targetMins,
      isToday: i === 0
    });
  }

  return {
    dailyMinutes: targetMins,
    todayMinutes,
    todayHours: Math.round((todayMinutes / 60) * 10) / 10,
    todayPct,
    todayMet,
    remainingMinutes,
    current,
    longest,
    atRisk: !todayMet && current > 0,
    last7
  };
}

function createFlameIconSvg(size = 18) {
  return makeSvgElement(size, size, '0 0 24 24', (svg, ns) => {
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute(
      'd',
      'M12.5 2.2c.4 2.5-.7 4.6-2.4 6.2-.5-1.1-.8-2.2-.8-3.4-2.5 2-4.3 5.1-4.3 8.4A7 7 0 0 0 12 20.5a7 7 0 0 0 7-7.1c0-3.8-2.2-7.4-6.5-11.2zm-.5 15.8a3.2 3.2 0 0 1-3.2-3.2c0-1.4.8-2.8 2.1-3.8.2 1.2.9 2.1 1.7 2.8.8.7 1.4 1.5 1.4 2.4a2 2 0 0 1-2 1.8z'
    );
    svg.append(path);
  });
}

function getDailyGoalMinutes() {
  return Math.max(15, Math.min(720, Math.round(Number(state.preferences?.goals?.dailyMinutes) || 60)));
}

function adjustDailyGoalMinutes(delta) {
  const next = Math.max(15, Math.min(720, getDailyGoalMinutes() + delta));
  state.preferences.goals.dailyMinutes = next;
  saveState();
  renderDailyStreakWidget();
  if (ui.tab === 'stats') renderStatsView();
  showToast(`Daily goal set to ${formatMinutesGoalLabel(next)}`);
}

function jumpToDailyStreak() {
  ui.tab = 'stats';
  ui.statsSubView = 'overview';
  closeMobileSidebar();
  closeAllModals();
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('dailyStreakPanel');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

function renderDailyStreakWidget() {
  const host = dom.dailyStreakWidget;
  if (!host) return;
  const show = ui.tab === 'games';
  host.hidden = !show;
  if (!show) return;

  const streak = computeDailyGoalStreak(getAllSessions(), getDailyGoalMinutes());
  const stateClass = streak.todayMet
    ? 'is-met'
    : streak.atRisk
      ? 'is-at-risk'
      : 'is-idle';

  host.className = `daily-streak-strip ${stateClass}`;

  const left = document.createElement('div');
  left.className = 'streak-strip-left';

  const emblem = document.createElement('span');
  emblem.className = `streak-flame-badge ${stateClass}`;
  emblem.append(createFlameIconSvg(18));

  const copy = document.createElement('div');
  copy.className = 'streak-strip-copy';

  const titleRow = document.createElement('div');
  titleRow.className = 'streak-strip-title-row';

  const strong = document.createElement('strong');
  strong.textContent = streak.current === 1 ? '1-day streak' : `${streak.current}-day streak`;

  const pill = document.createElement('span');
  pill.className = `streak-status-pill ${stateClass}`;
  pill.textContent = streak.todayMet
    ? 'Goal hit'
    : streak.atRisk
      ? `${formatMinutesGoalLabel(streak.remainingMinutes)} left`
      : 'Start today';

  titleRow.append(strong, pill);

  const sub = document.createElement('span');
  sub.className = 'streak-strip-sub';
  sub.textContent = `${formatMinutesGoalLabel(streak.todayMinutes)} / ${formatMinutesGoalLabel(streak.dailyMinutes)} today · Best ${streak.longest}d`;

  copy.append(titleRow, sub);
  left.append(emblem, copy);

  const mid = document.createElement('div');
  mid.className = 'streak-day-dots';
  mid.setAttribute('aria-label', 'Last 7 days goal progress');
  streak.last7.forEach((d) => {
    const dot = document.createElement('span');
    dot.className = `streak-dot${d.met ? ' is-met' : ''}${d.isToday ? ' is-today' : ''}`;
    dot.title = `${d.dayLabel}, ${d.dateLabel}: ${formatMinutesGoalLabel(d.minutes)} / ${formatMinutesGoalLabel(streak.dailyMinutes)}${d.met ? ' (Goal met)' : ''}`;
    dot.textContent = d.shortDay;
    mid.append(dot);
  });

  const right = document.createElement('div');
  right.className = 'streak-strip-right';

  const barWrap = document.createElement('div');
  barWrap.className = 'streak-mini-bar';
  barWrap.setAttribute('aria-hidden', 'true');
  const barFill = document.createElement('span');
  barFill.className = 'streak-mini-bar-fill';
  barFill.style.width = `${Math.round(streak.todayPct)}%`;
  barWrap.append(barFill);

  const viewBtn = document.createElement('button');
  viewBtn.type = 'button';
  viewBtn.className = 'btn btn-secondary btn-sm streak-details-btn';
  viewBtn.textContent = 'Goal';
  viewBtn.setAttribute('aria-label', 'Open daily playtime goal streak in Stats');
  viewBtn.addEventListener('click', jumpToDailyStreak);

  right.append(barWrap, viewBtn);
  host.replaceChildren(left, mid, right);
}

function buildDailyStreakPanel(streak) {
  const stateClass = streak.todayMet
    ? 'is-met'
    : streak.atRisk
      ? 'is-at-risk'
      : 'is-idle';

  const panel = document.createElement('section');
  panel.className = `stats-panel daily-streak-panel ${stateClass}`;
  panel.id = 'dailyStreakPanel';
  panel.setAttribute('aria-label', 'Daily playtime goal streak tracker');

  const head = document.createElement('div');
  head.className = 'stats-panel-head';

  const titleWrap = document.createElement('div');
  titleWrap.className = 'achievements-title-wrap';
  const h2 = document.createElement('h2');
  h2.textContent = 'Daily Goal Streak';
  const meta = document.createElement('span');
  meta.className = 'stats-panel-meta';
  meta.textContent = streak.todayMet
    ? `Daily target met (${formatMinutesGoalLabel(streak.todayMinutes)} logged today) · Best streak: ${streak.longest}d`
    : streak.atRisk
      ? `Log ${formatMinutesGoalLabel(streak.remainingMinutes)} more today to protect your ${streak.current}-day streak`
      : `Log ${formatMinutesGoalLabel(streak.dailyMinutes)} today to start a new streak · Best: ${streak.longest}d`;
  titleWrap.append(h2, meta);

  const statusPill = document.createElement('span');
  statusPill.className = `streak-status-pill ${stateClass}`;
  statusPill.textContent = streak.todayMet
    ? 'Goal Hit Today'
    : streak.atRisk
      ? 'Streak At Risk'
      : 'Ready to Start';

  head.append(titleWrap, statusPill);

  const body = document.createElement('div');
  body.className = 'streak-panel-body';

  // Left: Flame hero + Today ring
  const hero = document.createElement('div');
  hero.className = 'streak-hero-cluster';

  const ringBox = document.createElement('div');
  ringBox.className = 'streak-ring-box';
  ringBox.append(
    createProgressRingSvg({
      size: 98,
      strokeWidth: 9,
      pct: streak.todayPct,
      colorVar: streak.todayMet ? 'var(--goal-complete-ring)' : 'var(--streak-accent)',
      label: streak.todayMet ? '✓' : `${Math.round(streak.todayPct)}%`,
      subLabel: 'today',
      ariaLabel: `Today's daily goal: ${formatMinutesGoalLabel(streak.todayMinutes)} of ${formatMinutesGoalLabel(streak.dailyMinutes)}`
    })
  );

  const heroCopy = document.createElement('div');
  heroCopy.className = 'streak-hero-copy';

  const countLine = document.createElement('div');
  countLine.className = 'streak-count-line';
  const flame = document.createElement('span');
  flame.className = `streak-flame-badge streak-flame-badge--lg ${stateClass}`;
  flame.append(createFlameIconSvg(20));
  const countVal = document.createElement('span');
  countVal.className = 'streak-count-number';
  countVal.textContent = String(streak.current);
  const countUnit = document.createElement('span');
  countUnit.className = 'streak-count-unit';
  countUnit.textContent = streak.current === 1 ? 'day' : 'days';
  countLine.append(flame, countVal, countUnit);

  const todayText = document.createElement('p');
  todayText.className = 'streak-today-detail';
  todayText.textContent = `${formatMinutesGoalLabel(streak.todayMinutes)} / ${formatMinutesGoalLabel(streak.dailyMinutes)} logged today`;

  const stepper = document.createElement('div');
  stepper.className = 'goal-stepper';
  const minusBtn = document.createElement('button');
  minusBtn.type = 'button';
  minusBtn.className = 'goal-step-btn';
  minusBtn.textContent = '−15m';
  minusBtn.setAttribute('aria-label', 'Decrease daily playtime goal by 15 minutes');
  minusBtn.addEventListener('click', () => adjustDailyGoalMinutes(-15));

  const targetLbl = document.createElement('span');
  targetLbl.className = 'goal-step-label';
  targetLbl.textContent = `${formatMinutesGoalLabel(streak.dailyMinutes)}/day`;

  const plusBtn = document.createElement('button');
  plusBtn.type = 'button';
  plusBtn.className = 'goal-step-btn';
  plusBtn.textContent = '+15m';
  plusBtn.setAttribute('aria-label', 'Increase daily playtime goal by 15 minutes');
  plusBtn.addEventListener('click', () => adjustDailyGoalMinutes(15));

  stepper.append(minusBtn, targetLbl, plusBtn);
  heroCopy.append(countLine, todayText, stepper);
  hero.append(ringBox, heroCopy);

  // Right: 7-day visual streak tracker
  const weekGrid = document.createElement('div');
  weekGrid.className = 'streak-week-grid';
  weekGrid.setAttribute('aria-label', 'Last 7 days daily goal history');

  streak.last7.forEach((day) => {
    const col = document.createElement('div');
    col.className = `streak-day-col${day.met ? ' is-met' : ''}${day.isToday ? ' is-today' : ''}`;
    col.title = `${day.dayLabel}, ${day.dateLabel}: ${formatMinutesGoalLabel(day.minutes)} / ${formatMinutesGoalLabel(streak.dailyMinutes)}${day.met ? ' (Goal met)' : ''}`;

    const amt = document.createElement('span');
    amt.className = 'streak-day-amt';
    amt.textContent = day.minutes > 0 ? formatMinutesGoalLabel(day.minutes) : '—';

    const track = document.createElement('div');
    track.className = 'streak-day-track';
    const fill = document.createElement('span');
    fill.className = 'streak-day-fill';
    fill.style.height = `${day.minutes > 0 ? Math.max(12, Math.round(day.pct)) : 0}%`;
    track.append(fill);

    const lbl = document.createElement('span');
    lbl.className = 'streak-day-lbl';
    lbl.textContent = day.isToday ? 'Today' : day.dayLabel;

    col.append(amt, track, lbl);
    weekGrid.append(col);
  });

  body.append(hero, weekGrid);
  panel.append(head, body);
  return panel;
}

function buildActivityChartSvg(sessions) {
  const days = [];
  const totals = new Map();
  sessions.forEach((s) => {
    const key = getDayKey(s.createdAt);
    totals.set(key, Math.round(((totals.get(key) || 0) + Number(s.hours || 0)) * 10) / 10);
  });

  const today = new Date();
  today.setHours(12, 0, 0, 0);
  for (let i = 13; i >= 0; i -= 1) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = getDayKey(d.getTime());
    days.push({
      key,
      label: d.toLocaleDateString(undefined, { month: 'numeric', day: 'numeric' }),
      hours: totals.get(key) || 0
    });
  }

  const maxHours = Math.max(2, ...days.map((d) => d.hours));
  const width = 640;
  const height = 190;
  const padX = 24;
  const padTop = 24;
  const padBottom = 34;
  const plotW = width - padX * 2;
  const plotH = height - padTop - padBottom;
  const slotW = plotW / days.length;
  const barW = Math.max(16, slotW - 12);
  const gradId = `actGrad_${Math.random().toString(36).slice(2, 7)}`;

  const svg = makeSvgElement(width, height, `0 0 ${width} ${height}`, (el, ns) => {
    el.classList.add('activity-svg');
    el.removeAttribute('aria-hidden');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Hours logged over the last 14 days');

    const defs = document.createElementNS(ns, 'defs');
    const grad = document.createElementNS(ns, 'linearGradient');
    grad.setAttribute('id', gradId);
    grad.setAttribute('x1', '0');
    grad.setAttribute('y1', '0');
    grad.setAttribute('x2', '0');
    grad.setAttribute('y2', '1');
    const s1 = document.createElementNS(ns, 'stop');
    s1.setAttribute('offset', '0%');
    s1.setAttribute('stop-color', 'var(--range-2)');
    const s2 = document.createElementNS(ns, 'stop');
    s2.setAttribute('offset', '100%');
    s2.setAttribute('stop-color', 'var(--range-1)');
    grad.append(s1, s2);
    defs.append(grad);
    el.append(defs);

    const baseLine = document.createElementNS(ns, 'line');
    baseLine.setAttribute('x1', String(padX));
    baseLine.setAttribute('y1', String(padTop + plotH));
    baseLine.setAttribute('x2', String(width - padX));
    baseLine.setAttribute('y2', String(padTop + plotH));
    baseLine.setAttribute('stroke', 'var(--hairline)');
    baseLine.setAttribute('stroke-width', '1');
    el.append(baseLine);

    days.forEach((day, idx) => {
      const x = padX + idx * slotW + (slotW - barW) / 2;
      const barH = day.hours > 0 ? Math.max(8, (day.hours / maxHours) * plotH) : 4;
      const y = padTop + plotH - barH;

      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', x.toFixed(1));
      rect.setAttribute('y', y.toFixed(1));
      rect.setAttribute('width', barW.toFixed(1));
      rect.setAttribute('height', barH.toFixed(1));
      rect.setAttribute('rx', '6');
      rect.setAttribute('fill', day.hours > 0 ? `url(#${gradId})` : 'var(--range-track)');

      const tip = document.createElementNS(ns, 'title');
      tip.textContent = `${day.label}: ${formatHoursLabel(day.hours)}`;
      rect.append(tip);
      el.append(rect);

      if (day.hours > 0) {
        const valText = document.createElementNS(ns, 'text');
        valText.setAttribute('x', (x + barW / 2).toFixed(1));
        valText.setAttribute('y', (y - 6).toFixed(1));
        valText.setAttribute('text-anchor', 'middle');
        valText.setAttribute('font-size', '11');
        valText.setAttribute('font-weight', '600');
        valText.setAttribute('fill', 'var(--ink-primary)');
        valText.textContent = formatHoursLabel(day.hours);
        el.append(valText);
      }

      if (idx % 2 === 1) {
        const lbl = document.createElementNS(ns, 'text');
        lbl.setAttribute('x', (x + barW / 2).toFixed(1));
        lbl.setAttribute('y', String(height - 10));
        lbl.setAttribute('text-anchor', 'middle');
        lbl.setAttribute('font-size', '11');
        lbl.setAttribute('fill', 'var(--ink-muted)');
        lbl.textContent = day.label;
        el.append(lbl);
      }
    });
  });

  return svg;
}

function renderStatsView() {
  const sessions = getAllSessions();
  if (ui.statsSubView === 'heatmap') {
    renderStatsHeatmapView(sessions);
    return;
  }
  if (ui.statsSubView === 'replay') {
    renderStatsReplayView(sessions);
    return;
  }

  const goalStreak = computeDailyGoalStreak(sessions, getDailyGoalMinutes());
  const now = new Date();
  const curMonth = now.getMonth();
  const curYear = now.getFullYear();

  const monthHours = Math.round(
    sessions
      .filter((s) => {
        const d = new Date(s.createdAt);
        return d.getMonth() === curMonth && d.getFullYear() === curYear;
      })
      .reduce((sum, s) => sum + Number(s.hours || 0), 0) * 10
  ) / 10;

  const monthCompleted = state.games.filter((g) => {
    if (g.status !== 'Completed') return false;
    const ts = g.completedAt || g.updatedAt;
    if (!ts) return false;
    const d = new Date(ts);
    return d.getMonth() === curMonth && d.getFullYear() === curYear;
  }).length;

  const totalHours = state.games.reduce((sum, g) => sum + Number(g.hours || 0), 0);
  const ratedGames = state.games.filter((g) => g.rating > 0);
  const avgRating = ratedGames.length
    ? (ratedGames.reduce((sum, g) => sum + g.rating, 0) / ratedGames.length).toFixed(1)
    : '—';

  const wrap = document.createElement('div');
  wrap.className = 'stats-dashboard';

  // KPI Strip
  const kpi = document.createElement('section');
  kpi.className = 'stats-kpi-grid';
  [
    [formatHoursLabel(totalHours), 'Total Hours'],
    [`${goalStreak.current}d`, 'Goal Streak'],
    [`${goalStreak.longest}d`, 'Best Streak'],
    [avgRating === '—' ? '—' : `★ ${avgRating}`, 'Avg Rating']
  ].forEach(([val, lbl]) => {
    const item = document.createElement('div');
    item.className = 'stat-item';
    const v = document.createElement('span');
    v.className = 'stat-value';
    v.textContent = val;
    const l = document.createElement('span');
    l.className = 'stat-label';
    l.textContent = lbl;
    item.append(v, l);
    kpi.append(item);
  });
  wrap.append(kpi);

  // Daily Goal Streak Counter Panel
  wrap.append(buildDailyStreakPanel(goalStreak));

  // Monthly Goals Panel (Interactive Progress Rings)
  const gStats = getMonthlyGoalStats();
  const goalsPanel = document.createElement('section');
  goalsPanel.className = 'stats-panel monthly-goals-panel';
  goalsPanel.id = 'monthlyGoalsPanel';

  const goalsHead = document.createElement('div');
  goalsHead.className = 'stats-panel-head';
  const gTitleWrap = document.createElement('div');
  gTitleWrap.className = 'achievements-title-wrap';
  const gTitle = document.createElement('h2');
  gTitle.textContent = `${gStats.monthName} Goals`;
  const gMeta = document.createElement('span');
  gMeta.className = 'stats-panel-meta';
  gMeta.textContent = gStats.daysLeft === 1
    ? '1 day left this month · Hover rings for pace'
    : `${gStats.daysLeft} days left this month · Hover rings for pace`;
  gTitleWrap.append(gTitle, gMeta);

  const editGoalsBtn = document.createElement('button');
  editGoalsBtn.type = 'button';
  editGoalsBtn.className = 'btn btn-secondary btn-sm';
  editGoalsBtn.textContent = ui.editingGoals ? 'Close' : 'Edit Goals';
  editGoalsBtn.addEventListener('click', () => {
    ui.editingGoals = !ui.editingGoals;
    renderStatsView();
  });
  goalsHead.append(gTitleWrap, editGoalsBtn);

  const ringsGrid = document.createElement('div');
  ringsGrid.className = 'goal-rings-grid';

  function buildGoalRingCard(cfg) {
    const reached = cfg.pct >= 100;
    const card = document.createElement('article');
    card.className = `goal-ring-card${reached ? ' is-reached' : ''}`;
    card.tabIndex = 0;

    const ringWrap = document.createElement('div');
    ringWrap.className = 'goal-ring-visual';
    const svg = createProgressRingSvg({
      size: 112,
      strokeWidth: 10,
      pct: cfg.pct,
      colorVar: cfg.colorVar,
      label: reached ? '✓' : `${Math.round(cfg.pct)}%`,
      subLabel: reached ? 'Done!' : cfg.centerSub,
      ariaLabel: `${cfg.title}: ${cfg.numbers}, ${Math.round(cfg.pct)}% complete`
    });
    const centerVal = svg.querySelector('.goal-ring-val');
    const centerSub = svg.querySelector('.goal-ring-sub');
    const defaultVal = reached ? '✓' : `${Math.round(cfg.pct)}%`;
    const defaultSub = reached ? 'Done!' : cfg.centerSub;

    const showHover = () => {
      card.classList.add('is-focused');
      if (centerVal) centerVal.textContent = cfg.hoverVal;
      if (centerSub) centerSub.textContent = cfg.hoverSub;
    };
    const clearHover = () => {
      card.classList.remove('is-focused');
      if (centerVal) centerVal.textContent = defaultVal;
      if (centerSub) centerSub.textContent = defaultSub;
    };

    card.addEventListener('pointerenter', showHover);
    card.addEventListener('pointerleave', clearHover);
    card.addEventListener('focus', showHover);
    card.addEventListener('blur', clearHover);
    ringWrap.append(svg);

    const copy = document.createElement('div');
    copy.className = 'goal-ring-copy';
    const titleEl = document.createElement('h3');
    titleEl.className = 'goal-ring-title';
    titleEl.textContent = cfg.title;
    const numsEl = document.createElement('p');
    numsEl.className = 'goal-ring-numbers';
    numsEl.textContent = cfg.numbers;
    const paceEl = document.createElement('p');
    paceEl.className = `goal-ring-pace${reached ? ' is-reached' : ''}`;
    paceEl.textContent = cfg.paceText;

    const stepper = document.createElement('div');
    stepper.className = 'goal-stepper';
    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'goal-step-btn';
    minusBtn.textContent = cfg.decLabel;
    minusBtn.setAttribute('aria-label', cfg.decAria);
    minusBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      cfg.onAdjust(-cfg.step);
    });

    const targetLbl = document.createElement('span');
    targetLbl.className = 'goal-step-label';
    targetLbl.textContent = `Target: ${cfg.targetText}`;

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'goal-step-btn';
    plusBtn.textContent = cfg.incLabel;
    plusBtn.setAttribute('aria-label', cfg.incAria);
    plusBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      cfg.onAdjust(cfg.step);
    });

    stepper.append(minusBtn, targetLbl, plusBtn);
    copy.append(titleEl, numsEl, paceEl, stepper);
    card.append(ringWrap, copy);
    return card;
  }

  ringsGrid.append(
    buildGoalRingCard({
      title: 'Monthly Playtime',
      numbers: `${formatHoursLabel(gStats.monthHours)} / ${gStats.hoursTarget}h logged`,
      pct: gStats.hoursPct,
      colorVar: 'var(--range-2)',
      centerSub: 'of target',
      hoverVal: gStats.hoursLeft > 0 ? `${formatHoursLabel(gStats.hoursLeft)}` : '✓',
      hoverSub: gStats.hoursLeft > 0 ? 'remaining' : 'Goal hit!',
      paceText: gStats.hoursLeft > 0
        ? `${formatHoursLabel(gStats.hoursLeft)} left · ~${formatHoursLabel(gStats.dailyPace)}/day pace`
        : 'Monthly playtime target reached!',
      step: 5,
      decLabel: '−5h',
      incLabel: '+5h',
      decAria: 'Decrease monthly hours goal by 5 hours',
      incAria: 'Increase monthly hours goal by 5 hours',
      targetText: `${gStats.hoursTarget}h`,
      onAdjust: (delta) => {
        state.preferences.goals.monthlyHours = Math.max(1, Math.min(500, gStats.hoursTarget + delta));
        saveState();
        renderSidebar();
        renderStatsView();
      }
    }),
    buildGoalRingCard({
      title: 'Completed Games',
      numbers: `${gStats.monthCompleted} / ${gStats.completedTarget} completed`,
      pct: gStats.completedPct,
      colorVar: 'var(--goal-complete-ring)',
      centerSub: 'of target',
      hoverVal: gStats.completedLeft > 0 ? String(gStats.completedLeft) : '✓',
      hoverSub: gStats.completedLeft > 0 ? 'to finish' : 'Goal hit!',
      paceText: gStats.completedLeft > 0
        ? `${gStats.completedLeft} ${gStats.completedLeft === 1 ? 'game' : 'games'} left to hit your target`
        : 'Monthly completion target reached!',
      step: 1,
      decLabel: '−1',
      incLabel: '+1',
      decAria: 'Decrease monthly completed games goal by 1',
      incAria: 'Increase monthly completed games goal by 1',
      targetText: `${gStats.completedTarget} ${gStats.completedTarget === 1 ? 'game' : 'games'}`,
      onAdjust: (delta) => {
        state.preferences.goals.monthlyCompleted = Math.max(1, Math.min(100, gStats.completedTarget + delta));
        saveState();
        renderSidebar();
        renderStatsView();
      }
    })
  );

  goalsPanel.append(goalsHead, ringsGrid);

  if (ui.editingGoals) {
    const form = document.createElement('form');
    form.className = 'goals-edit-form';
    const hLabel = document.createElement('label');
    hLabel.textContent = 'Monthly Hours Goal';
    const hInput = document.createElement('input');
    hInput.type = 'number';
    hInput.min = '1';
    hInput.max = '500';
    hInput.value = String(gStats.hoursTarget);
    hLabel.append(hInput);

    const cLabel = document.createElement('label');
    cLabel.textContent = 'Completed Games Goal';
    const cInput = document.createElement('input');
    cInput.type = 'number';
    cInput.min = '1';
    cInput.max = '100';
    cInput.value = String(gStats.completedTarget);
    cLabel.append(cInput);

    const saveBtn = document.createElement('button');
    saveBtn.type = 'submit';
    saveBtn.className = 'btn btn-primary btn-sm';
    saveBtn.textContent = 'Save Goals';

    form.append(hLabel, cLabel, saveBtn);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      state.preferences.goals.monthlyHours = Math.max(1, Math.min(500, Math.round(Number(hInput.value) || 25)));
      state.preferences.goals.monthlyCompleted = Math.max(1, Math.min(100, Math.round(Number(cInput.value) || 2)));
      ui.editingGoals = false;
      saveState();
      renderSidebar();
      renderStatsView();
      showToast('Monthly goals updated');
    });
    goalsPanel.append(form);
  }
  wrap.append(goalsPanel);

  // 14-Day Activity Chart
  const chartPanel = document.createElement('section');
  chartPanel.className = 'stats-panel';
  const cHead = document.createElement('div');
  cHead.className = 'stats-panel-head';
  const cTitle = document.createElement('h2');
  cTitle.textContent = '14-Day Play Activity';
  const cMeta = document.createElement('span');
  cMeta.className = 'stats-panel-meta';
  cMeta.textContent = `${sessions.length} total sessions logged`;
  cHead.append(cTitle, cMeta);
  const chartWrap = document.createElement('div');
  chartWrap.className = 'activity-chart-wrap';
  chartWrap.append(buildActivityChartSvg(sessions));
  chartPanel.append(cHead, chartWrap);
  wrap.append(chartPanel);

  // 3-Month Weekly Playtime Heatmap (GitHub-style)
  wrap.append(buildPlaytimeHeatmapPanel(sessions));

  // D3 Platform Hours Breakdown (Donut + Horizontal Bar)
  wrap.append(buildPlatformD3Panel());

  // Library Status Mix (Compact Full-Width Strip)
  const statusPanel = document.createElement('section');
  statusPanel.className = 'stats-panel';
  const sHead = document.createElement('div');
  sHead.className = 'stats-panel-head';
  const sTitle = document.createElement('h2');
  sTitle.textContent = 'Library Status Mix';
  const sMeta = document.createElement('span');
  sMeta.className = 'stats-panel-meta';
  sMeta.textContent = `${state.games.length} total`;
  sHead.append(sTitle, sMeta);

  const stacked = document.createElement('div');
  stacked.className = 'status-stacked-bar';
  const legend = document.createElement('div');
  legend.className = 'status-legend status-legend--wide';
  const statusDefs = [
    ['Playing', 'status-seg--playing'],
    ['Completed', 'status-seg--completed'],
    ['Paused', 'status-seg--paused'],
    ['Backlog', 'status-seg--backlog']
  ];
  const denom = Math.max(1, state.games.length);
  statusDefs.forEach(([status, cls]) => {
    const cnt = state.games.filter((g) => g.status === status).length;
    if (cnt > 0) {
      const seg = document.createElement('div');
      seg.className = `status-seg ${cls}`;
      seg.style.width = `${(cnt / denom) * 100}%`;
      seg.title = `${status}: ${cnt}`;
      stacked.append(seg);
    }
    const li = document.createElement('div');
    li.className = 'legend-item';
    const ll = document.createElement('span');
    ll.className = 'legend-label';
    const sw = document.createElement('span');
    sw.className = `legend-swatch ${cls}`;
    ll.append(sw, document.createTextNode(status));
    const lv = document.createElement('strong');
    lv.textContent = String(cnt);
    li.append(ll, lv);
    legend.append(li);
  });
  statusPanel.append(sHead, stacked, legend);
  wrap.append(statusPanel);

  // Top Genres + Top Rated Games
  const bottomGrid = document.createElement('div');
  bottomGrid.className = 'stats-grid-two';

  const genrePanel = document.createElement('section');
  genrePanel.className = 'stats-panel';
  const genHead = document.createElement('div');
  genHead.className = 'stats-panel-head';
  const genTitle = document.createElement('h2');
  genTitle.textContent = 'Top Genres';
  genHead.append(genTitle);
  const genreMap = new Map();
  state.games.forEach((g) => {
    const key = g.genre || 'Adventure';
    genreMap.set(key, Math.round(((genreMap.get(key) || 0) + Number(g.hours || 0)) * 10) / 10);
  });
  const topGenres = [...genreMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  const gList = document.createElement('div');
  gList.className = 'rank-list';
  topGenres.forEach(([genre, hours]) => {
    const row = document.createElement('div');
    row.className = 'rank-row';
    const rt = document.createElement('span');
    rt.className = 'rank-title';
    rt.textContent = genre;
    const rv = document.createElement('span');
    rv.className = 'rank-value';
    rv.textContent = formatHoursLabel(hours);
    row.append(rt, rv);
    gList.append(row);
  });
  genrePanel.append(genHead, gList);

  const ratedPanel = document.createElement('section');
  ratedPanel.className = 'stats-panel';
  const rHead = document.createElement('div');
  rHead.className = 'stats-panel-head';
  const rTitle = document.createElement('h2');
  rTitle.textContent = 'Top Rated Games';
  rHead.append(rTitle);
  const topRated = [...ratedGames].sort((a, b) => b.rating - a.rating || b.hours - a.hours).slice(0, 4);
  const rList = document.createElement('div');
  rList.className = 'rank-list';
  if (topRated.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'helper-text';
    empty.textContent = 'Rate games inside Edit Game or Play History to see favorites here.';
    rList.append(empty);
  } else {
    topRated.forEach((g) => {
      const row = document.createElement('div');
      row.className = 'rank-row';
      const rt = document.createElement('span');
      rt.className = 'rank-title';
      rt.textContent = g.title;
      const rv = document.createElement('span');
      rv.className = 'rank-value';
      rv.textContent = `★ ${g.rating}/5`;
      row.append(rt, rv);
      rList.append(row);
    });
  }
  ratedPanel.append(rHead, rList);
  bottomGrid.append(genrePanel, ratedPanel);
  wrap.append(bottomGrid);

  // Achievements & Badges Panel
  wrap.append(buildAchievementsPanel());

  dom.contentArea.replaceChildren(wrap);
}

const PLATFORM_COLOR_VARS = {
  PS5: 'var(--plat-ps5)',
  PC: 'var(--plat-pc)',
  Xbox: 'var(--plat-xbox)',
  Switch: 'var(--plat-switch)'
};

function hideD3Tooltip() {
  if (dom.d3Tooltip) dom.d3Tooltip.hidden = true;
}

function getHeatmapLevel(hours) {
  if (!hours || hours <= 0) return 0;
  if (hours < 1) return 1;
  if (hours < 2) return 2;
  if (hours < 3.5) return 3;
  return 4;
}

function showHeatmapTooltip(event, cell) {
  if (!dom.d3Tooltip || !cell) return;
  const titleEl = document.createElement('strong');
  titleEl.className = 'd3-tooltip-title';
  const swatch = document.createElement('span');
  swatch.className = `d3-tooltip-swatch heatmap-swatch--${cell.level}`;
  const dateLabel = cell.date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  titleEl.append(swatch, document.createTextNode(dateLabel));

  const lines = [];
  if (cell.hours > 0) {
    lines.push(`${formatHoursLabel(cell.hours)} played · ${cell.sessionCount} ${cell.sessionCount === 1 ? 'session' : 'sessions'}`);
    const gameList = cell.games.slice(0, 3);
    gameList.forEach((g) => lines.push(g));
    if (cell.games.length > 3) {
      lines.push(`+${cell.games.length - 3} more`);
    }
  } else {
    lines.push('No playtime logged');
  }

  const list = document.createElement('div');
  list.className = 'd3-tooltip-lines';
  lines.forEach((txt) => {
    const row = document.createElement('span');
    row.textContent = txt;
    list.append(row);
  });

  dom.d3Tooltip.replaceChildren(titleEl, list);
  dom.d3Tooltip.hidden = false;

  const pad = 12;
  const rect = dom.d3Tooltip.getBoundingClientRect();
  let anchorX = event?.clientX;
  let anchorY = event?.clientY;
  if (anchorX === undefined || anchorY === undefined || (anchorX === 0 && anchorY === 0)) {
    const targetRect = event?.currentTarget?.getBoundingClientRect?.();
    if (targetRect) {
      anchorX = targetRect.left + targetRect.width / 2;
      anchorY = targetRect.top;
    } else {
      anchorX = window.innerWidth / 2;
      anchorY = window.innerHeight / 2;
    }
  }
  let x = anchorX + pad;
  let y = anchorY - rect.height - 10;
  if (x + rect.width > window.innerWidth - 12) x = window.innerWidth - rect.width - 12;
  if (x < 12) x = 12;
  if (y < 12) y = anchorY + pad + 14;
  dom.d3Tooltip.style.left = `${x}px`;
  dom.d3Tooltip.style.top = `${y}px`;
}

function buildPlaytimeHeatmapPanel(sessions) {
  const WEEKS = 13;
  const dailyMap = new Map();
  sessions.forEach((s) => {
    const key = getDayKey(s.createdAt);
    const entry = dailyMap.get(key) || { hours: 0, count: 0, games: [] };
    entry.hours = Math.round((entry.hours + Number(s.hours || 0)) * 10) / 10;
    entry.count += 1;
    if (s.gameTitle && !entry.games.includes(s.gameTitle)) {
      entry.games.push(s.gameTitle);
    }
    dailyMap.set(key, entry);
  });

  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const todayKey = getDayKey(today.getTime());

  // Align grid so columns run Sunday (row 0) through Saturday (row 6) ending on today's week
  const startDate = new Date(today);
  startDate.setDate(today.getDate() - today.getDay() - (WEEKS - 1) * 7);

  const weeks = [];
  let totalHours90 = 0;
  let activeDays90 = 0;
  let bestWeekHours = 0;
  let bestWeekLabel = '—';
  let mostRecentActive = null;

  for (let w = 0; w < WEEKS; w += 1) {
    const col = [];
    let weekHours = 0;
    const weekStart = new Date(startDate);
    weekStart.setDate(startDate.getDate() + w * 7);

    for (let d = 0; d < 7; d += 1) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + d);
      const key = getDayKey(date.getTime());
      const isFuture = date > today;
      const entry = dailyMap.get(key);
      const hours = !isFuture && entry ? entry.hours : 0;
      const cell = {
        key,
        date,
        hours,
        sessionCount: !isFuture && entry ? entry.count : 0,
        games: !isFuture && entry ? entry.games : [],
        level: isFuture ? -1 : getHeatmapLevel(hours),
        isToday: key === todayKey,
        isFuture
      };
      if (!isFuture && hours > 0) {
        totalHours90 = Math.round((totalHours90 + hours) * 10) / 10;
        activeDays90 += 1;
        weekHours = Math.round((weekHours + hours) * 10) / 10;
        mostRecentActive = cell;
      }
      col.push(cell);
    }

    if (weekHours > bestWeekHours) {
      bestWeekHours = weekHours;
      bestWeekLabel = weekStart.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    }
    weeks.push({ start: weekStart, days: col, totalHours: weekHours });
  }

  const avgActive = activeDays90 > 0 ? Math.round((totalHours90 / activeDays90) * 10) / 10 : 0;
  const totalDaysSpan = weeks.reduce(
    (sum, wk) => sum + wk.days.filter((c) => !c.isFuture).length,
    0
  );
  const consistencyPct = totalDaysSpan > 0 ? Math.round((activeDays90 / totalDaysSpan) * 100) : 0;

  const panel = document.createElement('section');
  panel.className = 'stats-panel heatmap-panel';
  panel.id = 'playtimeHeatmapPanel';

  const head = document.createElement('div');
  head.className = 'stats-panel-head';
  const titleWrap = document.createElement('div');
  titleWrap.className = 'achievements-title-wrap';
  const title = document.createElement('h2');
  title.textContent = '3-Month Consistency Heatmap';
  const meta = document.createElement('span');
  meta.className = 'stats-panel-meta';
  meta.textContent = `${formatHoursLabel(totalHours90)} logged across ${activeDays90} ${activeDays90 === 1 ? 'active day' : 'active days'} · Last ${WEEKS} weeks`;
  titleWrap.append(title, meta);

  const expandBtn = document.createElement('button');
  expandBtn.type = 'button';
  expandBtn.className = 'btn btn-secondary btn-sm';
  expandBtn.textContent = 'Full Calendar & Replay';
  expandBtn.addEventListener('click', () => {
    ui.statsSubView = 'heatmap';
    renderApp();
  });
  head.append(titleWrap, expandBtn);

  const layout = document.createElement('div');
  layout.className = 'heatmap-layout';

  // Left: scrollable GitHub-style calendar grid + legend
  const gridCol = document.createElement('div');
  gridCol.className = 'heatmap-grid-col';

  const scrollWrap = document.createElement('div');
  scrollWrap.className = 'heatmap-scroll';

  const gridTable = document.createElement('div');
  gridTable.className = 'heatmap-calendar';
  gridTable.setAttribute('role', 'grid');
  gridTable.setAttribute('aria-label', 'Daily playtime heatmap over the last 3 months');

  // Month label row
  const monthRow = document.createElement('div');
  monthRow.className = 'heatmap-month-row';
  const monthSpacer = document.createElement('span');
  monthSpacer.className = 'heatmap-day-spacer';
  monthRow.append(monthSpacer);

  const monthLabelsHost = document.createElement('div');
  monthLabelsHost.className = 'heatmap-months';
  monthLabelsHost.style.gridTemplateColumns = `repeat(${WEEKS}, 1fr)`;
  let lastMonthIdx = -1;
  let lastLabelCol = -3;
  weeks.forEach((wk, idx) => {
    const labelSpan = document.createElement('span');
    labelSpan.className = 'heatmap-month-label';
    // Use the month of the first day in this week (or mid-week if starting near end of month)
    const firstOfMonthCell = wk.days.find((c) => !c.isFuture && c.date.getDate() <= 7);
    const refDay = firstOfMonthCell ? firstOfMonthCell.date : wk.start;
    const mIdx = refDay.getMonth();
    if (mIdx !== lastMonthIdx && idx - lastLabelCol >= 2) {
      labelSpan.textContent = refDay.toLocaleDateString(undefined, { month: 'short' });
      lastMonthIdx = mIdx;
      lastLabelCol = idx;
    }
    monthLabelsHost.append(labelSpan);
  });
  monthRow.append(monthLabelsHost);

  // Body: weekday labels + 13 week columns
  const bodyRow = document.createElement('div');
  bodyRow.className = 'heatmap-body-row';

  const dayLabels = document.createElement('div');
  dayLabels.className = 'heatmap-day-labels';
  dayLabels.setAttribute('aria-hidden', 'true');
  ['', 'Mon', '', 'Wed', '', 'Fri', ''].forEach((lbl) => {
    const sp = document.createElement('span');
    sp.textContent = lbl;
    dayLabels.append(sp);
  });

  const weeksHost = document.createElement('div');
  weeksHost.className = 'heatmap-weeks';
  weeksHost.style.gridTemplateColumns = `repeat(${WEEKS}, var(--heatmap-cell))`;

  // Right: consistency metrics + live day readout
  const aside = document.createElement('div');
  aside.className = 'heatmap-aside';

  const asideMetrics = document.createElement('div');
  asideMetrics.className = 'heatmap-metrics';
  [
    ['Active Days', `${activeDays90} (${consistencyPct}%)`],
    ['Best Week', bestWeekHours > 0 ? `${formatHoursLabel(bestWeekHours)} · ${bestWeekLabel}` : '—'],
    ['Avg Active Day', avgActive > 0 ? formatHoursLabel(avgActive) : '—']
  ].forEach(([lbl, val]) => {
    const row = document.createElement('div');
    row.className = 'heatmap-metric-row';
    const k = document.createElement('span');
    k.textContent = lbl;
    const v = document.createElement('strong');
    v.textContent = val;
    row.append(k, v);
    asideMetrics.append(row);
  });

  const readout = document.createElement('div');
  readout.className = 'heatmap-readout';
  const readoutDate = document.createElement('span');
  readoutDate.className = 'heatmap-readout-date';
  const readoutVal = document.createElement('strong');
  readoutVal.className = 'heatmap-readout-val';
  const readoutGames = document.createElement('span');
  readoutGames.className = 'heatmap-readout-games';
  readout.append(readoutDate, readoutVal, readoutGames);

  function updateReadout(cell) {
    if (!cell) {
      readoutDate.textContent = 'Select a day';
      readoutVal.textContent = 'No sessions yet';
      readoutGames.textContent = 'Log play sessions or use the live timer to light up the calendar.';
      return;
    }
    readoutDate.textContent = cell.date.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    }) + (cell.isToday ? ' · Today' : '');
    readoutVal.textContent = cell.hours > 0
      ? `${formatHoursLabel(cell.hours)} · ${cell.sessionCount} ${cell.sessionCount === 1 ? 'session' : 'sessions'}`
      : 'No playtime logged';
    readoutGames.textContent = cell.games.length > 0
      ? cell.games.slice(0, 3).join(', ') + (cell.games.length > 3 ? ` +${cell.games.length - 3} more` : '')
      : 'Hover or tap any square to inspect daily activity.';
  }

  let selectedEl = null;
  updateReadout(mostRecentActive || weeks[WEEKS - 1].days.find((c) => c.isToday) || null);

  weeks.forEach((wk) => {
    const colEl = document.createElement('div');
    colEl.className = 'heatmap-week-col';
    colEl.setAttribute('role', 'row');
    wk.days.forEach((cell) => {
      if (cell.isFuture) {
        const blank = document.createElement('span');
        blank.className = 'heatmap-cell is-future';
        blank.setAttribute('aria-hidden', 'true');
        colEl.append(blank);
        return;
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `heatmap-cell heatmap-level-${cell.level}${cell.isToday ? ' is-today' : ''}`;
      btn.setAttribute('role', 'gridcell');
      const fullDate = cell.date.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
      btn.setAttribute(
        'aria-label',
        cell.hours > 0
          ? `${fullDate}: ${formatHoursLabel(cell.hours)} played (${cell.games.join(', ')})`
          : `${fullDate}: No playtime logged`
      );

      btn.addEventListener('pointerenter', (e) => {
        showHeatmapTooltip(e, cell);
        updateReadout(cell);
      });
      btn.addEventListener('pointermove', (e) => {
        showHeatmapTooltip(e, cell);
      });
      btn.addEventListener('pointerleave', () => {
        hideD3Tooltip();
      });
      btn.addEventListener('focus', (e) => {
        showHeatmapTooltip(e, cell);
        updateReadout(cell);
      });
      btn.addEventListener('blur', () => {
        hideD3Tooltip();
      });
      btn.addEventListener('click', (e) => {
        if (selectedEl) selectedEl.classList.remove('is-selected');
        selectedEl = btn;
        btn.classList.add('is-selected');
        updateReadout(cell);
        showHeatmapTooltip(e, cell);
      });

      colEl.append(btn);
    });
    weeksHost.append(colEl);
  });

  bodyRow.append(dayLabels, weeksHost);
  gridTable.append(monthRow, bodyRow);
  scrollWrap.append(gridTable);

  // Legend row
  const legendRow = document.createElement('div');
  legendRow.className = 'heatmap-legend';
  const lessLbl = document.createElement('span');
  lessLbl.textContent = 'Less';
  legendRow.append(lessLbl);
  [0, 1, 2, 3, 4].forEach((lvl) => {
    const sw = document.createElement('span');
    sw.className = `heatmap-legend-cell heatmap-level-${lvl}`;
    sw.setAttribute('aria-hidden', 'true');
    legendRow.append(sw);
  });
  const moreLbl = document.createElement('span');
  moreLbl.textContent = 'More';
  legendRow.append(moreLbl);

  gridCol.append(scrollWrap, legendRow);
  aside.append(asideMetrics, readout);
  layout.append(gridCol, aside);
  panel.append(head, layout);

  // Scroll right on narrow screens so most recent weeks are visible first
  requestAnimationFrame(() => {
    if (scrollWrap.scrollWidth > scrollWrap.clientWidth) {
      scrollWrap.scrollLeft = scrollWrap.scrollWidth;
    }
  });

  return panel;
}

function getAllJournalEntries(platformFilter = 'All') {
  const entries = [];
  state.games.forEach((g) => {
    if (platformFilter !== 'All' && g.platform !== platformFilter) return;
    const list = Array.isArray(g.journal) ? g.journal : [];
    list.forEach((entry) => {
      entries.push({
        ...entry,
        gameId: g.id,
        gameTitle: g.title,
        platform: g.platform
      });
    });
  });
  entries.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
  return entries;
}

function buildMonthlyBarsSvg(monthTotals) {
  const width = 560;
  const height = 165;
  const padL = 10;
  const padR = 10;
  const padT = 22;
  const padB = 26;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxVal = Math.max(1, ...monthTotals.map((m) => m.hours));

  const svg = makeSvgElement(width, height, `0 0 ${width} ${height}`, (el, ns) => {
    el.setAttribute('class', 'monthly-bars-svg');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', 'Monthly playtime hours bar chart');

    const base = document.createElementNS(ns, 'line');
    base.setAttribute('x1', String(padL));
    base.setAttribute('x2', String(width - padR));
    base.setAttribute('y1', String(padT + plotH));
    base.setAttribute('y2', String(padT + plotH));
    base.setAttribute('stroke', 'var(--hairline)');
    base.setAttribute('stroke-width', '1');
    el.append(base);

    const n = Math.max(1, monthTotals.length);
    const slotW = plotW / n;
    const barW = Math.min(34, Math.max(12, slotW * 0.56));

    monthTotals.forEach((m, idx) => {
      const x = padL + idx * slotW + (slotW - barW) / 2;
      const barH = m.hours > 0 ? Math.max(5, (m.hours / maxVal) * plotH) : 3;
      const y = padT + plotH - barH;

      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', x.toFixed(1));
      rect.setAttribute('y', y.toFixed(1));
      rect.setAttribute('width', barW.toFixed(1));
      rect.setAttribute('height', barH.toFixed(1));
      rect.setAttribute('rx', '5');
      rect.setAttribute('fill', m.hours > 0 ? 'var(--btn-primary-bg)' : 'var(--range-track)');
      rect.setAttribute('opacity', m.hours > 0 ? '0.92' : '0.65');
      el.append(rect);

      if (m.hours > 0) {
        const valLbl = document.createElementNS(ns, 'text');
        valLbl.setAttribute('x', (x + barW / 2).toFixed(1));
        valLbl.setAttribute('y', (y - 5).toFixed(1));
        valLbl.setAttribute('text-anchor', 'middle');
        valLbl.setAttribute('font-size', n > 7 ? '9.5' : '10.5');
        valLbl.setAttribute('font-weight', '600');
        valLbl.setAttribute('fill', 'var(--ink-secondary)');
        valLbl.textContent = formatHoursLabel(m.hours);
        el.append(valLbl);
      }

      const lbl = document.createElementNS(ns, 'text');
      lbl.setAttribute('x', (x + barW / 2).toFixed(1));
      lbl.setAttribute('y', String(height - 7));
      lbl.setAttribute('text-anchor', 'middle');
      lbl.setAttribute('font-size', n > 8 ? '10' : '11');
      lbl.setAttribute('fill', 'var(--ink-muted)');
      lbl.textContent = m.label;
      el.append(lbl);
    });
  });

  return svg;
}

function renderStatsHeatmapView(allSessions) {
  const rangeKey = ['13w', '26w', '52w'].includes(ui.heatmapRange) ? ui.heatmapRange : '26w';
  const weeksCount = rangeKey === '52w' ? 52 : rangeKey === '26w' ? 26 : 13;
  const platFilter = PLATFORMS.includes(ui.heatmapPlatform) ? ui.heatmapPlatform : 'All';
  const dailyGoalMins = getDailyGoalMinutes();

  const gameById = new Map(state.games.map((g) => [g.id, g]));
  const filteredSessions = allSessions.filter((s) => platFilter === 'All' || s.platform === platFilter);
  const filteredJournals = getAllJournalEntries(platFilter);

  const dayMap = new Map();
  filteredSessions.forEach((s) => {
    const key = getDayKey(s.createdAt);
    const entry = dayMap.get(key) || { hours: 0, sessions: [], journals: [], games: [] };
    entry.hours = Math.round((entry.hours + Number(s.hours || 0)) * 10) / 10;
    entry.sessions.push(s);
    if (s.gameTitle && !entry.games.includes(s.gameTitle)) {
      entry.games.push(s.gameTitle);
    }
    dayMap.set(key, entry);
  });

  filteredJournals.forEach((j) => {
    const key = getDayKey(j.createdAt);
    const entry = dayMap.get(key) || { hours: 0, sessions: [], journals: [], games: [] };
    entry.journals.push(j);
    if (j.gameTitle && !entry.games.includes(j.gameTitle)) {
      entry.games.push(j.gameTitle);
    }
    dayMap.set(key, entry);
  });

  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const todayKey = getDayKey(today.getTime());

  const startDate = new Date(today);
  startDate.setDate(today.getDate() - today.getDay() - (weeksCount - 1) * 7);

  const weeks = [];
  const weekdayHours = [0, 0, 0, 0, 0, 0, 0];
  let totalHoursRange = 0;
  let totalSessionsRange = 0;
  let activeDaysRange = 0;
  let goalDaysHit = 0;
  let totalSpanDays = 0;
  let curStreakRun = 0;
  let longestStreakInRange = 0;
  let bestWeekHours = 0;
  let bestWeekLabel = '—';
  let peakDayCell = null;
  let mostRecentActiveKey = '';

  const monthBuckets = new Map();
  for (let w = 0; w < weeksCount; w += 1) {
    const col = [];
    let weekHours = 0;
    const weekStart = new Date(startDate);
    weekStart.setDate(startDate.getDate() + w * 7);

    for (let d = 0; d < 7; d += 1) {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + d);
      const key = getDayKey(date.getTime());
      const isFuture = date > today;
      const bucket = dayMap.get(key);
      const hours = !isFuture && bucket ? bucket.hours : 0;
      const sessions = !isFuture && bucket ? bucket.sessions : [];
      const journals = !isFuture && bucket ? bucket.journals : [];
      const games = !isFuture && bucket ? bucket.games : [];
      const metGoal = !isFuture && hours * 60 >= dailyGoalMins;

      const cell = {
        key,
        date,
        hours,
        sessions,
        journals,
        games,
        sessionCount: sessions.length,
        journalCount: journals.length,
        level: isFuture ? -1 : getHeatmapLevel(hours),
        metGoal,
        isToday: key === todayKey,
        isFuture
      };

      if (!isFuture) {
        totalSpanDays += 1;
        const mKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        if (!monthBuckets.has(mKey)) {
          monthBuckets.set(mKey, {
            key: mKey,
            label: date.toLocaleDateString(undefined, { month: 'short' }),
            hours: 0
          });
        }
        if (hours > 0 || journals.length > 0) {
          mostRecentActiveKey = key;
        }
        if (hours > 0) {
          totalHoursRange = Math.round((totalHoursRange + hours) * 10) / 10;
          totalSessionsRange += sessions.length;
          activeDaysRange += 1;
          weekHours = Math.round((weekHours + hours) * 10) / 10;
          weekdayHours[date.getDay()] = Math.round((weekdayHours[date.getDay()] + hours) * 10) / 10;
          const mb = monthBuckets.get(mKey);
          mb.hours = Math.round((mb.hours + hours) * 10) / 10;
          if (!peakDayCell || hours > peakDayCell.hours) peakDayCell = cell;
        }
        if (metGoal) {
          goalDaysHit += 1;
          curStreakRun += 1;
          if (curStreakRun > longestStreakInRange) longestStreakInRange = curStreakRun;
        } else {
          curStreakRun = 0;
        }
      }
      col.push(cell);
    }
    if (weekHours > bestWeekHours) {
      bestWeekHours = weekHours;
      bestWeekLabel = weekStart.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    }
    weeks.push({ start: weekStart, days: col, totalHours: weekHours });
  }

  const allCellsByKey = new Map();
  weeks.forEach((wk) => wk.days.forEach((c) => {
    if (!c.isFuture) allCellsByKey.set(c.key, c);
  }));

  if (!ui.heatmapSelectedKey || !allCellsByKey.has(ui.heatmapSelectedKey)) {
    ui.heatmapSelectedKey = mostRecentActiveKey || todayKey;
  }

  const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  let bestWdIdx = -1;
  let bestWdHrs = 0;
  weekdayHours.forEach((hrs, idx) => {
    if (hrs > bestWdHrs) {
      bestWdHrs = hrs;
      bestWdIdx = idx;
    }
  });
  const consistencyPct = totalSpanDays > 0 ? Math.round((activeDaysRange / totalSpanDays) * 100) : 0;

  const wrap = document.createElement('div');
  wrap.className = 'stats-dashboard heatmap-studio';

  // Top Controls Bar
  const controlsPanel = document.createElement('section');
  controlsPanel.className = 'stats-panel heatmap-controls-panel';
  const controlsHead = document.createElement('div');
  controlsHead.className = 'stats-panel-head';

  const headingWrap = document.createElement('div');
  headingWrap.className = 'achievements-title-wrap';
  const hTitle = document.createElement('h2');
  hTitle.textContent = 'Interactive Playtime Calendar';
  const hMeta = document.createElement('span');
  hMeta.className = 'stats-panel-meta';
  hMeta.textContent = `${formatHoursLabel(totalHoursRange)} across ${totalSessionsRange} ${totalSessionsRange === 1 ? 'session' : 'sessions'} · ${activeDaysRange} active days`;
  headingWrap.append(hTitle, hMeta);

  const controlsRight = document.createElement('div');
  controlsRight.className = 'heatmap-controls-right';

  const rangeGroup = document.createElement('div');
  rangeGroup.className = 'filter-group';
  rangeGroup.setAttribute('role', 'group');
  rangeGroup.setAttribute('aria-label', 'Heatmap time span');
  [
    ['13w', '3 Months'],
    ['26w', '6 Months'],
    ['52w', 'Full Year']
  ].forEach(([id, lbl]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${rangeKey === id ? ' is-active' : ''}`;
    btn.textContent = lbl;
    btn.setAttribute('aria-pressed', String(rangeKey === id));
    btn.addEventListener('click', () => {
      ui.heatmapRange = id;
      renderStatsView();
    });
    rangeGroup.append(btn);
  });

  const platGroup = document.createElement('div');
  platGroup.className = 'filter-group';
  platGroup.setAttribute('role', 'group');
  platGroup.setAttribute('aria-label', 'Filter heatmap by platform');
  PLATFORMS.forEach((plat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${platFilter === plat ? ' is-active' : ''}`;
    btn.textContent = plat;
    btn.setAttribute('aria-pressed', String(platFilter === plat));
    btn.addEventListener('click', () => {
      ui.heatmapPlatform = plat;
      renderStatsView();
    });
    platGroup.append(btn);
  });

  controlsRight.append(rangeGroup, platGroup);
  controlsHead.append(headingWrap, controlsRight);
  controlsPanel.append(controlsHead);

  // Full Calendar Matrix Panel
  const calPanel = document.createElement('section');
  calPanel.className = `stats-panel heatmap-panel heatmap-studio-grid is-range-${rangeKey}`;
  calPanel.id = 'studioHeatmapPanel';

  const scrollWrap = document.createElement('div');
  scrollWrap.className = 'heatmap-scroll';
  const gridTable = document.createElement('div');
  gridTable.className = 'heatmap-calendar';
  gridTable.setAttribute('role', 'grid');
  gridTable.setAttribute('aria-label', `Daily playtime heatmap for the last ${weeksCount} weeks`);

  const monthRow = document.createElement('div');
  monthRow.className = 'heatmap-month-row';
  const monthSpacer = document.createElement('span');
  monthSpacer.className = 'heatmap-day-spacer';
  monthRow.append(monthSpacer);

  const monthLabelsHost = document.createElement('div');
  monthLabelsHost.className = 'heatmap-months';
  monthLabelsHost.style.gridTemplateColumns = `repeat(${weeksCount}, 1fr)`;
  let lastMIdx = -1;
  let lastLCol = -4;
  weeks.forEach((wk, idx) => {
    const labelSpan = document.createElement('span');
    labelSpan.className = 'heatmap-month-label';
    const firstOfMonth = wk.days.find((c) => !c.isFuture && c.date.getDate() <= 7);
    const refDay = firstOfMonth ? firstOfMonth.date : wk.start;
    const mIdx = refDay.getMonth();
    if (mIdx !== lastMIdx && idx - lastLCol >= 2) {
      labelSpan.textContent = refDay.toLocaleDateString(undefined, { month: 'short' });
      lastMIdx = mIdx;
      lastLCol = idx;
    }
    monthLabelsHost.append(labelSpan);
  });
  monthRow.append(monthLabelsHost);

  const bodyRow = document.createElement('div');
  bodyRow.className = 'heatmap-body-row';
  const dayLabels = document.createElement('div');
  dayLabels.className = 'heatmap-day-labels';
  dayLabels.setAttribute('aria-hidden', 'true');
  ['', 'Mon', '', 'Wed', '', 'Fri', ''].forEach((lbl) => {
    const sp = document.createElement('span');
    sp.textContent = lbl;
    dayLabels.append(sp);
  });

  const weeksHost = document.createElement('div');
  weeksHost.className = 'heatmap-weeks';
  weeksHost.style.gridTemplateColumns = `repeat(${weeksCount}, var(--heatmap-cell))`;

  const inspectorPanel = document.createElement('section');
  inspectorPanel.className = 'stats-panel heatmap-inspector-panel';
  inspectorPanel.id = 'heatmapInspectorPanel';

  function renderDayInspector(key) {
    const cell = allCellsByKey.get(key) || allCellsByKey.get(todayKey);
    if (!cell) return;

    const headRow = document.createElement('div');
    headRow.className = 'stats-panel-head';
    const titleBox = document.createElement('div');
    titleBox.className = 'achievements-title-wrap';
    const dayTitle = document.createElement('h2');
    dayTitle.textContent = cell.date.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }) + (cell.isToday ? ' (Today)' : '');
    const daySub = document.createElement('span');
    daySub.className = 'stats-panel-meta';
    daySub.textContent = cell.hours > 0
      ? `${formatHoursLabel(cell.hours)} played · ${cell.sessionCount} ${cell.sessionCount === 1 ? 'session' : 'sessions'}`
      : 'No playtime sessions logged on this date';
    titleBox.append(dayTitle, daySub);

    const statusPill = document.createElement('span');
    statusPill.className = `streak-status-pill ${cell.metGoal ? 'is-met' : cell.hours > 0 ? 'is-at-risk' : 'is-idle'}`;
    statusPill.textContent = cell.metGoal
      ? 'Daily Goal Hit'
      : cell.hours > 0
        ? `Goal: ${formatMinutesGoalLabel(dailyGoalMins)}`
        : 'Rest Day';
    headRow.append(titleBox, statusPill);

    const body = document.createElement('div');
    body.className = 'inspector-timeline';

    if (cell.sessions.length === 0 && cell.journals.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'inspector-empty';
      const p = document.createElement('p');
      p.className = 'helper-text';
      p.textContent = 'Click any highlighted square above to inspect sessions, notes, and journal reflections from that day.';
      empty.append(p);
      if (state.games.length > 0) {
        const logBtn = document.createElement('button');
        logBtn.type = 'button';
        logBtn.className = 'btn btn-secondary btn-sm';
        logBtn.textContent = 'Open Top Game History';
        logBtn.addEventListener('click', () => openHistoryModal(state.games[0].id, 'sessions'));
        empty.append(logBtn);
      }
      body.append(empty);
    } else {
      cell.sessions.forEach((s) => {
        const game = gameById.get(s.gameId);
        const row = document.createElement('div');
        row.className = 'inspector-entry-row';

        const cov = document.createElement('div');
        cov.className = 'inspector-entry-cover';
        cov.append(renderCoverNode(game?.coverId || 'cover-cyan', game?.customCoverDataUrl || '', s.gameTitle, game?.coverUrl || ''));

        const copy = document.createElement('div');
        copy.className = 'inspector-entry-copy';
        const top = document.createElement('div');
        top.className = 'inspector-entry-top';
        const gTitle = document.createElement('strong');
        gTitle.textContent = s.gameTitle || 'Game Session';
        const badge = document.createElement('span');
        badge.className = 'inspector-hours-badge';
        badge.textContent = `+${formatHoursLabel(s.hours)}`;
        top.append(gTitle, badge);

        const meta = document.createElement('p');
        meta.className = 'inspector-entry-note';
        const timeStr = new Date(s.createdAt).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
        meta.textContent = `${s.platform || 'PC'} · ${timeStr} · ${s.progress}%${s.note ? ` — ${s.note}` : ''}`;
        copy.append(top, meta);

        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'btn btn-secondary btn-sm';
        openBtn.textContent = 'History';
        openBtn.addEventListener('click', () => openHistoryModal(s.gameId, 'sessions'));

        row.append(cov, copy, openBtn);
        body.append(row);
      });

      cell.journals.forEach((j) => {
        const row = document.createElement('div');
        row.className = 'inspector-entry-row is-journal';

        const moodObj = JOURNAL_MOODS.find((m) => m.id === j.mood);
        const badgeBox = document.createElement('div');
        badgeBox.className = 'inspector-journal-icon';
        badgeBox.textContent = moodObj ? moodObj.label.slice(0, 3).toUpperCase() : 'JRN';

        const copy = document.createElement('div');
        copy.className = 'inspector-entry-copy';
        const top = document.createElement('div');
        top.className = 'inspector-entry-top';
        const jTitle = document.createElement('strong');
        jTitle.textContent = j.title || `${j.gameTitle} Journal Entry`;
        const moodPill = document.createElement('span');
        moodPill.className = `journal-mood-tag mood--${j.mood || 'focused'}`;
        moodPill.textContent = moodObj ? moodObj.label : 'Focused';
        top.append(jTitle, moodPill);

        const excerpt = document.createElement('p');
        excerpt.className = 'inspector-entry-note';
        excerpt.textContent = `${j.gameTitle}${j.note ? ` — ${j.note}` : ''}`;
        copy.append(top, excerpt);

        const openBtn = document.createElement('button');
        openBtn.type = 'button';
        openBtn.className = 'btn btn-secondary btn-sm';
        openBtn.textContent = 'Journal';
        openBtn.addEventListener('click', () => openHistoryModal(j.gameId, 'journal'));

        row.append(badgeBox, copy, openBtn);
        body.append(row);
      });
    }

    inspectorPanel.replaceChildren(headRow, body);
  }

  let selectedBtn = null;
  weeks.forEach((wk) => {
    const colEl = document.createElement('div');
    colEl.className = 'heatmap-week-col';
    colEl.setAttribute('role', 'row');
    wk.days.forEach((cell) => {
      if (cell.isFuture) {
        const blank = document.createElement('span');
        blank.className = 'heatmap-cell is-future';
        blank.setAttribute('aria-hidden', 'true');
        colEl.append(blank);
        return;
      }
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = cell.key === ui.heatmapSelectedKey;
      btn.className = `heatmap-cell heatmap-level-${cell.level}${cell.isToday ? ' is-today' : ''}${isSelected ? ' is-selected' : ''}${cell.journalCount > 0 ? ' has-journal' : ''}`;
      btn.setAttribute('role', 'gridcell');
      btn.setAttribute('aria-pressed', String(isSelected));
      const fullDate = cell.date.toLocaleDateString(undefined, {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
      btn.setAttribute(
        'aria-label',
        cell.hours > 0
          ? `${fullDate}: ${formatHoursLabel(cell.hours)} played (${cell.games.join(', ')})`
          : `${fullDate}: No playtime logged`
      );
      if (isSelected) selectedBtn = btn;

      btn.addEventListener('pointerenter', (e) => showHeatmapTooltip(e, cell));
      btn.addEventListener('pointermove', (e) => showHeatmapTooltip(e, cell));
      btn.addEventListener('pointerleave', () => hideD3Tooltip());
      btn.addEventListener('focus', (e) => showHeatmapTooltip(e, cell));
      btn.addEventListener('blur', () => hideD3Tooltip());
      btn.addEventListener('click', (e) => {
        if (selectedBtn && selectedBtn !== btn) {
          selectedBtn.classList.remove('is-selected');
          selectedBtn.setAttribute('aria-pressed', 'false');
        }
        selectedBtn = btn;
        btn.classList.add('is-selected');
        btn.setAttribute('aria-pressed', 'true');
        ui.heatmapSelectedKey = cell.key;
        renderDayInspector(cell.key);
        showHeatmapTooltip(e, cell);
      });
      colEl.append(btn);
    });
    weeksHost.append(colEl);
  });

  bodyRow.append(dayLabels, weeksHost);
  gridTable.append(monthRow, bodyRow);
  scrollWrap.append(gridTable);

  const calFooter = document.createElement('div');
  calFooter.className = 'heatmap-studio-footer';
  const noteHint = document.createElement('span');
  noteHint.className = 'helper-text';
  noteHint.textContent = 'Click any square to inspect daily sessions · Corner dot marks journal entries';

  const legendRow = document.createElement('div');
  legendRow.className = 'heatmap-legend';
  const lessLbl = document.createElement('span');
  lessLbl.textContent = 'Less';
  legendRow.append(lessLbl);
  [0, 1, 2, 3, 4].forEach((lvl) => {
    const sw = document.createElement('span');
    sw.className = `heatmap-legend-cell heatmap-level-${lvl}`;
    sw.setAttribute('aria-hidden', 'true');
    legendRow.append(sw);
  });
  const moreLbl = document.createElement('span');
  moreLbl.textContent = 'More';
  legendRow.append(moreLbl);
  calFooter.append(noteHint, legendRow);

  calPanel.append(scrollWrap, calFooter);

  // Bottom 2-column row: Day Inspector + Monthly Habits Breakdown
  renderDayInspector(ui.heatmapSelectedKey);

  const monthlyPanel = document.createElement('section');
  monthlyPanel.className = 'stats-panel';
  const mHead = document.createElement('div');
  mHead.className = 'stats-panel-head';
  const mTitle = document.createElement('h2');
  mTitle.textContent = 'Playtime Cadence & Monthly Split';
  const mMeta = document.createElement('span');
  mMeta.className = 'stats-panel-meta';
  mMeta.textContent = `${consistencyPct}% daily consistency · ${goalDaysHit} goal days`;
  mHead.append(mTitle, mMeta);

  const habitStats = document.createElement('div');
  habitStats.className = 'heatmap-habit-grid';
  [
    ['Longest Goal Streak', `${longestStreakInRange}d`],
    ['Peak Weekday', bestWdIdx >= 0 ? `${weekdayNames[bestWdIdx].slice(0, 3)} (${formatHoursLabel(bestWdHrs)})` : '—'],
    ['Best Week', bestWeekHours > 0 ? `${formatHoursLabel(bestWeekHours)} · ${bestWeekLabel}` : '—'],
    ['Peak Single Day', peakDayCell ? `${formatHoursLabel(peakDayCell.hours)}` : '—']
  ].forEach(([lbl, val]) => {
    const box = document.createElement('div');
    box.className = 'habit-stat-tile';
    const k = document.createElement('span');
    k.textContent = lbl;
    const v = document.createElement('strong');
    v.textContent = val;
    box.append(k, v);
    habitStats.append(box);
  });

  const monthArr = [...monthBuckets.values()].slice(-12);
  const monthChartWrap = document.createElement('div');
  monthChartWrap.className = 'activity-chart-wrap';
  monthChartWrap.append(buildMonthlyBarsSvg(monthArr));
  monthlyPanel.append(mHead, habitStats, monthChartWrap);

  const lowerGrid = document.createElement('div');
  lowerGrid.className = 'stats-grid-two heatmap-lower-grid';
  lowerGrid.append(inspectorPanel, monthlyPanel);

  wrap.append(controlsPanel, calPanel, lowerGrid);
  dom.contentArea.replaceChildren(wrap);

  requestAnimationFrame(() => {
    if (scrollWrap.scrollWidth > scrollWrap.clientWidth) {
      scrollWrap.scrollLeft = scrollWrap.scrollWidth;
    }
  });
}

function getAvailableReplayYears(sessions) {
  const yearSet = new Set([new Date().getFullYear()]);
  sessions.forEach((s) => {
    if (s.createdAt) yearSet.add(new Date(s.createdAt).getFullYear());
  });
  state.games.forEach((g) => {
    if (g.completedAt) yearSet.add(new Date(g.completedAt).getFullYear());
    (g.journal || []).forEach((j) => {
      if (j.createdAt) yearSet.add(new Date(j.createdAt).getFullYear());
    });
  });
  return [...yearSet].filter((y) => y >= 2000 && y <= 2100).sort((a, b) => b - a);
}

function computeReplaySnapshot(yearChoice, allSessions) {
  const isAllTime = yearChoice === 'all';
  const targetYear = isAllTime ? null : Number(yearChoice);

  const periodSessions = isAllTime
    ? allSessions
    : allSessions.filter((s) => new Date(s.createdAt).getFullYear() === targetYear);

  const allJournals = getAllJournalEntries('All');
  const periodJournals = isAllTime
    ? allJournals
    : allJournals.filter((j) => new Date(j.createdAt).getFullYear() === targetYear);

  const completedGames = state.games.filter((g) => {
    if (g.status !== 'Completed') return false;
    if (isAllTime) return true;
    const ts = g.completedAt || g.updatedAt;
    return ts ? new Date(ts).getFullYear() === targetYear : false;
  });

  // Compute hours per game: All-Time reflects cumulative library hours; specific year sums logged session hours (plus updated games if no sessions)
  const gameSessionHoursMap = new Map();
  periodSessions.forEach((s) => {
    gameSessionHoursMap.set(
      s.gameId,
      Math.round(((gameSessionHoursMap.get(s.gameId) || 0) + Number(s.hours || 0)) * 10) / 10
    );
  });

  const rankedGames = state.games
    .map((g) => {
      const sesHrs = gameSessionHoursMap.get(g.id) || 0;
      const hrs = isAllTime ? Number(g.hours || 0) : sesHrs;
      return { game: g, hours: Math.round(hrs * 10) / 10 };
    })
    .filter((entry) => entry.hours > 0 || (isAllTime && entry.game.status === 'Playing'))
    .sort((a, b) => b.hours - a.hours || (b.game.rating || 0) - (a.game.rating || 0));

  const totalHours = Math.round(rankedGames.reduce((sum, item) => sum + item.hours, 0) * 10) / 10;
  const maxGameHours = Math.max(1, rankedGames[0]?.hours || 1);
  const topGames = rankedGames.slice(0, 5).map((item) => ({
    ...item,
    sharePct: Math.round((item.hours / maxGameHours) * 100)
  }));

  const topGame = rankedGames[0]?.game || state.games[0] || null;
  const topGameHours = rankedGames[0]?.hours || 0;

  // Platform & Genre breakdown weighted by period hours
  const platformHours = new Map();
  const genreHours = new Map();
  rankedGames.forEach(({ game, hours }) => {
    platformHours.set(game.platform, Math.round(((platformHours.get(game.platform) || 0) + hours) * 10) / 10);
    const genre = game.genre || 'Adventure';
    genreHours.set(genre, Math.round(((genreHours.get(genre) || 0) + hours) * 10) / 10);
  });
  const topPlatformEntry = [...platformHours.entries()].sort((a, b) => b[1] - a[1])[0];
  const topGenreEntry = [...genreHours.entries()].sort((a, b) => b[1] - a[1])[0];

  // Peak Month & Busiest Weekday from periodSessions
  const monthHours = new Map();
  const weekdayTotals = [0, 0, 0, 0, 0, 0, 0];
  const activeDayKeys = new Set();
  periodSessions.forEach((s) => {
    const d = new Date(s.createdAt);
    const mName = d.toLocaleDateString(undefined, { month: 'long' });
    monthHours.set(mName, Math.round(((monthHours.get(mName) || 0) + Number(s.hours || 0)) * 10) / 10);
    weekdayTotals[d.getDay()] += Number(s.hours || 0);
    activeDayKeys.add(getDayKey(s.createdAt));
  });
  const peakMonthEntry = [...monthHours.entries()].sort((a, b) => b[1] - a[1])[0];
  const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  let bestWdIdx = -1;
  let bestWdVal = 0;
  weekdayTotals.forEach((v, i) => {
    if (v > bestWdVal) {
      bestWdVal = v;
      bestWdIdx = i;
    }
  });

  // Dominant mood from periodJournals
  const moodCounts = new Map();
  periodJournals.forEach((j) => {
    moodCounts.set(j.mood || 'focused', (moodCounts.get(j.mood || 'focused') || 0) + 1);
  });
  const topMoodEntry = [...moodCounts.entries()].sort((a, b) => b[1] - a[1])[0];
  const topMoodLabel = topMoodEntry
    ? (JOURNAL_MOODS.find((m) => m.id === topMoodEntry[0])?.label || topMoodEntry[0])
    : 'Focused';

  const ratedGames = state.games.filter((g) => g.rating > 0);
  const avgRating = ratedGames.length
    ? (ratedGames.reduce((sum, g) => sum + g.rating, 0) / ratedGames.length).toFixed(1)
    : '—';

  const goalStreak = computeDailyGoalStreak(allSessions, getDailyGoalMinutes());
  const unlockedBadgesCount = Object.keys(state.achievements?.unlocked || {}).length;

  let signatureQuote = '';
  if (topGame) {
    const topGameJournal = (topGame.journal || [])[0];
    signatureQuote = topGameJournal?.title || topGameJournal?.note || topGame.notes || '';
  }

  return {
    periodLabel: isAllTime ? 'All-Time Replay' : `${targetYear} Gaming Replay`,
    periodBadge: isAllTime ? 'ALL-TIME REPLAY' : `${targetYear} REPLAY`,
    isAllTime,
    totalHours,
    sessionsCount: periodSessions.length,
    journalsCount: periodJournals.length,
    completedCount: completedGames.length,
    activeDaysCount: activeDayKeys.size,
    longestStreak: goalStreak.longest,
    currentStreak: goalStreak.current,
    avgRating,
    unlockedBadgesCount,
    totalBadgesCount: ACHIEVEMENTS_CATALOG.length,
    topGame,
    topGameHours,
    signatureQuote,
    topGames,
    topPlatform: topPlatformEntry ? topPlatformEntry[0] : (state.profile.platform || 'PS5'),
    topPlatformShare: topPlatformEntry && totalHours > 0 ? Math.round((topPlatformEntry[1] / totalHours) * 100) : 0,
    topGenre: topGenreEntry ? topGenreEntry[0] : 'Adventure',
    peakMonth: peakMonthEntry ? `${peakMonthEntry[0]} (${formatHoursLabel(peakMonthEntry[1])})` : 'Active Now',
    busiestWeekday: bestWdIdx >= 0 ? weekdayNames[bestWdIdx] : 'Weekend',
    topMoodLabel
  };
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function loadCanvasImageSafe(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    let settled = false;
    const done = (val) => {
      if (settled) return;
      settled = true;
      resolve(val);
    };
    const timer = setTimeout(() => done(null), 1200);
    img.onload = () => {
      clearTimeout(timer);
      done(img);
    };
    img.onerror = () => {
      clearTimeout(timer);
      done(null);
    };
    img.src = src;
  });
}

function getReplayThemePalette(themeId) {
  const accentMap = {
    cyan: { primary: '#14b8a6', glow: '#65dfc9', deep: '#0b6e7a' },
    cobalt: { primary: '#3b82f6', glow: '#7dd3fc', deep: '#1d4ed8' },
    emerald: { primary: '#10b981', glow: '#6ee7b7', deep: '#047857' },
    amber: { primary: '#f59e0b', glow: '#fcd34d', deep: '#b45309' },
    rose: { primary: '#ec4899', glow: '#f9a8d4', deep: '#be185d' }
  };
  const acc = accentMap[state.preferences?.accent] || accentMap.cyan;

  if (themeId === 'obsidian') {
    return {
      bg1: '#07111e',
      bg2: '#10243a',
      bg3: '#091829',
      orb1: 'rgba(20, 184, 166, 0.28)',
      orb2: 'rgba(59, 130, 246, 0.24)',
      cardBg: 'rgba(15, 31, 50, 0.84)',
      cardBorder: 'rgba(255, 255, 255, 0.14)',
      tileBg: 'rgba(255, 255, 255, 0.06)',
      ink: '#f0f9ff',
      inkSub: '#b8d3e4',
      inkMuted: '#88abc0',
      accent: acc.glow,
      accentDeep: acc.primary,
      trackBg: 'rgba(255, 255, 255, 0.12)'
    };
  }
  if (themeId === 'lagoon') {
    return {
      bg1: acc.deep,
      bg2: acc.primary,
      bg3: '#0f2b46',
      orb1: 'rgba(255, 255, 255, 0.22)',
      orb2: 'rgba(101, 223, 201, 0.26)',
      cardBg: 'rgba(10, 28, 46, 0.72)',
      cardBorder: 'rgba(255, 255, 255, 0.26)',
      tileBg: 'rgba(255, 255, 255, 0.11)',
      ink: '#ffffff',
      inkSub: '#ddf7f6',
      inkMuted: '#a6dbd9',
      accent: '#65dfc9',
      accentDeep: acc.primary,
      trackBg: 'rgba(255, 255, 255, 0.18)'
    };
  }
  // Signature Glass (honors Light vs Dark app mode)
  const isDark = state.preferences?.theme === 'dark';
  if (isDark) {
    return {
      bg1: '#0b1829',
      bg2: '#132a42',
      bg3: '#0c2235',
      orb1: 'rgba(101, 223, 201, 0.22)',
      orb2: 'rgba(56, 189, 248, 0.18)',
      cardBg: 'rgba(17, 36, 56, 0.85)',
      cardBorder: 'rgba(148, 226, 234, 0.22)',
      tileBg: 'rgba(255, 255, 255, 0.06)',
      ink: '#eef8fc',
      inkSub: '#b8d7e6',
      inkMuted: '#88adc0',
      accent: acc.glow,
      accentDeep: acc.primary,
      trackBg: 'rgba(255, 255, 255, 0.12)'
    };
  }
  return {
    bg1: '#5ad8cb',
    bg2: '#65dfc9',
    bg3: '#6cdbeb',
    orb1: 'rgba(255, 255, 255, 0.45)',
    orb2: 'rgba(11, 110, 122, 0.18)',
    cardBg: 'rgba(255, 255, 255, 0.88)',
    cardBorder: 'rgba(255, 255, 255, 0.92)',
    tileBg: 'rgba(235, 249, 251, 0.85)',
    ink: '#1f3c61',
    inkSub: '#3c5f82',
    inkMuted: '#5b7b99',
    accent: acc.deep,
    accentDeep: acc.primary,
    trackBg: 'rgba(31, 60, 97, 0.12)'
  };
}

function getGameCoverSource(game) {
  if (!game) return '';
  if (game.customCoverDataUrl) return game.customCoverDataUrl;
  const preset = PRESET_COVERS.find((c) => c.id === game.coverId);
  return preset?.type === 'img' ? preset.src : '';
}

function getAvatarSource() {
  if (state.profile?.customAvatarDataUrl) return state.profile.customAvatarDataUrl;
  const preset = PRESET_AVATARS.find((a) => a.id === state.profile?.avatarId);
  return preset?.type === 'img' ? preset.src : '';
}

async function generateReplayPngDataUrl(replay, themeId) {
  const W = 1600;
  const H = 960;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const pal = getReplayThemePalette(themeId);

  // Ambient backdrop gradient
  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, pal.bg1);
  bgGrad.addColorStop(0.55, pal.bg2);
  bgGrad.addColorStop(1, pal.bg3);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Decorative orbs
  const orb1 = ctx.createRadialGradient(220, 140, 20, 220, 140, 420);
  orb1.addColorStop(0, pal.orb1);
  orb1.addColorStop(1, 'transparent');
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, W, H);

  const orb2 = ctx.createRadialGradient(1380, 820, 20, 1380, 820, 460);
  orb2.addColorStop(0, pal.orb2);
  orb2.addColorStop(1, 'transparent');
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, W, H);

  // Main frosted glass frame
  const pad = 56;
  const cardX = pad;
  const cardY = pad;
  const cardW = W - pad * 2;
  const cardH = H - pad * 2;
  drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, 34);
  ctx.fillStyle = pal.cardBg;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = pal.cardBorder;
  ctx.stroke();

  const [avatarImg, coverImg] = await Promise.all([
    loadCanvasImageSafe(getAvatarSource()),
    loadCanvasImageSafe(getGameCoverSource(replay.topGame))
  ]);

  // Header: Avatar + Name + Period Badge
  const innerX = cardX + 52;
  const headerY = cardY + 48;
  const avSize = 86;

  ctx.save();
  drawRoundedRectPath(ctx, innerX, headerY, avSize, avSize, avSize / 2);
  ctx.clip();
  if (avatarImg) {
    try {
      ctx.drawImage(avatarImg, innerX, headerY, avSize, avSize);
    } catch {
      ctx.fillStyle = pal.accentDeep;
      ctx.fillRect(innerX, headerY, avSize, avSize);
    }
  } else {
    ctx.fillStyle = pal.accentDeep;
    ctx.fillRect(innerX, headerY, avSize, avSize);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 32px Poppins, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(createInitialsMonogram(state.profile.name), innerX + avSize / 2, headerY + avSize / 2);
  }
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = pal.ink;
  ctx.font = '700 36px Poppins, system-ui, sans-serif';
  ctx.fillText(state.profile.name || 'Player', innerX + avSize + 24, headerY + 38);

  ctx.fillStyle = pal.inkMuted;
  ctx.font = '500 20px Poppins, system-ui, sans-serif';
  ctx.fillText(`${state.profile.handle || '@player'} · ${state.profile.platform || 'PC'}`, innerX + avSize + 24, headerY + 70);

  // Period badge right-aligned
  const badgeText = replay.periodBadge;
  ctx.font = '700 18px Poppins, system-ui, sans-serif';
  const badgeW = Math.max(210, ctx.measureText(badgeText).width + 44);
  const badgeX = cardX + cardW - 52 - badgeW;
  const badgeY = headerY + 18;
  drawRoundedRectPath(ctx, badgeX, badgeY, badgeW, 46, 23);
  ctx.fillStyle = pal.accentDeep;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badgeText, badgeX + badgeW / 2, badgeY + 23);

  // 4 Hero KPI tiles
  const kpiY = headerY + avSize + 36;
  const kpiGap = 20;
  const kpiTotalW = cardW - 104;
  const kpiW = (kpiTotalW - kpiGap * 3) / 4;
  const kpiH = 120;
  const kpis = [
    [formatHoursLabel(replay.totalHours), 'Hours Played'],
    [String(replay.completedCount), 'Games Completed'],
    [`${replay.longestStreak}d`, 'Best Goal Streak'],
    [String(replay.sessionsCount), 'Sessions Logged']
  ];
  kpis.forEach(([val, lbl], i) => {
    const x = innerX + i * (kpiW + kpiGap);
    drawRoundedRectPath(ctx, x, kpiY, kpiW, kpiH, 20);
    ctx.fillStyle = pal.tileBg;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = pal.cardBorder;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = pal.accent;
    ctx.font = '700 40px Poppins, system-ui, sans-serif';
    ctx.fillText(val, x + 24, kpiY + 58);

    ctx.fillStyle = pal.inkMuted;
    ctx.font = '500 17px Poppins, system-ui, sans-serif';
    ctx.fillText(lbl, x + 24, kpiY + 94);
  });

  // Middle 2 Columns: Signature Game Spotlight (left) + Top Played List (right)
  const midY = kpiY + kpiH + 28;
  const midH = 384;
  const leftW = Math.round(kpiTotalW * 0.45);
  const rightX = innerX + leftW + 24;
  const rightW = kpiTotalW - leftW - 24;

  // Spotlight Box
  drawRoundedRectPath(ctx, innerX, midY, leftW, midH, 24);
  ctx.fillStyle = pal.tileBg;
  ctx.fill();
  ctx.strokeStyle = pal.cardBorder;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = pal.accent;
  ctx.font = '700 15px Poppins, system-ui, sans-serif';
  ctx.fillText('SIGNATURE GAME SPOTLIGHT', innerX + 28, midY + 38);

  if (replay.topGame) {
    const covX = innerX + 28;
    const covY = midY + 60;
    const covS = 128;
    ctx.save();
    drawRoundedRectPath(ctx, covX, covY, covS, covS, 20);
    ctx.clip();
    if (coverImg) {
      try {
        ctx.drawImage(coverImg, covX, covY, covS, covS);
      } catch {
        ctx.fillStyle = pal.accentDeep;
        ctx.fillRect(covX, covY, covS, covS);
      }
    } else {
      ctx.fillStyle = pal.accentDeep;
      ctx.fillRect(covX, covY, covS, covS);
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 42px Poppins, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(createInitialsMonogram(replay.topGame.title), covX + covS / 2, covY + covS / 2);
    }
    ctx.restore();

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = pal.ink;
    ctx.font = '700 28px Poppins, system-ui, sans-serif';
    const gTitle = replay.topGame.title.length > 22
      ? `${replay.topGame.title.slice(0, 21)}…`
      : replay.topGame.title;
    ctx.fillText(gTitle, covX + covS + 22, covY + 42);

    ctx.fillStyle = pal.inkSub;
    ctx.font = '500 18px Poppins, system-ui, sans-serif';
    ctx.fillText(
      `${replay.topGame.platform} · ${replay.topGame.genre || 'Adventure'}`,
      covX + covS + 22,
      covY + 76
    );

    ctx.fillStyle = pal.accent;
    ctx.font = '700 24px Poppins, system-ui, sans-serif';
    const rateTxt = replay.topGame.rating > 0 ? ` · ★ ${replay.topGame.rating}/5` : '';
    ctx.fillText(`${formatHoursLabel(replay.topGameHours)} played${rateTxt}`, covX + covS + 22, covY + 114);

    if (replay.signatureQuote) {
      drawRoundedRectPath(ctx, innerX + 28, covY + covS + 26, leftW - 56, 126, 16);
      ctx.fillStyle = pal.cardBg;
      ctx.fill();
      ctx.fillStyle = pal.inkSub;
      ctx.font = 'italic 500 18px Poppins, system-ui, sans-serif';
      const quote = `"${replay.signatureQuote}"`;
      const words = quote.split(' ');
      let line = '';
      let lineY = covY + covS + 64;
      let linesDrawn = 0;
      words.forEach((word) => {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > leftW - 104 && linesDrawn < 2) {
          ctx.fillText(line, innerX + 48, lineY);
          line = word;
          lineY += 28;
          linesDrawn += 1;
        } else {
          line = test;
        }
      });
      if (line && linesDrawn < 3) {
        ctx.fillText(line.length > 52 ? `${line.slice(0, 50)}…` : line, innerX + 48, lineY);
      }
    }
  } else {
    ctx.fillStyle = pal.inkMuted;
    ctx.font = '500 20px Poppins, system-ui, sans-serif';
    ctx.fillText('Log game sessions to highlight your #1 game.', innerX + 28, midY + 110);
  }

  // Right Box: Top Played Games Bars
  drawRoundedRectPath(ctx, rightX, midY, rightW, midH, 24);
  ctx.fillStyle = pal.tileBg;
  ctx.fill();
  ctx.strokeStyle = pal.cardBorder;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = pal.accent;
  ctx.font = '700 15px Poppins, system-ui, sans-serif';
  ctx.fillText('MOST PLAYED TITLES', rightX + 28, midY + 38);

  const barStartY = midY + 64;
  const barRowStep = 60;
  const trackW = rightW - 56;
  if (replay.topGames.length === 0) {
    ctx.fillStyle = pal.inkMuted;
    ctx.font = '500 19px Poppins, system-ui, sans-serif';
    ctx.fillText('No playtime recorded for this period yet.', rightX + 28, barStartY + 30);
  } else {
    replay.topGames.forEach((item, idx) => {
      const y = barStartY + idx * barRowStep;
      ctx.fillStyle = pal.ink;
      ctx.font = '600 18px Poppins, system-ui, sans-serif';
      const titleTxt = `${idx + 1}. ${item.game.title}`;
      ctx.textAlign = 'left';
      ctx.fillText(titleTxt.length > 36 ? `${titleTxt.slice(0, 34)}…` : titleTxt, rightX + 28, y + 18);

      ctx.fillStyle = pal.inkSub;
      ctx.textAlign = 'right';
      ctx.font = '700 18px Poppins, system-ui, sans-serif';
      ctx.fillText(formatHoursLabel(item.hours), rightX + rightW - 28, y + 18);

      drawRoundedRectPath(ctx, rightX + 28, y + 30, trackW, 12, 6);
      ctx.fillStyle = pal.trackBg;
      ctx.fill();

      const fillW = Math.max(16, (trackW * item.sharePct) / 100);
      drawRoundedRectPath(ctx, rightX + 28, y + 30, fillW, 12, 6);
      ctx.fillStyle = idx === 0 ? pal.accentDeep : pal.accent;
      ctx.fill();
    });
  }

  // Bottom Highlights Strip
  const botY = midY + midH + 28;
  ctx.textAlign = 'left';
  ctx.fillStyle = pal.inkMuted;
  ctx.font = '500 17px Poppins, system-ui, sans-serif';
  const highlights = [
    `Top Platform: ${replay.topPlatform}${replay.topPlatformShare > 0 ? ` (${replay.topPlatformShare}%)` : ''}`,
    `Top Genre: ${replay.topGenre}`,
    `Favorite Mood: ${replay.topMoodLabel}`,
    `Badges: ${replay.unlockedBadgesCount}/${replay.totalBadgesCount}`
  ].join('   ·   ');
  ctx.fillText(highlights, innerX, botY + 26);

  ctx.textAlign = 'right';
  ctx.fillStyle = pal.accent;
  ctx.font = '700 17px Poppins, system-ui, sans-serif';
  ctx.fillText('FM GLASS · LOCAL REPLAY', cardX + cardW - 52, botY + 26);

  return canvas.toDataURL('image/png');
}

async function downloadReplayPng(replay, themeId) {
  try {
    const dataUrl = await generateReplayPngDataUrl(replay, themeId);
    const a = document.createElement('a');
    a.href = dataUrl;
    const slug = replay.isAllTime ? 'all-time' : String(ui.replayYear);
    a.download = `fm-glass-replay-${slug}.png`;
    a.click();
    showToast('Downloaded Gaming Replay PNG');
  } catch {
    showToast('Could not render Replay PNG in this browser.');
  }
}

async function previewReplayPng(replay, themeId) {
  try {
    const dataUrl = await generateReplayPngDataUrl(replay, themeId);
    openLightbox(dataUrl, `${replay.periodLabel} · Snapshot Preview`);
  } catch {
    showToast('Could not preview Replay PNG.');
  }
}

async function copyReplayRecap(replay) {
  const lines = [
    `FM Glass — ${replay.periodLabel} (${state.profile.name})`,
    `• Total Hours: ${formatHoursLabel(replay.totalHours)} across ${replay.sessionsCount} sessions`,
    `• Completed: ${replay.completedCount} games · Best Streak: ${replay.longestStreak}d`,
    replay.topGame ? `• #1 Game: ${replay.topGame.title} (${formatHoursLabel(replay.topGameHours)})` : '',
    `• Top Platform: ${replay.topPlatform} · Top Genre: ${replay.topGenre} · Mood: ${replay.topMoodLabel}`,
    `• Badges Unlocked: ${replay.unlockedBadgesCount}/${replay.totalBadgesCount}`
  ].filter(Boolean);
  const text = lines.join('\n');
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast('Copied Replay summary to clipboard');
  } catch {
    showToast('Clipboard permission denied in browser.');
  }
}

function renderStatsReplayView(allSessions) {
  const years = getAvailableReplayYears(allSessions);
  const yearChoice = ui.replayYear === 'all' || years.includes(Number(ui.replayYear))
    ? String(ui.replayYear)
    : 'all';
  ui.replayYear = yearChoice;

  const themeId = ['signature', 'lagoon', 'obsidian'].includes(ui.replayTheme)
    ? ui.replayTheme
    : 'signature';
  ui.replayTheme = themeId;

  const replay = computeReplaySnapshot(yearChoice, allSessions);

  const wrap = document.createElement('div');
  wrap.className = 'stats-dashboard replay-view';

  // Controls Bar
  const ctrlPanel = document.createElement('section');
  ctrlPanel.className = 'stats-panel replay-controls-panel';
  const ctrlHead = document.createElement('div');
  ctrlHead.className = 'stats-panel-head';

  const ctrlLeft = document.createElement('div');
  ctrlLeft.className = 'replay-filter-stack';

  const periodGroup = document.createElement('div');
  periodGroup.className = 'filter-group';
  periodGroup.setAttribute('role', 'group');
  periodGroup.setAttribute('aria-label', 'Replay time period');
  [['all', 'All-Time'], ...years.map((y) => [String(y), String(y)])].forEach(([val, lbl]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${yearChoice === val ? ' is-active' : ''}`;
    btn.textContent = lbl;
    btn.setAttribute('aria-pressed', String(yearChoice === val));
    btn.addEventListener('click', () => {
      ui.replayYear = val;
      renderStatsView();
    });
    periodGroup.append(btn);
  });

  const styleGroup = document.createElement('div');
  styleGroup.className = 'filter-group';
  styleGroup.setAttribute('role', 'group');
  styleGroup.setAttribute('aria-label', 'Replay card visual theme');
  [
    ['signature', 'Signature Glass'],
    ['lagoon', 'Lagoon'],
    ['obsidian', 'Obsidian']
  ].forEach(([id, lbl]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${themeId === id ? ' is-active' : ''}`;
    btn.textContent = lbl;
    btn.setAttribute('aria-pressed', String(themeId === id));
    btn.addEventListener('click', () => {
      ui.replayTheme = id;
      renderStatsView();
    });
    styleGroup.append(btn);
  });

  ctrlLeft.append(periodGroup, styleGroup);

  const actions = document.createElement('div');
  actions.className = 'replay-export-actions';

  const previewBtn = document.createElement('button');
  previewBtn.type = 'button';
  previewBtn.id = 'previewReplayPngBtn';
  previewBtn.className = 'btn btn-secondary btn-sm';
  previewBtn.textContent = 'Preview PNG';
  previewBtn.addEventListener('click', () => previewReplayPng(replay, themeId));

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.id = 'copyReplaySummaryBtn';
  copyBtn.className = 'btn btn-secondary btn-sm';
  copyBtn.textContent = 'Copy Recap';
  copyBtn.addEventListener('click', () => copyReplayRecap(replay));

  const dlBtn = document.createElement('button');
  dlBtn.type = 'button';
  dlBtn.id = 'downloadReplayPngBtn';
  dlBtn.className = 'btn btn-primary btn-sm';
  dlBtn.textContent = 'Download PNG';
  dlBtn.addEventListener('click', () => downloadReplayPng(replay, themeId));

  actions.append(previewBtn, copyBtn, dlBtn);
  ctrlHead.append(ctrlLeft, actions);
  ctrlPanel.append(ctrlHead);

  // Visual Replay Showcase Card
  const card = document.createElement('article');
  card.className = `replay-card theme--${themeId}`;
  card.id = 'replayCardPreview';

  const cardTop = document.createElement('div');
  cardTop.className = 'replay-card-head';
  const userIdent = document.createElement('div');
  userIdent.className = 'replay-user-ident';
  const avWrap = document.createElement('div');
  avWrap.className = 'replay-avatar';
  avWrap.append(renderAvatarNode(state.profile.avatarId, state.profile.customAvatarDataUrl, state.profile.name));
  const userCopy = document.createElement('div');
  userCopy.className = 'replay-user-copy';
  const uName = document.createElement('h2');
  uName.textContent = state.profile.name;
  const uMeta = document.createElement('span');
  uMeta.textContent = `${state.profile.handle || '@player'} · ${state.profile.platform || 'PS5'}`;
  userCopy.append(uName, uMeta);
  userIdent.append(avWrap, userCopy);

  const periodPill = document.createElement('span');
  periodPill.className = 'replay-period-badge';
  periodPill.textContent = replay.periodBadge;
  cardTop.append(userIdent, periodPill);

  // 4 Hero Metrics inside Card
  const kpiGrid = document.createElement('div');
  kpiGrid.className = 'replay-kpi-grid';
  [
    [formatHoursLabel(replay.totalHours), 'Hours Played'],
    [String(replay.completedCount), 'Completed Games'],
    [`${replay.longestStreak}d`, 'Best Goal Streak'],
    [String(replay.sessionsCount), 'Sessions Logged']
  ].forEach(([val, lbl]) => {
    const tile = document.createElement('div');
    tile.className = 'replay-kpi-tile';
    const v = document.createElement('strong');
    v.textContent = val;
    const l = document.createElement('span');
    l.textContent = lbl;
    tile.append(v, l);
    kpiGrid.append(tile);
  });

  // 2-col Spotlight + Top Played
  const mainGrid = document.createElement('div');
  mainGrid.className = 'replay-main-grid';

  const spotlight = document.createElement('div');
  spotlight.className = 'replay-spotlight-box';
  const spTag = document.createElement('span');
  spTag.className = 'replay-box-eyebrow';
  spTag.textContent = 'SIGNATURE GAME SPOTLIGHT';
  spotlight.append(spTag);

  if (replay.topGame && replay.totalHours > 0) {
    const spHero = document.createElement('div');
    spHero.className = 'replay-spotlight-hero';
    const cov = document.createElement('div');
    cov.className = 'replay-spotlight-cover';
    cov.append(renderCoverNode(replay.topGame.coverId, replay.topGame.customCoverDataUrl, replay.topGame.title, replay.topGame.coverUrl));

    const spInfo = document.createElement('div');
    spInfo.className = 'replay-spotlight-info';
    const spTitle = document.createElement('h3');
    spTitle.textContent = replay.topGame.title;
    const spMeta = document.createElement('p');
    spMeta.textContent = `${replay.topGame.platform} · ${replay.topGame.genre || 'Adventure'}`;
    const spHours = document.createElement('strong');
    spHours.textContent = `${formatHoursLabel(replay.topGameHours)} played${replay.topGame.rating > 0 ? ` · ★ ${replay.topGame.rating}/5` : ''}`;
    spInfo.append(spTitle, spMeta, spHours);
    spHero.append(cov, spInfo);
    spotlight.append(spHero);

    if (replay.signatureQuote) {
      const qBox = document.createElement('blockquote');
      qBox.className = 'replay-quote-box';
      qBox.textContent = `"${replay.signatureQuote}"`;
      spotlight.append(qBox);
    }
  } else {
    const emptyP = document.createElement('p');
    emptyP.className = 'replay-empty-copy';
    emptyP.textContent = 'No playtime recorded in this period yet. Log sessions on your active games to populate this Replay card.';
    spotlight.append(emptyP);
  }

  const topBox = document.createElement('div');
  topBox.className = 'replay-top-box';
  const topTag = document.createElement('span');
  topTag.className = 'replay-box-eyebrow';
  topTag.textContent = 'MOST PLAYED TITLES';
  topBox.append(topTag);

  if (replay.topGames.length === 0) {
    const emptyTop = document.createElement('p');
    emptyTop.className = 'replay-empty-copy';
    emptyTop.textContent = 'No games with hours logged in this window.';
    topBox.append(emptyTop);
  } else {
    const barsList = document.createElement('div');
    barsList.className = 'replay-bars-list';
    replay.topGames.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = 'replay-bar-row';
      const labelRow = document.createElement('div');
      labelRow.className = 'replay-bar-head';
      const t = document.createElement('span');
      t.textContent = `${idx + 1}. ${item.game.title}`;
      const h = document.createElement('strong');
      h.textContent = formatHoursLabel(item.hours);
      labelRow.append(t, h);

      const track = document.createElement('div');
      track.className = 'replay-bar-track';
      const fill = document.createElement('div');
      fill.className = 'replay-bar-fill';
      fill.style.width = `${Math.max(8, item.sharePct)}%`;
      track.append(fill);

      row.append(labelRow, track);
      barsList.append(row);
    });
    topBox.append(barsList);
  }

  mainGrid.append(spotlight, topBox);

  // Bottom Insights Bar
  const footerGrid = document.createElement('div');
  footerGrid.className = 'replay-highlights-grid';
  [
    ['Top Platform', `${replay.topPlatform}${replay.topPlatformShare > 0 ? ` (${replay.topPlatformShare}%)` : ''}`],
    ['Top Genre', replay.topGenre],
    ['Peak Month', replay.peakMonth],
    ['Favorite Mood', replay.topMoodLabel],
    ['Avg Rating', replay.avgRating === '—' ? '—' : `★ ${replay.avgRating}`],
    ['Badges Earned', `${replay.unlockedBadgesCount}/${replay.totalBadgesCount}`]
  ].forEach(([k, v]) => {
    const cell = document.createElement('div');
    cell.className = 'replay-highlight-cell';
    const lbl = document.createElement('span');
    lbl.textContent = k;
    const val = document.createElement('strong');
    val.textContent = v;
    cell.append(lbl, val);
    footerGrid.append(cell);
  });

  card.append(cardTop, kpiGrid, mainGrid, footerGrid);
  wrap.append(ctrlPanel, card);
  dom.contentArea.replaceChildren(wrap);
}

function renderLibraryInsightsView() {
  const games = state.games;
  const sessions = getAllSessions();
  const shelves = getShelves();
  const queueIds = getPlayQueueIds();

  const totalGames = games.length;
  const completedGames = games.filter((g) => g.status === 'Completed');
  const backlogAndPaused = games.filter((g) => g.status === 'Backlog' || g.status === 'Paused');
  const playingGames = games.filter((g) => g.status === 'Playing');
  const completionRate = totalGames > 0 ? Math.round((completedGames.length / totalGames) * 100) : 0;
  const totalHours = Math.round(games.reduce((s, g) => s + Number(g.hours || 0), 0) * 10) / 10;
  const avgGameHours = totalGames > 0 ? Math.round((totalHours / totalGames) * 10) / 10 : 0;

  // 30-day session pace
  const cutoff30 = Date.now() - 1000 * 60 * 60 * 24 * 30;
  const hours30d = sessions
    .filter((s) => Number(s.createdAt) >= cutoff30)
    .reduce((s, x) => s + Number(x.hours || 0), 0);
  const weeklyPace = Math.round((hours30d / 4.3) * 10) / 10;
  const completedWithHours = completedGames.filter((g) => Number(g.hours || 0) > 0);
  const avgFinishHours = completedWithHours.length > 0
    ? Math.round((completedWithHours.reduce((s, g) => s + Number(g.hours), 0) / completedWithHours.length) * 10) / 10
    : 22;

  const queueGames = queueIds
    .map((id) => games.find((g) => g.id === id))
    .filter(Boolean);
  const estQueueHoursLeft = queueGames.reduce((sum, g) => {
    const pctDone = Math.max(0, Math.min(100, Number(g.progress || 0)));
    const remainingFactor = Math.max(0.15, (100 - pctDone) / 100);
    return sum + avgFinishHours * remainingFactor;
  }, 0);
  const estQueueWeeks = weeklyPace > 0 ? Math.max(1, Math.round(estQueueHoursLeft / weeklyPace)) : 0;

  const wrap = document.createElement('div');
  wrap.className = 'stats-dashboard library-insights-view';

  // KPI Strip
  const kpi = document.createElement('section');
  kpi.className = 'stats-kpi-grid';
  [
    [String(totalGames), 'Tracked Titles'],
    [`${completionRate}%`, 'Completion Rate'],
    [formatHoursLabel(avgGameHours), 'Avg Hours / Game'],
    [String(queueGames.length), 'In Play Queue']
  ].forEach(([val, lbl]) => {
    const item = document.createElement('div');
    item.className = 'stat-item';
    const v = document.createElement('span');
    v.className = 'stat-value';
    v.textContent = val;
    const l = document.createElement('span');
    l.className = 'stat-label';
    l.textContent = lbl;
    item.append(v, l);
    kpi.append(item);
  });

  // Backlog Forecast & Pace Card
  const forecastPanel = document.createElement('section');
  forecastPanel.className = 'stats-panel insights-forecast-panel';
  const fHead = document.createElement('div');
  fHead.className = 'stats-panel-head';
  const fTitleWrap = document.createElement('div');
  fTitleWrap.className = 'achievements-title-wrap';
  const fTitle = document.createElement('h2');
  fTitle.textContent = 'Backlog Pace & Queue Forecast';
  const fMeta = document.createElement('span');
  fMeta.className = 'stats-panel-meta';
  fMeta.textContent = completedWithHours.length > 0
    ? `Estimated using your ${formatHoursLabel(avgFinishHours)} avg per completed game`
    : `Estimated using ${formatHoursLabel(avgFinishHours)} baseline per title`;
  fTitleWrap.append(fTitle, fMeta);

  const fActions = document.createElement('div');
  fActions.className = 'insight-head-actions';
  const queueBtn = document.createElement('button');
  queueBtn.type = 'button';
  queueBtn.className = 'btn btn-secondary btn-sm';
  queueBtn.textContent = 'Open Play Queue';
  queueBtn.addEventListener('click', () => {
    ui.librarySubView = 'collection';
    renderApp();
  });
  const pickBtn = document.createElement('button');
  pickBtn.type = 'button';
  pickBtn.className = 'btn btn-primary btn-sm';
  pickBtn.textContent = 'Pick Next';
  pickBtn.addEventListener('click', () => openBacklogPicker());
  fActions.append(queueBtn, pickBtn);
  fHead.append(fTitleWrap, fActions);

  const fGrid = document.createElement('div');
  fGrid.className = 'insights-forecast-grid';
  [
    ['30-Day Pace', weeklyPace > 0 ? `${formatHoursLabel(weeklyPace)} / wk` : 'No recent sessions'],
    ['Active vs Backlog', `${playingGames.length} Playing · ${backlogAndPaused.length} Waiting`],
    ['Queue Burn-Down', queueGames.length === 0 ? 'Queue empty' : estQueueWeeks > 0 ? `~${estQueueWeeks} ${estQueueWeeks === 1 ? 'week' : 'weeks'} (${formatHoursLabel(Math.round(estQueueHoursLeft))} left)` : `${formatHoursLabel(Math.round(estQueueHoursLeft))} est.`]
  ].forEach(([k, v]) => {
    const tile = document.createElement('div');
    tile.className = 'habit-stat-tile';
    const lbl = document.createElement('span');
    lbl.textContent = k;
    const val = document.createElement('strong');
    val.textContent = v;
    tile.append(lbl, val);
    fGrid.append(tile);
  });
  forecastPanel.append(fHead, fGrid);

  // Custom Shelves Breakdown
  const shelvesPanel = document.createElement('section');
  shelvesPanel.className = 'stats-panel';
  const shHead = document.createElement('div');
  shHead.className = 'stats-panel-head';
  const shTitle = document.createElement('h2');
  shTitle.textContent = 'Custom Shelves Breakdown';
  const manageBtn = document.createElement('button');
  manageBtn.type = 'button';
  manageBtn.className = 'btn btn-secondary btn-sm';
  manageBtn.textContent = 'Manage Shelves';
  manageBtn.addEventListener('click', () => openShelfManagerModal());
  shHead.append(shTitle, manageBtn);

  const shelvesGrid = document.createElement('div');
  shelvesGrid.className = 'insights-shelves-grid';
  if (shelves.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'helper-text';
    empty.textContent = 'Create custom shelves to organize your collection and track progress per collection.';
    shelvesPanel.append(shHead, empty);
  } else {
    shelves.forEach((shelf) => {
      const members = games.filter((g) => (g.shelfIds || []).includes(shelf.id));
      const sHours = Math.round(members.reduce((s, g) => s + Number(g.hours || 0), 0) * 10) / 10;
      const avgPct = members.length
        ? Math.round(members.reduce((s, g) => s + Number(g.progress || 0), 0) / members.length)
        : 0;

      const card = document.createElement('div');
      card.className = 'insight-shelf-card';
      const top = document.createElement('div');
      top.className = 'insight-shelf-top';
      const ident = document.createElement('div');
      ident.className = 'insight-shelf-ident';
      const dot = document.createElement('span');
      dot.className = `shelf-dot shelf-color--${shelf.color}`;
      const name = document.createElement('strong');
      name.textContent = shelf.name;
      ident.append(dot, name);

      const filterBtn = document.createElement('button');
      filterBtn.type = 'button';
      filterBtn.className = 'link-btn-inline';
      filterBtn.textContent = 'Open →';
      filterBtn.addEventListener('click', () => {
        ui.librarySubView = 'collection';
        ui.shelfFilter = shelf.id;
        ui.statusFilter = 'All';
        renderApp();
      });
      top.append(ident, filterBtn);

      const meta = document.createElement('p');
      meta.className = 'insight-shelf-meta';
      meta.textContent = `${members.length} ${members.length === 1 ? 'game' : 'games'} · ${formatHoursLabel(sHours)} · ${avgPct}% avg progress`;

      const track = document.createElement('div');
      track.className = 'meter-track';
      const fill = document.createElement('div');
      fill.className = 'meter-fill';
      fill.style.width = `${avgPct}%`;
      track.append(fill);

      card.append(top, meta, track);
      shelvesGrid.append(card);
    });
    shelvesPanel.append(shHead, shelvesGrid);
  }

  // Bottom 2-col: Top Tags Matrix + Priority Backlog Picks
  const lowerGrid = document.createElement('div');
  lowerGrid.className = 'stats-grid-two';

  const tagsPanel = document.createElement('section');
  tagsPanel.className = 'stats-panel';
  const tHead = document.createElement('div');
  tHead.className = 'stats-panel-head';
  const tTitle = document.createElement('h2');
  tTitle.textContent = 'Library Tags Explorer';
  const tMeta = document.createElement('span');
  tMeta.className = 'stats-panel-meta';
  tMeta.textContent = 'Click any tag to filter Collection';
  tHead.append(tTitle, tMeta);

  const tagMap = new Map();
  games.forEach((g) => {
    (g.tags || []).forEach((tag) => {
      const cur = tagMap.get(tag) || { count: 0, hours: 0 };
      cur.count += 1;
      cur.hours = Math.round((cur.hours + Number(g.hours || 0)) * 10) / 10;
      tagMap.set(tag, cur);
    });
  });
  const topTags = [...tagMap.entries()].sort((a, b) => b[1].count - a[1].count || b[1].hours - a[1].hours).slice(0, 12);

  const tagGrid = document.createElement('div');
  tagGrid.className = 'insight-tags-cloud';
  if (topTags.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'helper-text';
    empty.textContent = 'Add tags inside Edit Game to slice your collection by mood, co-op, or genre.';
    tagsPanel.append(tHead, empty);
  } else {
    topTags.forEach(([tag, info]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'insight-tag-btn';
      btn.textContent = `#${tag} · ${info.count} (${formatHoursLabel(info.hours)})`;
      btn.addEventListener('click', () => {
        ui.librarySubView = 'collection';
        ui.search = tag;
        dom.searchInput.value = tag;
        renderApp();
      });
      tagGrid.append(btn);
    });
    tagsPanel.append(tHead, tagGrid);
  }

  const prioPanel = document.createElement('section');
  prioPanel.className = 'stats-panel';
  const pHead = document.createElement('div');
  pHead.className = 'stats-panel-head';
  const pTitle = document.createElement('h2');
  pTitle.textContent = 'High-Priority Backlog Picks';
  const pMeta = document.createElement('span');
  pMeta.className = 'stats-panel-meta';
  pMeta.textContent = `${backlogAndPaused.length} waiting`;
  pHead.append(pTitle, pMeta);

  const prioList = document.createElement('div');
  prioList.className = 'rank-list';
  const priorityRank = { High: 0, Normal: 1, Low: 2 };
  const topBacklog = [...backlogAndPaused]
    .sort((a, b) => (priorityRank[a.priority] ?? 1) - (priorityRank[b.priority] ?? 1) || a.progress - b.progress)
    .slice(0, 4);

  if (topBacklog.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'helper-text';
    empty.textContent = 'Your backlog is clear! Add upcoming titles or mark goals complete.';
    prioPanel.append(pHead, empty);
  } else {
    topBacklog.forEach((g) => {
      const row = document.createElement('div');
      row.className = 'rank-row insight-pick-row';
      const left = document.createElement('div');
      left.className = 'insight-pick-copy';
      const rt = document.createElement('span');
      rt.className = 'rank-title';
      rt.textContent = g.title;
      const rs = document.createElement('span');
      rs.className = 'insight-pick-meta';
      rs.textContent = `${g.platform} · ${g.priority || 'Normal'} priority · ${g.progress}%`;
      left.append(rt, rs);

      const act = document.createElement('button');
      act.type = 'button';
      act.className = 'btn btn-secondary btn-sm';
      const inQ = isGameInQueue(g.id);
      act.textContent = inQ ? 'In Queue' : '+ Queue';
      act.addEventListener('click', () => {
        toggleGameInQueue(g.id);
        renderLibraryInsightsView();
      });
      row.append(left, act);
      prioList.append(row);
    });
    prioPanel.append(pHead, prioList);
  }

  lowerGrid.append(tagsPanel, prioPanel);
  wrap.append(kpi, forecastPanel, shelvesPanel, lowerGrid);
  dom.contentArea.replaceChildren(wrap);
}

function showD3Tooltip(event, datum, metric) {
  if (!dom.d3Tooltip) return;
  const titleEl = document.createElement('strong');
  titleEl.className = 'd3-tooltip-title';
  const swatch = document.createElement('span');
  swatch.className = 'd3-tooltip-swatch';
  swatch.style.background = datum.color;
  titleEl.append(swatch, document.createTextNode(datum.plat));

  const lines = [
    `${formatHoursLabel(datum.hours)} played (${datum.hoursShare}%)`,
    `${datum.count} ${datum.count === 1 ? 'game' : 'games'}`,
    `${formatHoursLabel(datum.avgHours)} avg per game`
  ];
  const metricLine = metric === 'games'
    ? `${datum.share}% of total games`
    : metric === 'avg'
      ? `${datum.share}% of avg total`
      : '';
  if (metricLine) lines.push(metricLine);

  const list = document.createElement('div');
  list.className = 'd3-tooltip-lines';
  lines.forEach((txt) => {
    const row = document.createElement('span');
    row.textContent = txt;
    list.append(row);
  });

  dom.d3Tooltip.replaceChildren(titleEl, list);
  dom.d3Tooltip.hidden = false;

  const pad = 14;
  const rect = dom.d3Tooltip.getBoundingClientRect();
  let x = (event?.clientX || window.innerWidth / 2) + pad;
  let y = (event?.clientY || window.innerHeight / 2) - rect.height - 10;
  if (x + rect.width > window.innerWidth - 12) x = window.innerWidth - rect.width - 12;
  if (x < 12) x = 12;
  if (y < 12) y = (event?.clientY || 0) + pad;
  dom.d3Tooltip.style.left = `${x}px`;
  dom.d3Tooltip.style.top = `${y}px`;
}

function buildPlatformD3Panel() {
  const metric = ui.platformChartMetric || 'hours';
  const known = ['PS5', 'PC', 'Xbox', 'Switch'];
  const extra = [...new Set(state.games.map((g) => g.platform).filter((p) => p && !known.includes(p)))];
  const platforms = [...known, ...extra];

  const rawRows = platforms.map((plat) => {
    const subset = state.games.filter((g) => g.platform === plat);
    const hours = Math.round(subset.reduce((sum, g) => sum + Number(g.hours || 0), 0) * 10) / 10;
    const count = subset.length;
    const avgHours = count > 0 ? Math.round((hours / count) * 10) / 10 : 0;
    return {
      plat,
      hours,
      count,
      avgHours,
      color: PLATFORM_COLOR_VARS[plat] || 'var(--range-1)'
    };
  });

  const totalHoursAll = Math.max(0, rawRows.reduce((s, r) => s + r.hours, 0));
  const data = rawRows.map((r) => ({
    ...r,
    value: metric === 'games' ? r.count : metric === 'avg' ? r.avgHours : r.hours,
    hoursShare: totalHoursAll > 0 ? Math.round((r.hours / totalHoursAll) * 100) : 0
  }));

  const totalMetric = Math.round(data.reduce((s, d) => s + d.value, 0) * 10) / 10;
  data.forEach((d) => {
    d.share = totalMetric > 0 ? Math.round((d.value / totalMetric) * 100) : 0;
  });

  const overallAvg = state.games.length > 0
    ? Math.round((totalHoursAll / state.games.length) * 10) / 10
    : 0;
  const formatValue = (val) => (metric === 'games' ? String(val) : formatHoursLabel(val));
  const centerDefaultVal = metric === 'games'
    ? String(state.games.length)
    : metric === 'avg'
      ? formatHoursLabel(overallAvg)
      : formatHoursLabel(totalHoursAll);
  const centerDefaultSub = metric === 'games'
    ? 'Total Games'
    : metric === 'avg'
      ? 'Avg / Game'
      : 'Total Hours';

  const panel = document.createElement('section');
  panel.className = 'stats-panel d3-platform-panel';
  panel.id = 'platformBreakdownPanel';

  const head = document.createElement('div');
  head.className = 'stats-panel-head d3-panel-head';
  const titleWrap = document.createElement('div');
  titleWrap.className = 'achievements-title-wrap';
  const title = document.createElement('h2');
  title.textContent = 'Platform Breakdown';
  const meta = document.createElement('span');
  meta.className = 'stats-panel-meta';
  meta.textContent = metric === 'games'
    ? 'Games tracked across platforms (D3.js)'
    : metric === 'avg'
      ? 'Average hours per game by platform (D3.js)'
      : 'Hours played per gaming platform (D3.js)';
  titleWrap.append(title, meta);

  const metricToggle = document.createElement('div');
  metricToggle.className = 'filter-group d3-metric-toggle';
  metricToggle.setAttribute('role', 'group');
  metricToggle.setAttribute('aria-label', 'Platform chart metric');
  [
    ['hours', 'Hours'],
    ['games', 'Games'],
    ['avg', 'Avg / Game']
  ].forEach(([id, label]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${metric === id ? ' is-active' : ''}`;
    btn.textContent = label;
    btn.setAttribute('aria-pressed', String(metric === id));
    btn.addEventListener('click', () => {
      hideD3Tooltip();
      ui.platformChartMetric = id;
      renderStatsView();
    });
    metricToggle.append(btn);
  });
  head.append(titleWrap, metricToggle);

  const chartGrid = document.createElement('div');
  chartGrid.className = 'd3-platform-grid';

  const donutHost = document.createElement('div');
  donutHost.className = 'd3-donut-host';
  const barHost = document.createElement('div');
  barHost.className = 'd3-bar-host';

  const legend = document.createElement('div');
  legend.className = 'd3-platform-legend';

  chartGrid.append(donutHost, barHost);
  panel.append(head, chartGrid, legend);

  const d3Lib = window.d3;
  if (!d3Lib) {
    const fallback = document.createElement('p');
    fallback.className = 'helper-text';
    fallback.textContent = 'Chart library unavailable. Refresh the page to load D3 charts.';
    chartGrid.replaceChildren(fallback);
    return panel;
  }

  // ---- D3 Donut Chart ----
  const donutSize = 220;
  const radius = 84;
  const innerRadius = 56;
  const arcBase = d3Lib.arc().innerRadius(innerRadius).outerRadius(radius).cornerRadius(7);
  const arcHover = d3Lib.arc().innerRadius(innerRadius).outerRadius(radius + 7).cornerRadius(7);

  const donutSvg = d3Lib.select(donutHost)
    .append('svg')
    .attr('viewBox', `0 0 ${donutSize} ${donutSize}`)
    .attr('class', 'd3-donut-svg')
    .attr('role', 'img')
    .attr('aria-label', 'Donut chart of gaming hours by platform');

  const gDonut = donutSvg.append('g')
    .attr('transform', `translate(${donutSize / 2}, ${donutSize / 2})`);

  const nonZero = data.filter((d) => d.value > 0);
  if (nonZero.length === 0) {
    gDonut.append('circle')
      .attr('r', (radius + innerRadius) / 2)
      .attr('fill', 'none')
      .attr('stroke', 'var(--range-track)')
      .attr('stroke-width', radius - innerRadius);
  }

  const pie = d3Lib.pie()
    .sort(null)
    .value((d) => d.value)
    .padAngle(nonZero.length > 1 ? 0.035 : 0);

  const arcs = gDonut.selectAll('path.d3-slice')
    .data(nonZero.length > 0 ? pie(nonZero) : [])
    .enter()
    .append('path')
    .attr('class', 'd3-slice')
    .attr('fill', (d) => d.data.color)
    .attr('tabindex', 0)
    .attr('aria-label', (d) => `${d.data.plat}: ${formatValue(d.data.value)}, ${d.data.share}%`)
    .attr('d', arcBase)
    .style('cursor', 'pointer')
    .transition()
    .duration(480)
    .attrTween('d', function (d) {
      const interp = d3Lib.interpolate({ startAngle: d.startAngle, endAngle: d.startAngle }, d);
      return (t) => arcBase(interp(t));
    });
  void arcs;

  const centerVal = gDonut.append('text')
    .attr('class', 'd3-donut-value')
    .attr('text-anchor', 'middle')
    .attr('dy', '-0.05em')
    .text(centerDefaultVal);

  const centerSub = gDonut.append('text')
    .attr('class', 'd3-donut-label')
    .attr('text-anchor', 'middle')
    .attr('dy', '1.45em')
    .text(centerDefaultSub);

  // ---- D3 Horizontal Bar Chart ----
  const barW = 460;
  const rowH = 52;
  const margin = { top: 8, right: 86, bottom: 26, left: 66 };
  const innerW = barW - margin.left - margin.right;
  const innerH = data.length * rowH;
  const barH = innerH + margin.top + margin.bottom;

  const xScale = d3Lib.scaleLinear()
    .domain([0, Math.max(1, d3Lib.max(data, (d) => d.value) || 0) * 1.1])
    .nice(4)
    .range([0, innerW]);

  const yScale = d3Lib.scaleBand()
    .domain(data.map((d) => d.plat))
    .range([0, innerH])
    .padding(0.38);

  const barSvg = d3Lib.select(barHost)
    .append('svg')
    .attr('viewBox', `0 0 ${barW} ${barH}`)
    .attr('class', 'd3-bar-svg')
    .attr('role', 'img')
    .attr('aria-label', 'Horizontal bar chart comparing hours played across platforms');

  const gBar = barSvg.append('g')
    .attr('transform', `translate(${margin.left}, ${margin.top})`);

  // Vertical dashed gridlines + bottom tick labels
  const ticks = xScale.ticks(4);
  gBar.selectAll('line.d3-grid-line')
    .data(ticks)
    .enter()
    .append('line')
    .attr('class', 'd3-grid-line')
    .attr('x1', (t) => xScale(t))
    .attr('x2', (t) => xScale(t))
    .attr('y1', 0)
    .attr('y2', innerH);

  gBar.selectAll('text.d3-axis-tick')
    .data(ticks)
    .enter()
    .append('text')
    .attr('class', 'd3-axis-tick')
    .attr('x', (t) => xScale(t))
    .attr('y', innerH + 18)
    .attr('text-anchor', 'middle')
    .text((t) => (metric === 'games' ? String(t) : `${t}h`));

  const barGroups = gBar.selectAll('g.d3-bar-row')
    .data(data)
    .enter()
    .append('g')
    .attr('class', 'd3-bar-row')
    .attr('transform', (d) => `translate(0, ${yScale(d.plat)})`)
    .attr('tabindex', 0)
    .attr('aria-label', (d) => `${d.plat}: ${formatValue(d.value)} (${d.count} games)`)
    .style('cursor', 'pointer');

  barGroups.append('text')
    .attr('class', 'd3-bar-plat')
    .attr('x', -12)
    .attr('y', yScale.bandwidth() / 2)
    .attr('dy', '0.35em')
    .attr('text-anchor', 'end')
    .text((d) => d.plat);

  barGroups.append('rect')
    .attr('class', 'd3-bar-track')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', innerW)
    .attr('height', yScale.bandwidth())
    .attr('rx', 8);

  barGroups.append('rect')
    .attr('class', 'd3-bar-fill')
    .attr('x', 0)
    .attr('y', 0)
    .attr('height', yScale.bandwidth())
    .attr('rx', 8)
    .attr('fill', (d) => d.color)
    .attr('width', 0)
    .transition()
    .duration(460)
    .attr('width', (d) => (d.value > 0 ? Math.max(8, xScale(d.value)) : 0));

  barGroups.append('text')
    .attr('class', 'd3-bar-val')
    .attr('x', innerW + 10)
    .attr('y', yScale.bandwidth() / 2)
    .attr('dy', '0.35em')
    .text((d) => (metric === 'games'
      ? `${d.count} (${d.share}%)`
      : `${formatValue(d.value)} · ${d.share}%`));

  // ---- Interactive Legend Pills ----
  const legendItems = data.map((d) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'd3-legend-pill';
    btn.dataset.plat = d.plat;
    const dot = document.createElement('span');
    dot.className = 'd3-legend-dot';
    dot.style.background = d.color;
    const name = document.createElement('span');
    name.textContent = d.plat;
    const stat = document.createElement('strong');
    stat.textContent = formatValue(d.value);
    btn.append(dot, name, stat);
    legend.append(btn);
    return btn;
  });

  // ---- Synchronized Highlight Handler ----
  function setActivePlatform(plat, event) {
    if (!plat) {
      gDonut.selectAll('path.d3-slice')
        .interrupt()
        .style('opacity', 1)
        .transition()
        .duration(140)
        .attr('d', arcBase);
      gBar.selectAll('g.d3-bar-row').style('opacity', 1);
      legendItems.forEach((b) => b.classList.remove('is-active'));
      centerVal.text(centerDefaultVal);
      centerSub.text(centerDefaultSub);
      hideD3Tooltip();
      return;
    }

    const match = data.find((d) => d.plat === plat);
    if (!match) return;

    gDonut.selectAll('path.d3-slice')
      .interrupt()
      .style('opacity', (d) => (d.data.plat === plat ? 1 : 0.35))
      .transition()
      .duration(140)
      .attr('d', (d) => (d.data.plat === plat ? arcHover(d) : arcBase(d)));

    gBar.selectAll('g.d3-bar-row')
      .style('opacity', (d) => (d.plat === plat ? 1 : 0.4));

    legendItems.forEach((b) => b.classList.toggle('is-active', b.dataset.plat === plat));
    centerVal.text(formatValue(match.value));
    centerSub.text(`${match.plat} · ${match.share}%`);
    if (event) showD3Tooltip(event, match, metric);
  }

  gDonut.selectAll('path.d3-slice')
    .on('pointerenter', (event, d) => setActivePlatform(d.data.plat, event))
    .on('pointermove', (event, d) => showD3Tooltip(event, d.data, metric))
    .on('pointerleave', () => setActivePlatform(null))
    .on('focus', (event, d) => setActivePlatform(d.data.plat, null))
    .on('blur', () => setActivePlatform(null));

  barGroups
    .on('pointerenter', (event, d) => setActivePlatform(d.plat, event))
    .on('pointermove', (event, d) => showD3Tooltip(event, d, metric))
    .on('pointerleave', () => setActivePlatform(null))
    .on('focus', (_event, d) => setActivePlatform(d.plat, null))
    .on('blur', () => setActivePlatform(null));

  legendItems.forEach((btn) => {
    const plat = btn.dataset.plat;
    btn.addEventListener('pointerenter', (e) => setActivePlatform(plat, e));
    btn.addEventListener('pointerleave', () => setActivePlatform(null));
    btn.addEventListener('focus', () => setActivePlatform(plat, null));
    btn.addEventListener('blur', () => setActivePlatform(null));
  });

  return panel;
}

function createBadgeIconSvg(iconName, size = 20) {
  return makeSvgElement(size, size, '0 0 24 24', (svg, ns) => {
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');

    const pathsByIcon = {
      spark: ['M12 2v4', 'M12 18v4', 'M4.93 4.93l2.83 2.83', 'M16.24 16.24l2.83 2.83', 'M2 12h4', 'M18 12h4', 'M4.93 19.07l2.83-2.83', 'M16.24 7.76l2.83-2.83'],
      clock: ['M12 6v6l4 2'],
      flame: ['M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2.5 1.5-4.5 2.5-6 .5 1.5 1.5 2 2.5 2 .5-2 0-5 0-7z'],
      shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'M9 12l2 2 4-4'],
      bolt: ['M13 2L3 14h9l-1 8 10-12h-9l1-8z'],
      crown: ['M3 18h18l-2-10-4.5 4L12 5l-2.5 7L5 8l-2 10z', 'M3 21h18'],
      check: ['M20 6L9 17l-5-5'],
      flag: ['M4 22V4', 'M4 4h11l-2 5 2 5H4'],
      trophy: ['M6 9H4.5a2.5 2.5 0 0 1 0-5H6', 'M18 9h1.5a2.5 2.5 0 0 0 0-5H18', 'M6 4h12v6a6 6 0 0 1-12 0V4z', 'M12 16v5', 'M8 21h8'],
      medal: ['M12 8v-5', 'M8 3h8', 'M9 14l2 2 4-4'],
      star: ['M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'],
      gem: ['M6 3h12l4 6-10 12L2 9l4-6z', 'M2 9h20', 'M12 21L8 9l4-6 4 6-4 12z']
    };

    if (iconName === 'clock') {
      const c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', '12');
      c.setAttribute('cy', '12');
      c.setAttribute('r', '9');
      svg.append(c);
    } else if (iconName === 'medal') {
      const c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', '12');
      c.setAttribute('cy', '14');
      c.setAttribute('r', '6');
      svg.append(c);
    }

    (pathsByIcon[iconName] || pathsByIcon.trophy).forEach((d) => {
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('d', d);
      svg.append(p);
    });
  });
}

function buildAchievementsPanel() {
  const metrics = getAchievementMetrics();
  const unlockedMap = state.achievements?.unlocked || {};
  const unlockedCount = ACHIEVEMENTS_CATALOG.filter((b) => Boolean(unlockedMap[b.id])).length;
  const totalCount = ACHIEVEMENTS_CATALOG.length;

  const panel = document.createElement('section');
  panel.className = 'stats-panel achievements-panel';
  panel.id = 'achievementsPanel';

  const head = document.createElement('div');
  head.className = 'stats-panel-head';
  const titleWrap = document.createElement('div');
  titleWrap.className = 'achievements-title-wrap';
  const title = document.createElement('h2');
  title.textContent = 'Achievements & Badges';
  const meta = document.createElement('span');
  meta.className = 'stats-panel-meta';
  meta.textContent = `${unlockedCount} of ${totalCount} unlocked`;
  titleWrap.append(title, meta);

  const filterRow = document.createElement('div');
  filterRow.className = 'filter-group achievements-filters';
  filterRow.setAttribute('role', 'group');
  filterRow.setAttribute('aria-label', 'Filter achievements');
  ['All', 'Unlocked', 'Locked', 'Hours', 'Completed'].forEach((label) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `filter-btn${ui.achievementFilter === label ? ' is-active' : ''}`;
    btn.textContent = label;
    btn.setAttribute('aria-pressed', String(ui.achievementFilter === label));
    btn.addEventListener('click', () => {
      ui.achievementFilter = label;
      renderStatsView();
    });
    filterRow.append(btn);
  });

  head.append(titleWrap, filterRow);

  const overallTrack = document.createElement('div');
  overallTrack.className = 'meter-track achievements-overall-track';
  const overallFill = document.createElement('div');
  overallFill.className = 'meter-fill';
  overallFill.style.width = `${totalCount > 0 ? Math.round((unlockedCount / totalCount) * 100) : 0}%`;
  overallTrack.append(overallFill);

  const filtered = ACHIEVEMENTS_CATALOG.filter((badge) => {
    const isUnlocked = Boolean(unlockedMap[badge.id]);
    if (ui.achievementFilter === 'Unlocked') return isUnlocked;
    if (ui.achievementFilter === 'Locked') return !isUnlocked;
    if (ui.achievementFilter === 'Hours') return badge.category === 'hours' || badge.category === 'combo';
    if (ui.achievementFilter === 'Completed') return badge.category === 'completed' || badge.category === 'combo';
    return true;
  });

  const grid = document.createElement('div');
  grid.className = 'badge-grid';

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'helper-text';
    empty.textContent = 'No badges match this filter yet. Keep playing to unlock more.';
    panel.append(head, overallTrack, empty);
    return panel;
  }

  filtered.forEach((badge) => {
    const unlockedAt = unlockedMap[badge.id] || 0;
    const isUnlocked = unlockedAt > 0;

    const card = document.createElement('article');
    card.className = `badge-card${isUnlocked ? ' is-unlocked' : ' is-locked'} tier--${badge.tier}`;

    const emblem = document.createElement('div');
    emblem.className = `badge-emblem${isUnlocked ? ' is-unlocked' : ''} tier--${badge.tier}`;
    emblem.append(createBadgeIconSvg(badge.icon, 22));

    const body = document.createElement('div');
    body.className = 'badge-body';

    const topRow = document.createElement('div');
    topRow.className = 'badge-top-row';
    const bTitle = document.createElement('h3');
    bTitle.className = 'badge-title';
    bTitle.textContent = badge.title;
    const tierTag = document.createElement('span');
    tierTag.className = `badge-tier tier--${badge.tier}`;
    tierTag.textContent = badge.tier.charAt(0).toUpperCase() + badge.tier.slice(1);
    topRow.append(bTitle, tierTag);

    const desc = document.createElement('p');
    desc.className = 'badge-desc';
    desc.textContent = badge.description;

    body.append(topRow, desc);

    if (isUnlocked) {
      const unlockedLabel = document.createElement('p');
      unlockedLabel.className = 'badge-status is-unlocked';
      const dateStr = new Date(unlockedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
      unlockedLabel.textContent = `Unlocked ${dateStr}`;
      body.append(unlockedLabel);
    } else {
      let pct = 0;
      let progressText = '';
      if (badge.category === 'hours') {
        pct = Math.min(100, (metrics.totalHours / badge.targetHours) * 100);
        progressText = `${formatHoursLabel(metrics.totalHours)} / ${badge.targetHours}h`;
      } else if (badge.category === 'completed') {
        pct = Math.min(100, (metrics.completedCount / badge.targetCompleted) * 100);
        progressText = `${metrics.completedCount} / ${badge.targetCompleted} games`;
      } else {
        const hPct = Math.min(1, metrics.totalHours / badge.targetHours);
        const cPct = Math.min(1, metrics.completedCount / badge.targetCompleted);
        pct = Math.min(100, ((hPct + cPct) / 2) * 100);
        progressText = `${formatHoursLabel(metrics.totalHours)} / ${badge.targetHours}h · ${metrics.completedCount} / ${badge.targetCompleted} done`;
      }

      const pTrack = document.createElement('div');
      pTrack.className = 'meter-track badge-progress-track';
      const pFill = document.createElement('div');
      pFill.className = 'meter-fill';
      pFill.style.width = `${Math.round(pct)}%`;
      pTrack.append(pFill);

      const pLabel = document.createElement('p');
      pLabel.className = 'badge-status';
      pLabel.textContent = progressText;
      body.append(pTrack, pLabel);
    }

    card.append(emblem, body);
    grid.append(card);
  });

  panel.append(head, overallTrack, grid);
  return panel;
}

function queueAchievementPopup(badge) {
  if (!ui.achievementQueue) ui.achievementQueue = [];
  ui.achievementQueue.push(badge);
  if (!ui.achievementToastActive) {
    showNextAchievementPopup();
  }
}

function showNextAchievementPopup() {
  if (!ui.achievementQueue || ui.achievementQueue.length === 0) {
    ui.achievementToastActive = false;
    dom.achievementToast.hidden = true;
    return;
  }
  ui.achievementToastActive = true;
  const badge = ui.achievementQueue.shift();
  dom.achievementToast.className = `achievement-toast tier--${badge.tier}`;
  dom.achievementToastEmblem.className = `achievement-toast-emblem badge-emblem is-unlocked tier--${badge.tier}`;
  dom.achievementToastEmblem.replaceChildren(createBadgeIconSvg(badge.icon, 20));
  dom.achievementToastTitle.textContent = badge.title;
  dom.achievementToastDesc.textContent = badge.description;
  dom.achievementToast.hidden = false;

  if (ui.achievementToastTimer) clearTimeout(ui.achievementToastTimer);
  ui.achievementToastTimer = setTimeout(() => {
    dom.achievementToast.hidden = true;
    ui.achievementToastTimer = setTimeout(showNextAchievementPopup, 260);
  }, 4200);
}

function jumpToAchievements() {
  if (ui.achievementToastTimer) clearTimeout(ui.achievementToastTimer);
  dom.achievementToast.hidden = true;
  ui.achievementToastActive = false;
  ui.achievementQueue = [];
  ui.tab = 'stats';
  ui.statsSubView = 'overview';
  closeMobileSidebar();
  closeAllModals();
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('achievementsPanel');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function getMonthlyGoalStats() {
  const sessions = getAllSessions();
  const now = new Date();
  const curMonth = now.getMonth();
  const curYear = now.getFullYear();
  const daysInMonth = new Date(curYear, curMonth + 1, 0).getDate();
  const daysLeft = Math.max(1, daysInMonth - now.getDate() + 1);

  const monthHours = Math.round(
    sessions
      .filter((s) => {
        const d = new Date(s.createdAt);
        return d.getMonth() === curMonth && d.getFullYear() === curYear;
      })
      .reduce((sum, s) => sum + Number(s.hours || 0), 0) * 10
  ) / 10;

  const monthCompleted = state.games.filter((g) => {
    if (g.status !== 'Completed') return false;
    const ts = g.completedAt || g.updatedAt;
    if (!ts) return false;
    const d = new Date(ts);
    return d.getMonth() === curMonth && d.getFullYear() === curYear;
  }).length;

  const hoursTarget = Math.max(1, Number(state.preferences?.goals?.monthlyHours) || 25);
  const completedTarget = Math.max(1, Number(state.preferences?.goals?.monthlyCompleted) || 2);
  const hoursPct = Math.min(100, (monthHours / hoursTarget) * 100);
  const completedPct = Math.min(100, (monthCompleted / completedTarget) * 100);
  const hoursLeft = Math.max(0, Math.round((hoursTarget - monthHours) * 10) / 10);
  const dailyPace = Math.round((hoursLeft / daysLeft) * 10) / 10;
  const completedLeft = Math.max(0, completedTarget - monthCompleted);

  return {
    monthName: now.toLocaleDateString(undefined, { month: 'long' }),
    monthShort: now.toLocaleDateString(undefined, { month: 'short' }),
    daysLeft,
    monthHours,
    monthCompleted,
    hoursTarget,
    completedTarget,
    hoursPct,
    completedPct,
    hoursLeft,
    dailyPace,
    completedLeft
  };
}

function createProgressRingSvg({ size, strokeWidth, pct, colorVar, label, subLabel = '', compact = false, ariaLabel = '' }) {
  const ns = 'http://www.w3.org/2000/svg';
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, pct));
  const offset = c - (clamped / 100) * c;

  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  svg.setAttribute('width', String(size));
  svg.setAttribute('height', String(size));
  svg.setAttribute('class', compact ? 'goal-ring-svg goal-ring-svg--mini' : 'goal-ring-svg');
  if (ariaLabel) {
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', ariaLabel);
  } else {
    svg.setAttribute('aria-hidden', 'true');
  }

  const track = document.createElementNS(ns, 'circle');
  track.setAttribute('cx', String(size / 2));
  track.setAttribute('cy', String(size / 2));
  track.setAttribute('r', String(r));
  track.setAttribute('fill', 'none');
  track.setAttribute('stroke', 'var(--range-track)');
  track.setAttribute('stroke-width', String(strokeWidth));

  const progress = document.createElementNS(ns, 'circle');
  progress.setAttribute('cx', String(size / 2));
  progress.setAttribute('cy', String(size / 2));
  progress.setAttribute('r', String(r));
  progress.setAttribute('fill', 'none');
  progress.setAttribute('stroke', colorVar);
  progress.setAttribute('stroke-width', String(strokeWidth));
  progress.setAttribute('stroke-linecap', 'round');
  progress.setAttribute('stroke-dasharray', c.toFixed(2));
  progress.setAttribute('stroke-dashoffset', offset.toFixed(2));
  progress.setAttribute('class', 'goal-ring-progress');
  progress.setAttribute('transform', `rotate(-90 ${size / 2} ${size / 2})`);

  svg.append(track, progress);

  if (compact) {
    const t = document.createElementNS(ns, 'text');
    t.setAttribute('x', String(size / 2));
    t.setAttribute('y', String(size / 2));
    t.setAttribute('dy', '0.35em');
    t.setAttribute('text-anchor', 'middle');
    t.setAttribute('class', 'goal-ring-mini-val');
    t.textContent = clamped >= 100 ? '✓' : `${Math.round(clamped)}`;
    svg.append(t);
  } else {
    const v = document.createElementNS(ns, 'text');
    v.setAttribute('x', String(size / 2));
    v.setAttribute('y', String(size / 2));
    v.setAttribute('dy', subLabel ? '-0.02em' : '0.35em');
    v.setAttribute('text-anchor', 'middle');
    v.setAttribute('class', 'goal-ring-val');
    v.textContent = label;
    svg.append(v);

    if (subLabel) {
      const s = document.createElementNS(ns, 'text');
      s.setAttribute('x', String(size / 2));
      s.setAttribute('y', String(size / 2));
      s.setAttribute('dy', '1.45em');
      s.setAttribute('text-anchor', 'middle');
      s.setAttribute('class', 'goal-ring-sub');
      s.textContent = subLabel;
      svg.append(s);
    }
  }

  return svg;
}

function jumpToMonthlyGoals() {
  ui.tab = 'stats';
  ui.statsSubView = 'overview';
  closeMobileSidebar();
  closeAllModals();
  renderApp();
  requestAnimationFrame(() => {
    const el = document.getElementById('monthlyGoalsPanel');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

// ---------- Live Play Session Timer & PWA ----------

const BASE_DOCUMENT_TITLE = 'FM Glass Website';
let timerTickInterval = null;
let deferredInstallPrompt = null;
let renderedStripCoverKey = '';

function getTimerElapsedMs(timer) {
  if (!timer) return 0;
  const base = Math.max(0, Number(timer.elapsedMs) || 0);
  if (timer.isRunning && timer.startedAt) {
    return base + Math.max(0, Date.now() - Number(timer.startedAt));
  }
  return base;
}

function formatTimerClock(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  return [hrs, mins, secs].map((n) => String(n).padStart(2, '0')).join(':');
}

function renderActiveSessionStrip() {
  if (!dom.activeSessionStrip) return;
  const timer = state.activeTimer;
  const game = timer ? state.games.find((g) => g.id === timer.gameId) : null;
  if (!timer || !game) {
    if (timer && !game) {
      state.activeTimer = null;
      saveState({ trackChange: false });
      syncTimerInterval();
    }
    dom.activeSessionStrip.hidden = true;
    renderedStripCoverKey = '';
    if (document.title !== BASE_DOCUMENT_TITLE) {
      document.title = BASE_DOCUMENT_TITLE;
    }
    return;
  }

  dom.activeSessionStrip.hidden = false;
  const elapsedMs = getTimerElapsedMs(timer);
  const clockText = formatTimerClock(elapsedMs);
  const coverKey = `${game.id}:${game.coverId}:${game.customCoverDataUrl ? 'custom' : (game.coverUrl || 'preset')}`;

  if (renderedStripCoverKey !== coverKey && dom.sessionStripCover) {
    dom.sessionStripCover.replaceChildren(
      renderCoverNode(game.coverId, game.customCoverDataUrl, game.title, game.coverUrl)
    );
    renderedStripCoverKey = coverKey;
  }

  if (dom.sessionStripTitle) dom.sessionStripTitle.textContent = game.title;
  if (dom.sessionStripState) {
    dom.sessionStripState.textContent = timer.isRunning ? 'Playing now' : 'Paused';
  }
  if (dom.sessionStripClock) dom.sessionStripClock.textContent = clockText;
  if (dom.sessionLiveDot) {
    dom.sessionLiveDot.classList.toggle('is-paused', !timer.isRunning);
  }
  if (dom.sessionPauseBtn) {
    dom.sessionPauseBtn.textContent = timer.isRunning ? 'Pause' : 'Resume';
  }

  if (dom.sessionAlertsBtn && dom.sessionAlertsLabel) {
    const mins = Number(state.preferences.timerAlertMins) || 0;
    dom.sessionAlertsLabel.textContent = mins > 0 ? `${mins}m` : 'Off';
    dom.sessionAlertsBtn.classList.toggle('is-muted', mins === 0);
  }

  // Gentle timer break & milestone alerts
  if (timer.isRunning) {
    const breakEveryMins = Number(state.preferences.timerAlertMins) || 0;
    const elapsedMins = Math.floor(elapsedMs / 60000);
    if (breakEveryMins > 0 && elapsedMins >= breakEveryMins) {
      const milestone = Math.floor(elapsedMins / breakEveryMins) * breakEveryMins;
      if (milestone > (timer.lastAlertMilestoneMins || 0)) {
        timer.lastAlertMilestoneMins = milestone;
        saveState({ trackChange: false });
        playGentleChime();
        const label = milestone >= 60 && milestone % 60 === 0
          ? `${milestone / 60}h`
          : `${milestone}m`;
        showToast(
          `Playing ${game.title} for ${label} — time for a quick stretch?`,
          'Take a Break',
          () => {
            if (state.activeTimer?.isRunning) toggleTimerPause();
          }
        );
      }
    }
  }

  document.title = timer.isRunning
    ? `▶ ${clockText} · FM Glass`
    : `❚❚ ${clockText} · FM Glass`;

  renderFocusOverlay();
}

let renderedFocusCoverKey = '';

function renderFocusOverlay() {
  if (!dom.focusOverlayBackdrop || dom.focusOverlayBackdrop.hidden) return;
  const timer = state.activeTimer;
  const game = timer ? state.games.find((g) => g.id === timer.gameId) : null;
  if (!timer || !game) {
    closeModal('focusOverlayBackdrop');
    renderedFocusCoverKey = '';
    return;
  }

  const elapsedMs = getTimerElapsedMs(timer);
  const clockText = formatTimerClock(elapsedMs);
  const coverKey = `${game.id}:${game.coverId}:${game.customCoverDataUrl ? 'custom' : (game.coverUrl || 'preset')}`;
  if (renderedFocusCoverKey !== coverKey && dom.focusGameCover) {
    dom.focusGameCover.replaceChildren(
      renderCoverNode(game.coverId, game.customCoverDataUrl, game.title, game.coverUrl)
    );
    renderedFocusCoverKey = coverKey;
  }

  if (dom.focusLiveDot) dom.focusLiveDot.classList.toggle('is-paused', !timer.isRunning);
  if (dom.focusStatusText) dom.focusStatusText.textContent = timer.isRunning ? 'NOW PLAYING' : 'PAUSED';
  if (dom.focusPauseBtn) dom.focusPauseBtn.textContent = timer.isRunning ? 'Pause' : 'Resume';
  if (dom.focusGameTitle) dom.focusGameTitle.textContent = game.title;
  if (dom.focusGameMeta) {
    const parts = [game.platform, game.genre || 'Adventure', formatHoursLabel(game.hours)];
    dom.focusGameMeta.textContent = parts.join(' · ');
  }
  if (dom.focusClockDisplay) dom.focusClockDisplay.textContent = clockText;

  const chimesOn = state.preferences?.soundChimes !== false;
  if (dom.focusChimeToggleBtn) {
    dom.focusChimeToggleBtn.textContent = chimesOn ? 'Chimes: On' : 'Chimes: Off';
    dom.focusChimeToggleBtn.setAttribute('aria-pressed', String(chimesOn));
    dom.focusChimeToggleBtn.classList.toggle('is-active', chimesOn);
  }

  if (dom.focusBreakMeta) {
    const breakMins = Number(state.preferences.timerAlertMins) || 0;
    if (breakMins <= 0) {
      dom.focusBreakMeta.textContent = 'Break reminders off';
    } else {
      const intervalMs = breakMins * 60000;
      const remMs = intervalMs - (elapsedMs % intervalMs);
      const remMin = Math.floor(remMs / 60000);
      const remSec = Math.floor((remMs % 60000) / 1000);
      dom.focusBreakMeta.textContent = `Next break chime in ${remMin}m ${String(remSec).padStart(2, '0')}s · Every ${breakMins}m`;
    }
  }

  if (dom.focusProgressRange && document.activeElement !== dom.focusProgressRange) {
    dom.focusProgressRange.value = String(game.progress || 0);
    dom.focusProgressRange.style.setProperty('--fill', `${game.progress || 0}%`);
  }
  if (dom.focusProgressReadout) dom.focusProgressReadout.textContent = `${game.progress || 0}%`;

  if (dom.focusLiveNoteInput && document.activeElement !== dom.focusLiveNoteInput) {
    dom.focusLiveNoteInput.value = ui.focusNoteDraft || '';
  }

  if (dom.focusChecklistHost && dom.focusChecklistCount) {
    const goals = Array.isArray(game.checklist) ? game.checklist : [];
    const done = goals.filter((c) => c.done).length;
    dom.focusChecklistCount.textContent = `${done}/${goals.length}`;
    if (goals.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'focus-checklist-empty';
      empty.textContent = 'No goals yet — add quest goals inside Play History.';
      dom.focusChecklistHost.replaceChildren(empty);
    } else {
      dom.focusChecklistHost.replaceChildren(
        ...goals.map((item) => {
          const row = document.createElement('label');
          row.className = `focus-checklist-item${item.done ? ' is-done' : ''}`;
          const cb = document.createElement('input');
          cb.type = 'checkbox';
          cb.checked = Boolean(item.done);
          cb.addEventListener('change', () => {
            pushUndoSnapshot(`Toggle focus goal on ${game.title}`);
            item.done = cb.checked;
            game.updatedAt = Date.now();
            saveState();
            renderFocusOverlay();
            if (ui.tab === 'games') renderGamesView(true);
            else if (ui.tab === 'library') renderGamesView(false);
          });
          const span = document.createElement('span');
          span.textContent = item.text;
          row.append(cb, span);
          return row;
        })
      );
    }
  }
}

function openFocusOverlay() {
  if (!state.activeTimer) {
    const firstPlaying = state.games.find((g) => g.status === 'Playing');
    if (firstPlaying) {
      startGameTimer(firstPlaying.id);
    } else {
      showToast('Start a play timer on any game to open Focus Mode');
      return;
    }
  }
  renderedFocusCoverKey = '';
  openModal('focusOverlayBackdrop');
  renderFocusOverlay();
}

function playGentleChime(kind = 'break', options = {}) {
  if (!options.force && state.preferences?.soundChimes === false) return;
  window.__fmLastChime = { kind, at: Date.now() };
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notesByKind = {
      start: [523.25, 659.25, 783.99],
      break: [528, 660],
      complete: [523.25, 659.25, 783.99, 1046.5]
    };
    const notes = notesByKind[kind] || notesByKind.break;
    const baseTime = ctx.currentTime + 0.02;
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const start = baseTime + i * 0.11;
      const dur = i === notes.length - 1 ? 0.55 : 0.28;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.065, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + dur + 0.02);
    });
    setTimeout(() => {
      ctx.close?.().catch(() => {});
    }, 1400);
  } catch {
    // Audio optional if blocked by browser autoplay policy
  }
}

function syncTimerInterval() {
  if (timerTickInterval) {
    clearInterval(timerTickInterval);
    timerTickInterval = null;
  }
  if (state.activeTimer && state.activeTimer.isRunning) {
    timerTickInterval = setInterval(() => {
      renderActiveSessionStrip();
    }, 1000);
  }
}

function startGameTimer(gameId) {
  const target = state.games.find((g) => g.id === gameId);
  if (!target) return;

  if (state.activeTimer && state.activeTimer.gameId !== gameId) {
    const existingMs = getTimerElapsedMs(state.activeTimer);
    if (existingMs >= 60000) {
      openFinishTimerModal();
      showToast('Finish or discard your active session before switching games.');
      return;
    }
  }

  if (target.status === 'Backlog' || target.status === 'Paused') {
    target.status = 'Playing';
    target.completedAt = 0;
    target.updatedAt = Date.now();
  }

  ui.focusNoteDraft = '';
  state.activeTimer = {
    gameId: target.id,
    elapsedMs: 0,
    startedAt: Date.now(),
    isRunning: true,
    lastAlertMilestoneMins: 0
  };
  saveState({ trackChange: false });
  syncTimerInterval();
  playGentleChime('start');
  renderApp();
  showToast(`Started play timer for ${target.title}`);
}

function toggleTimerPause() {
  if (!state.activeTimer) return;
  if (state.activeTimer.isRunning) {
    state.activeTimer.elapsedMs = getTimerElapsedMs(state.activeTimer);
    state.activeTimer.startedAt = 0;
    state.activeTimer.isRunning = false;
  } else {
    state.activeTimer.startedAt = Date.now();
    state.activeTimer.isRunning = true;
  }
  saveState({ trackChange: false });
  syncTimerInterval();
  renderActiveSessionStrip();
  if (ui.tab === 'games') renderGamesView(true);
  else if (ui.tab === 'library') renderGamesView(false);
}

function discardActiveTimer() {
  if (!state.activeTimer) return;
  const game = state.games.find((g) => g.id === state.activeTimer.gameId);
  state.activeTimer = null;
  ui.focusNoteDraft = '';
  closeModal('focusOverlayBackdrop');
  saveState({ trackChange: false });
  syncTimerInterval();
  renderApp();
  showToast(game ? `Discarded timer for ${game.title}` : 'Play timer discarded');
}

function openFinishTimerModal() {
  if (!state.activeTimer) return;
  const game = state.games.find((g) => g.id === state.activeTimer.gameId);
  if (!game) {
    state.activeTimer = null;
    ui.focusNoteDraft = '';
    saveState({ trackChange: false });
    syncTimerInterval();
    renderActiveSessionStrip();
    return;
  }
  const elapsedMs = getTimerElapsedMs(state.activeTimer);
  const elapsedHours = Math.max(0.1, Math.round((elapsedMs / 3600000) * 10) / 10);
  const subtitleEl = document.getElementById('timerFinishSubtitle');
  const hoursInput = document.getElementById('timerFinishHours');
  const progressInput = document.getElementById('timerFinishProgress');
  const noteInput = document.getElementById('timerFinishNote');
  if (subtitleEl) subtitleEl.textContent = `${game.title} · Timed ${formatTimerClock(elapsedMs)}`;
  if (hoursInput) hoursInput.value = String(elapsedHours);
  if (progressInput) progressInput.value = String(game.progress || 0);
  if (noteInput) noteInput.value = ui.focusNoteDraft || '';
  openModal('timerFinishModalBackdrop');
}

function isStandaloneMode() {
  return window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent || '')
    || (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
}

function updateInstallButtonState() {
  if (!dom.installAppBtn) return;
  if (isStandaloneMode()) {
    dom.installAppBtn.hidden = true;
    return;
  }
  if (deferredInstallPrompt) {
    dom.installAppBtn.hidden = false;
    if (dom.installAppLabel) dom.installAppLabel.textContent = 'Install App';
    return;
  }
  if (isIosDevice()) {
    dom.installAppBtn.hidden = false;
    if (dom.installAppLabel) dom.installAppLabel.textContent = 'Add to Home Screen';
    return;
  }
  dom.installAppBtn.hidden = true;
}

function updateConnectivityState() {
  if (dom.offlinePill) {
    dom.offlinePill.hidden = navigator.onLine !== false;
  }
  renderSidebarSyncChip();
}

function initPwaAndConnectivity() {
  updateInstallButtonState();
  updateConnectivityState();

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallButtonState();
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    updateInstallButtonState();
    showToast('FM Glass installed on your device');
  });

  window.addEventListener('online', updateConnectivityState);
  window.addEventListener('offline', updateConnectivityState);

  if (dom.installAppBtn) {
    dom.installAppBtn.addEventListener('click', async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice.catch(() => null);
        deferredInstallPrompt = null;
        updateInstallButtonState();
        if (choice?.outcome === 'accepted') {
          showToast('Installing FM Glass...');
        }
      } else if (isIosDevice()) {
        openModal('iosInstallModalBackdrop');
      }
    });
  }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', { scope: '/' }).catch(() => {});
  }
}

function renderApp() {
  hideD3Tooltip();
  const headings = {
    games: ['Active Games', 'Track live progress across the games you are playing now.'],
    library: ui.librarySubView === 'insights'
      ? ['Collection Insights', 'Understand backlog pace, custom shelves, and tag distribution across your library.']
      : ['Game Library', 'Browse, filter, and organize your full game collection.'],
    stats: ui.statsSubView === 'heatmap'
      ? ['Playtime Heatmap', 'Inspect daily sessions, journal reflections, and consistency across the year.']
      : ui.statsSubView === 'replay'
        ? ['Gaming Replay', 'Explore your highlights card and export a downloadable PNG snapshot.']
        : ['Gaming Stats', 'Track monthly goals, play streaks, and hours across your library.'],
    streams: ['Live Streams', 'Follow creators and jump straight into games you want to track.'],
    new: ['New & Upcoming', 'Keep tabs on recent launches and save upcoming games to your wishlist.']
  };
  const [title, subtitle] = headings[ui.tab];
  dom.viewTitle.textContent = title;
  dom.viewSubtitle.textContent = subtitle;
  dom.mobileViewTitle.textContent = title;

  renderActiveSessionStrip();
  renderSidebar();
  renderBackupBanner();
  renderSummaryStats();
  renderDailyStreakWidget();
  renderSubviewTabs();
  renderToolbar();

  if (ui.tab === 'games') renderGamesView(true);
  else if (ui.tab === 'library') {
    if (ui.librarySubView === 'insights') renderLibraryInsightsView();
    else renderGamesView(false);
  } else if (ui.tab === 'stats') renderStatsView();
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
  if (id === 'shortcutsModalBackdrop') ui.recordingShortcutId = null;
  if (id === 'steamImportModalBackdrop') setSteamKeyTooltipOpen(false);
}

function closeAllModals() {
  [
    'gameModalBackdrop',
    'profileModalBackdrop',
    'proModalBackdrop',
    'confirmModalBackdrop',
    'streamModalBackdrop',
    'historyModalBackdrop',
    'backlogPickerModalBackdrop',
    'shortcutsModalBackdrop',
    'timerFinishModalBackdrop',
    'iosInstallModalBackdrop',
    'commandPaletteBackdrop',
    'shelfManagerModalBackdrop',
    'csvImportModalBackdrop',
    'steamImportModalBackdrop',
    'syncDiffModalBackdrop',
    'focusOverlayBackdrop',
    'releaseModalBackdrop',
    'lightboxBackdrop'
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
function renderStoreCoverBanner() {
  const banner = document.getElementById('storeCoverBanner');
  const img = document.getElementById('storeCoverPreviewImg');
  const titleEl = document.getElementById('storeCoverBannerTitle');
  const subEl = document.getElementById('storeCoverBannerSub');
  if (!banner) return;

  const hasStoreArt = !ui.pendingCustomCover && isSafeSteamImageUrl(ui.pendingStoreCoverUrl);
  banner.hidden = !hasStoreArt;
  if (!hasStoreArt) return;

  if (img) {
    img.src = ui.pendingStoreCoverUrl;
    img.alt = document.getElementById('gameTitleInput')?.value.trim() || 'Store artwork';
  }
  const meta = ui.pendingStoreMeta;
  if (titleEl) {
    titleEl.textContent = meta?.appId ? `Steam Store Art · AppID ${meta.appId}` : 'Steam Store Artwork Active';
  }
  if (subEl) {
    const bits = [];
    if (meta?.developer) bits.push(meta.developer);
    if (meta?.releaseYear) bits.push(String(meta.releaseYear));
    if (meta?.metacritic > 0) bits.push(`MC ${meta.metacritic}`);
    subEl.textContent = bits.length > 0 ? bits.join(' · ') : 'HD Store cover linked';
  }
}

function renderCoverPicker() {
  renderStoreCoverBanner();
  const container = document.getElementById('coverPicker');
  const titleHint = document.getElementById('gameTitleInput').value.trim() || 'Game';
  const hasOverride = Boolean(ui.pendingCustomCover || isSafeSteamImageUrl(ui.pendingStoreCoverUrl));
  container.replaceChildren(
    ...PRESET_COVERS.map((preset) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isSelected = !hasOverride && ui.selectedCoverId === preset.id;
      btn.className = `picker-option${isSelected ? ' is-selected' : ''}`;
      btn.title = preset.label;
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(isSelected));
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
        ui.pendingStoreCoverUrl = '';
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

function parseTagInputValue(raw) {
  return normalizeTagsList(String(raw || '').split(','));
}

function renderGameTagSuggestions() {
  const host = document.getElementById('gameTagSuggestions');
  const input = document.getElementById('gameTagsInput');
  if (!host || !input) return;

  const activeTags = parseTagInputValue(input.value);
  const activeLower = new Set(activeTags.map((t) => t.toLowerCase()));
  const pool = [...SUGGESTED_TAGS];
  state.games.forEach((g) => {
    (g.tags || []).forEach((t) => {
      if (!pool.some((p) => p.toLowerCase() === t.toLowerCase())) {
        pool.push(t);
      }
    });
  });

  host.replaceChildren(
    ...pool.slice(0, 12).map((tag) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isActive = activeLower.has(tag.toLowerCase());
      btn.className = `tag-suggest-chip${isActive ? ' is-active' : ''}`;
      btn.textContent = `#${tag}`;
      btn.setAttribute('aria-pressed', String(isActive));
      btn.addEventListener('click', () => {
        const cur = parseTagInputValue(input.value);
        const idx = cur.findIndex((item) => item.toLowerCase() === tag.toLowerCase());
        if (idx >= 0) cur.splice(idx, 1);
        else cur.push(tag);
        input.value = cur.join(', ');
        renderGameTagSuggestions();
      });
      return btn;
    })
  );
}

function renderGameShelvesPicker() {
  const host = document.getElementById('gameShelvesPicker');
  if (!host) return;
  const shelves = getShelves();
  if (shelves.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'helper-text';
    empty.textContent = 'No custom shelves yet. Click Manage Shelves to create one.';
    host.replaceChildren(empty);
    return;
  }

  host.replaceChildren(
    ...shelves.map((shelf) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const selected = ui.modalShelfIds.includes(shelf.id);
      btn.className = `modal-shelf-pill${selected ? ' is-active' : ''}`;
      btn.setAttribute('aria-pressed', String(selected));
      const dot = document.createElement('span');
      dot.className = `shelf-dot shelf-color--${shelf.color}`;
      dot.setAttribute('aria-hidden', 'true');
      const label = document.createElement('span');
      label.textContent = shelf.name;
      btn.append(dot, label);
      btn.addEventListener('click', () => {
        const idx = ui.modalShelfIds.indexOf(shelf.id);
        if (idx >= 0) ui.modalShelfIds.splice(idx, 1);
        else ui.modalShelfIds.push(shelf.id);
        renderGameShelvesPicker();
      });
      return btn;
    })
  );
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
  const tagsInput = document.getElementById('gameTagsInput');
  if (tagsInput) tagsInput.value = isEdit ? (game.tags || []).join(', ') : '';
  document.getElementById('gameTitleError').hidden = true;
  document.getElementById('modalDeleteGameBtn').hidden = !isEdit;
  document.getElementById('gameCoverUploadNote').textContent = isEdit && game.customCoverDataUrl
    ? 'Custom cover active (pick a preset to replace)'
    : isEdit && game.coverUrl
      ? 'Steam Store art active (or upload/pick a preset)'
      : 'Optional · Stored locally in your browser';

  const lookupStatus = document.getElementById('storeLookupStatus');
  if (lookupStatus) {
    lookupStatus.textContent = '';
    lookupStatus.classList.remove('is-error', 'is-success');
  }
  const resultsEl = document.getElementById('storeSearchResults');
  if (resultsEl) {
    resultsEl.hidden = true;
    resultsEl.replaceChildren();
  }

  ui.selectedCoverId = isEdit ? game.coverId : 'cover-cyan';
  ui.pendingCustomCover = isEdit ? game.customCoverDataUrl || '' : '';
  ui.pendingStoreCoverUrl = isEdit ? (game.coverUrl || '') : '';
  ui.pendingStoreMeta = isEdit && game.storeMeta ? { ...game.storeMeta } : null;
  ui.modalGameRating = isEdit ? (game.rating || 0) : 0;
  ui.modalShelfIds = isEdit
    ? [...(game.shelfIds || [])]
    : (ui.tab === 'library' && ui.shelfFilter !== 'All' ? [ui.shelfFilter] : []);
  syncModalProgressUI(isEdit ? game.progress : 0);
  renderGameRatingPicker();
  renderCoverPicker();
  renderGameTagSuggestions();
  renderGameShelvesPicker();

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
    pushUndoSnapshot(`Delete ${game.title}`);
    const [removed] = state.games.splice(idx, 1);
    if (Array.isArray(state.preferences.playQueue)) {
      state.preferences.playQueue = state.preferences.playQueue.filter((id) => id !== removed.id);
    }
    if (state.activeTimer && state.activeTimer.gameId === removed.id) {
      state.activeTimer = null;
      syncTimerInterval();
    }
    saveState();
    renderApp();
    showUndoToast(`Removed ${removed.title}`);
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
  const lastBackup = state.preferences.lastBackupAt;
  const autoCfg = state.preferences.autoBackup || { enabled: false, mode: 'changes-10' };
  const autoToggle = document.getElementById('autoBackupToggle');
  const autoMode = document.getElementById('autoBackupMode');
  if (autoToggle) autoToggle.checked = Boolean(autoCfg.enabled);
  if (autoMode) autoMode.value = autoCfg.mode || 'changes-10';
  let statusMsg = lastBackup
    ? `Last exported: ${formatSessionDate(lastBackup)}`
    : 'No backup exported yet — stored locally in your browser.';
  if (autoCfg.enabled) {
    const changes = state.preferences.changesSinceBackup || 0;
    if (autoCfg.mode === 'daily') {
      statusMsg += ' · Auto-backup: daily when active';
    } else {
      const target = autoCfg.mode === 'changes-20' ? 20 : 10;
      const left = Math.max(0, target - changes);
      statusMsg += ` · Next auto-backup in ${left} ${left === 1 ? 'edit' : 'edits'}`;
    }
  }
  document.getElementById('backupStatusText').textContent = statusMsg;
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
  coverWrap.append(renderCoverNode(game.coverId, game.customCoverDataUrl, game.title, game.coverUrl));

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
    pushUndoSnapshot(`Rate ${game.title}`);
    game.rating = nextRating;
    game.updatedAt = Date.now();
    saveState();
    renderHistoryModal();
    renderApp();
    showUndoToast(nextRating > 0 ? `Rated ${game.title} ${nextRating}/5` : `Cleared rating for ${game.title}`);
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
        pushUndoSnapshot(`Delete session from ${game.title}`);
        game.sessions = (game.sessions || []).filter((item) => item.id !== ses.id);
        game.hours = Math.max(0, Math.round((Number(game.hours || 0) - Number(ses.hours || 0)) * 10) / 10);
        game.updatedAt = Date.now();
        saveState();
        renderHistoryModal();
        renderApp();
        showUndoToast('Session removed');
      });

      row.append(main, delBtn);
      return row;
    })
  );
}

function renderChecklistPane(game) {
  const list = Array.isArray(game.checklist) ? game.checklist : [];
  const doneCount = list.filter((item) => item.done).length;
  document.getElementById('historyChecklistTabBtn').textContent = list.length > 0
    ? `Checklist (${doneCount}/${list.length})`
    : 'Checklist';
  document.getElementById('checklistSummaryText').textContent = `${doneCount} of ${list.length} completed`;
  document.getElementById('syncProgressFromChecklistBtn').disabled = list.length === 0;

  const container = document.getElementById('checklistItems');
  if (list.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'history-empty';
    empty.textContent = 'No quest or trophy goals yet. Add milestones above to track them.';
    container.replaceChildren(empty);
    return;
  }

  container.replaceChildren(
    ...list.map((item) => {
      const row = document.createElement('div');
      row.className = `checklist-row${item.done ? ' is-done' : ''}`;

      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = Boolean(item.done);
      checkbox.addEventListener('change', () => {
        pushUndoSnapshot(`Toggle goal in ${game.title}`);
        item.done = checkbox.checked;
        game.updatedAt = Date.now();
        saveState();
        renderChecklistPane(game);
        renderApp();
      });
      const span = document.createElement('span');
      span.textContent = item.text;
      label.append(checkbox, span);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'icon-btn icon-btn--danger';
      delBtn.title = 'Delete goal';
      delBtn.setAttribute('aria-label', `Delete ${item.text}`);
      delBtn.append(createIconSvg('trash'));
      delBtn.addEventListener('click', () => {
        pushUndoSnapshot(`Delete goal in ${game.title}`);
        game.checklist = (game.checklist || []).filter((c) => c.id !== item.id);
        game.updatedAt = Date.now();
        saveState();
        renderChecklistPane(game);
        renderApp();
        showUndoToast('Goal removed');
      });

      row.append(label, delBtn);
      return row;
    })
  );
}

function renderJournalMoodPicker() {
  const host = document.getElementById('journalMoodPicker');
  if (!host) return;
  host.replaceChildren(
    ...JOURNAL_MOODS.map((m) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = ui.journalMood === m.id;
      btn.className = `mood-tag-btn mood--${m.id}${active ? ' is-active' : ''}`;
      btn.textContent = m.label;
      btn.setAttribute('aria-pressed', String(active));
      btn.addEventListener('click', () => {
        ui.journalMood = m.id;
        renderJournalMoodPicker();
      });
      return btn;
    })
  );
}

function renderJournalShotPreview() {
  const wrap = document.getElementById('journalShotPreview');
  const img = document.getElementById('journalShotPreviewImg');
  if (!wrap || !img) return;
  if (ui.pendingJournalShot) {
    img.src = ui.pendingJournalShot;
    wrap.hidden = false;
  } else {
    img.removeAttribute('src');
    wrap.hidden = true;
  }
}

function openLightbox(src, caption) {
  const img = document.getElementById('lightboxImage');
  const cap = document.getElementById('lightboxCaption');
  if (!img || !cap) return;
  img.src = src;
  cap.textContent = caption || '';
  openModal('lightboxBackdrop');
}

function renderJournalPane(game) {
  const allEntries = Array.isArray(game.journal) ? game.journal : [];
  const tabBtn = document.getElementById('historyJournalTabBtn');
  if (tabBtn) {
    tabBtn.textContent = allEntries.length > 0 ? `Journal (${allEntries.length})` : 'Journal';
  }

  renderJournalMoodPicker();
  const ratingHost = document.getElementById('journalRatingPicker');
  if (ratingHost) {
    renderStarPicker(ratingHost, ui.journalRating || 0, (next) => {
      ui.journalRating = next;
      renderJournalPane(game);
    });
  }
  renderJournalShotPreview();

  const filterHost = document.getElementById('journalMoodFilter');
  if (filterHost) {
    const moodChoices = [{ id: 'All', label: 'All' }, ...JOURNAL_MOODS.filter((m) => allEntries.some((e) => e.mood === m.id))];
    filterHost.replaceChildren(
      ...moodChoices.map((m) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const active = ui.journalMoodFilter === m.id;
        btn.className = `filter-btn${active ? ' is-active' : ''}`;
        btn.textContent = m.label;
        btn.setAttribute('aria-pressed', String(active));
        btn.addEventListener('click', () => {
          ui.journalMoodFilter = m.id;
          renderJournalPane(game);
        });
        return btn;
      })
    );
  }

  const filtered = allEntries
    .filter((e) => ui.journalMoodFilter === 'All' || e.mood === ui.journalMoodFilter)
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  const sumEl = document.getElementById('journalSummaryText');
  if (sumEl) {
    sumEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'entry' : 'entries'}`;
  }

  const listEl = document.getElementById('journalList');
  if (!listEl) return;
  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'history-empty';
    empty.textContent = allEntries.length === 0
      ? 'Capture highlights, mood tags, mini reviews, or screenshots from your playthrough.'
      : 'No journal entries match this mood filter.';
    listEl.replaceChildren(empty);
    return;
  }

  listEl.replaceChildren(
    ...filtered.map((entry) => {
      const moodMeta = JOURNAL_MOODS.find((m) => m.id === entry.mood) || { id: 'focused', label: 'Focused' };
      const card = document.createElement('article');
      card.className = 'journal-entry-card';

      const head = document.createElement('div');
      head.className = 'journal-entry-head';
      const headLeft = document.createElement('div');
      headLeft.className = 'journal-entry-meta';

      const pill = document.createElement('span');
      pill.className = `mood-chip mood--${moodMeta.id}`;
      pill.textContent = moodMeta.label;
      headLeft.append(pill);

      if (entry.rating > 0) {
        const stars = document.createElement('span');
        stars.className = 'journal-entry-rating';
        stars.textContent = `★ ${entry.rating}/5`;
        headLeft.append(stars);
      }

      const dateEl = document.createElement('span');
      dateEl.className = 'history-item-date';
      dateEl.textContent = formatSessionDate(entry.createdAt);
      headLeft.append(dateEl);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'icon-btn icon-btn--danger';
      delBtn.title = 'Delete journal entry';
      delBtn.setAttribute('aria-label', 'Delete journal entry');
      delBtn.append(createIconSvg('trash'));
      delBtn.addEventListener('click', () => {
        pushUndoSnapshot(`Delete journal entry from ${game.title}`);
        game.journal = (game.journal || []).filter((j) => j.id !== entry.id);
        game.updatedAt = Date.now();
        saveState();
        renderJournalPane(game);
        renderApp();
        showUndoToast('Journal entry deleted');
      });

      head.append(headLeft, delBtn);
      card.append(head);

      if (entry.title) {
        const h3 = document.createElement('h4');
        h3.className = 'journal-entry-title';
        h3.textContent = entry.title;
        card.append(h3);
      }

      if (entry.note) {
        const p = document.createElement('p');
        p.className = 'journal-entry-note';
        p.textContent = entry.note;
        card.append(p);
      }

      if (entry.screenshotDataUrl) {
        const shotBtn = document.createElement('button');
        shotBtn.type = 'button';
        shotBtn.className = 'journal-entry-shot';
        shotBtn.setAttribute('aria-label', `Expand screenshot for ${entry.title || game.title}`);
        const img = document.createElement('img');
        img.src = entry.screenshotDataUrl;
        img.alt = entry.title || `${game.title} screenshot`;
        shotBtn.append(img);
        shotBtn.addEventListener('click', () => {
          openLightbox(entry.screenshotDataUrl, entry.title || `${game.title} · ${moodMeta.label}`);
        });
        card.append(shotBtn);
      }

      return card;
    })
  );
}

function syncHistoryModalTabs() {
  document.querySelectorAll('[data-history-tab]').forEach((btn) => {
    const active = btn.dataset.historyTab === ui.historyTab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.getElementById('historySessionsPane').hidden = ui.historyTab !== 'sessions';
  const journalPane = document.getElementById('historyJournalPane');
  if (journalPane) journalPane.hidden = ui.historyTab !== 'journal';
  document.getElementById('historyChecklistPane').hidden = ui.historyTab !== 'checklist';
}

function openHistoryModal(gameId, initialTab = 'sessions') {
  ui.historyGameId = gameId;
  ui.historyTab = initialTab;
  ui.journalMood = 'focused';
  ui.journalRating = 0;
  ui.journalMoodFilter = 'All';
  ui.pendingJournalShot = '';
  document.getElementById('sessionHoursInput').value = '1';
  document.getElementById('sessionNoteInput').value = '';
  document.getElementById('checklistItemInput').value = '';
  const jTitle = document.getElementById('journalTitleInput');
  const jNote = document.getElementById('journalNoteInput');
  if (jTitle) jTitle.value = '';
  if (jNote) jNote.value = '';
  syncHistoryModalTabs();
  renderHistoryModal();
  const game = state.games.find((g) => g.id === gameId);
  if (game) {
    renderJournalPane(game);
    renderChecklistPane(game);
  }
  openModal('historyModalBackdrop');
}

// Keyboard Shortcuts Modal
function renderShortcutsModal() {
  const list = document.getElementById('shortcutsList');
  list.replaceChildren(
    ...SHORTCUT_META.map((item) => {
      const row = document.createElement('div');
      row.className = 'shortcut-row';
      const lbl = document.createElement('span');
      lbl.textContent = item.label;

      const btn = document.createElement('button');
      btn.type = 'button';
      const isRec = ui.recordingShortcutId === item.id;
      btn.className = `shortcut-record-btn${isRec ? ' is-recording' : ''}`;
      btn.textContent = isRec ? 'Press key...' : formatKeyLabel(state.preferences.shortcuts[item.id]);
      btn.addEventListener('click', () => {
        ui.recordingShortcutId = isRec ? null : item.id;
        renderShortcutsModal();
      });

      row.append(lbl, btn);
      return row;
    })
  );
}

function openShortcutsModal() {
  ui.recordingShortcutId = null;
  renderShortcutsModal();
  openModal('shortcutsModalBackdrop');
}

function toggleQuickAddBar(forceState) {
  if (ui.tab !== 'games' && ui.tab !== 'library') {
    ui.tab = 'games';
  }
  ui.quickAddOpen = typeof forceState === 'boolean' ? forceState : !ui.quickAddOpen;
  renderApp();
  if (ui.quickAddOpen) {
    setTimeout(() => dom.quickAddTitle.focus(), 30);
  }
}

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function saveLocalCheckpoint(silent = false) {
  try {
    const payload = {
      savedAt: Date.now(),
      state: cloneJsonSafe(state)
    };
    localStorage.setItem(CHECKPOINT_STORAGE_KEY, JSON.stringify(payload));
    recordSyncLog('Saved local diff checkpoint');
    if (!silent) showToast('Saved local checkpoint for future diffs');
    return true;
  } catch {
    if (!silent) showToast('Could not save checkpoint (storage full)');
    return false;
  }
}

function exportJsonBackup() {
  state.preferences.lastBackupAt = Date.now();
  state.preferences.changesSinceBackup = 0;
  saveState({ isBackupAction: true, syncLabel: 'Backup exported' });
  saveLocalCheckpoint(true);
  renderBackupBanner();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fm-glass-backup.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Exported JSON backup');
}

function exportGamesCsv() {
  state.preferences.lastBackupAt = Date.now();
  state.preferences.changesSinceBackup = 0;
  saveState({ isBackupAction: true });
  renderBackupBanner();

  const headers = [
    'Title',
    'Platform',
    'Genre',
    'Status',
    'Priority',
    'Progress (%)',
    'Hours',
    'Rating',
    'Checklist',
    'Sessions',
    'Notes',
    'Updated At'
  ];
  const rows = state.games.map((g) => {
    const chk = Array.isArray(g.checklist) ? g.checklist : [];
    const chkText = chk.length > 0 ? `${chk.filter((c) => c.done).length}/${chk.length}` : '0/0';
    return [
      g.title,
      g.platform,
      g.genre,
      g.status,
      g.priority || 'Normal',
      g.progress,
      g.hours,
      g.rating || 0,
      chkText,
      (g.sessions || []).length,
      g.notes || '',
      new Date(g.updatedAt || Date.now()).toISOString()
    ].map(escapeCsvCell).join(',');
  });
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fm-glass-games.csv';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Exported library CSV');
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
  cover.append(renderCoverNode(game.coverId, game.customCoverDataUrl, game.title, game.coverUrl));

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

// ---------- Custom Shelves Manager ----------

function renderShelfManagerList() {
  const host = document.getElementById('shelfManagerList');
  if (!host) return;
  const shelves = getShelves();
  if (shelves.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'history-empty';
    empty.textContent = 'No custom shelves yet. Create one above to organize your library.';
    host.replaceChildren(empty);
    return;
  }

  host.replaceChildren(
    ...shelves.map((shelf) => {
      const row = document.createElement('div');
      row.className = 'shelf-manager-row';

      const colorBtn = document.createElement('button');
      colorBtn.type = 'button';
      colorBtn.className = 'shelf-color-cycle-btn';
      colorBtn.title = 'Cycle shelf color';
      colorBtn.setAttribute('aria-label', `Cycle color for ${shelf.name}`);
      const dot = document.createElement('span');
      dot.className = `shelf-dot shelf-color--${shelf.color}`;
      colorBtn.append(dot);
      colorBtn.addEventListener('click', () => {
        pushUndoSnapshot(`Change ${shelf.name} color`);
        const nextIdx = (SHELF_COLORS.indexOf(shelf.color) + 1) % SHELF_COLORS.length;
        shelf.color = SHELF_COLORS[nextIdx];
        saveState();
        renderShelfManagerList();
        if (!document.getElementById('gameModalBackdrop')?.hidden) renderGameShelvesPicker();
        renderApp();
      });

      const nameInput = document.createElement('input');
      nameInput.type = 'text';
      nameInput.className = 'shelf-name-input';
      nameInput.maxLength = 28;
      nameInput.value = shelf.name;
      nameInput.setAttribute('aria-label', `Shelf name ${shelf.name}`);
      nameInput.addEventListener('change', () => {
        const nextName = nameInput.value.trim().slice(0, 28);
        if (!nextName || nextName === shelf.name) {
          nameInput.value = shelf.name;
          return;
        }
        if (shelves.some((s) => s.id !== shelf.id && s.name.toLowerCase() === nextName.toLowerCase())) {
          nameInput.value = shelf.name;
          showToast('A shelf with that name already exists');
          return;
        }
        pushUndoSnapshot(`Rename shelf ${shelf.name}`);
        shelf.name = nextName;
        saveState();
        renderShelfManagerList();
        if (!document.getElementById('gameModalBackdrop')?.hidden) renderGameShelvesPicker();
        renderApp();
        showUndoToast(`Renamed shelf to "${nextName}"`);
      });

      const count = document.createElement('span');
      count.className = 'shelf-manager-count';
      const numGames = state.games.filter((g) => (g.shelfIds || []).includes(shelf.id)).length;
      count.textContent = `${numGames} ${numGames === 1 ? 'game' : 'games'}`;

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'icon-btn icon-btn--danger';
      delBtn.title = `Delete ${shelf.name}`;
      delBtn.setAttribute('aria-label', `Delete shelf ${shelf.name}`);
      delBtn.append(createIconSvg('trash'));
      delBtn.addEventListener('click', () => {
        pushUndoSnapshot(`Delete shelf ${shelf.name}`);
        state.preferences.shelves = getShelves().filter((s) => s.id !== shelf.id);
        state.games.forEach((g) => {
          if (Array.isArray(g.shelfIds)) {
            g.shelfIds = g.shelfIds.filter((id) => id !== shelf.id);
          }
        });
        ui.modalShelfIds = ui.modalShelfIds.filter((id) => id !== shelf.id);
        if (ui.shelfFilter === shelf.id) ui.shelfFilter = 'All';
        saveState();
        renderShelfManagerList();
        if (!document.getElementById('gameModalBackdrop')?.hidden) renderGameShelvesPicker();
        renderApp();
        showUndoToast(`Deleted shelf "${shelf.name}"`);
      });

      row.append(colorBtn, nameInput, count, delBtn);
      return row;
    })
  );
}

function openShelfManagerModal() {
  const nameInput = document.getElementById('newShelfNameInput');
  if (nameInput) nameInput.value = '';
  renderShelfManagerList();
  openModal('shelfManagerModalBackdrop');
  setTimeout(() => nameInput && nameInput.focus(), 40);
}

// ---------- Command Palette (Cmd/Ctrl+K) ----------

function getCommandPaletteItems(query) {
  const q = String(query || '').trim().toLowerCase();
  const items = [];

  if (undoStack.length > 0) {
    const top = undoStack[undoStack.length - 1];
    items.push({
      id: 'act-undo',
      group: 'Undo',
      title: `Undo: ${top.label}`,
      subtitle: `${undoStack.length} recent ${undoStack.length === 1 ? 'change' : 'changes'} available`,
      badge: 'Ctrl/⌘Z',
      keywords: 'undo revert restore back',
      run: () => performUndo()
    });
  }

  const actions = [
    {
      id: 'act-add-game',
      group: 'Actions',
      title: 'Add New Game',
      subtitle: 'Open full game editor modal',
      badge: 'Action',
      keywords: 'create track new game',
      run: () => openGameModal(null)
    },
    {
      id: 'act-quick-add',
      group: 'Actions',
      title: 'Toggle Quick-Add Bar',
      subtitle: 'Rapidly add titles inline',
      badge: 'Action',
      keywords: 'quick add inline fast',
      run: () => toggleQuickAddBar()
    },
    {
      id: 'act-pick-next',
      group: 'Actions',
      title: 'Pick Next Backlog Game',
      subtitle: 'Weighted random suggestion from Backlog & Paused',
      badge: 'Action',
      keywords: 'random backlog roll pick',
      run: () => openBacklogPicker()
    },
    {
      id: 'act-shelves',
      group: 'Actions',
      title: 'Manage Custom Shelves',
      subtitle: 'Create, rename, or recolor shelves',
      badge: 'Shelves',
      keywords: 'collections folders backlog shelves',
      run: () => openShelfManagerModal()
    },
    {
      id: 'act-csv-import',
      group: 'Actions',
      title: 'Import Games via CSV Wizard',
      subtitle: 'Map columns and preview spreadsheet imports',
      badge: 'Import',
      keywords: 'csv import spreadsheet excel backlog',
      run: () => openCsvImportModal()
    },
    {
      id: 'act-steam-import',
      group: 'Actions',
      title: 'Import Steam Library',
      subtitle: 'Fetch public Steam library via Web API and map to backlog',
      badge: 'Steam',
      keywords: 'steam import pc library api backlog webapi',
      run: () => openSteamImportModal()
    },
    {
      id: 'act-sync-diff',
      group: 'Actions',
      title: 'Local Sync & Backup Diff Inspector',
      subtitle: `${getLivePeerCount() + 1} active browser tab${getLivePeerCount() > 0 ? 's' : ''} · Compare JSON backups`,
      badge: 'Sync',
      keywords: 'sync multi-tab diff compare backup merge json',
      run: () => openSyncDiffModal()
    },
    {
      id: 'act-play-queue',
      group: 'Actions',
      title: ui.tab === 'games' && ui.queueExpandedInGames ? 'Collapse Play Queue' : 'View Play Queue',
      subtitle: `${getPlayQueueIds().length} games queued to play next`,
      badge: 'Queue',
      keywords: 'up next drag reorder play queue',
      run: () => {
        ui.tab = 'games';
        ui.queueExpandedInGames = true;
        renderApp();
      }
    },
    {
      id: 'act-focus-mode',
      group: 'Actions',
      title: 'Open Now Playing Focus Mode',
      subtitle: state.activeTimer ? 'Expand live timer, goals & session notes' : 'Start timer on active game in full-glass focus view',
      badge: 'Focus',
      keywords: 'focus now playing timer chime overlay break',
      run: () => openFocusOverlay()
    },
    {
      id: 'act-multi-select',
      group: 'Actions',
      title: ui.selectMode ? 'Exit Multi-Select Mode' : 'Select Multiple Games (Batch Edit)',
      subtitle: 'Bulk change status, shelves, tags, or delete cards',
      badge: 'Bulk',
      keywords: 'select multiple bulk batch status shelf tag',
      run: () => {
        if (ui.tab !== 'games' && ui.tab !== 'library') ui.tab = 'library';
        if (ui.tab === 'library') ui.librarySubView = 'collection';
        toggleSelectMode(!ui.selectMode);
      }
    },
    {
      id: 'act-add-release',
      group: 'Actions',
      title: 'Add Upcoming Release',
      subtitle: 'Track launch date countdown and auto-promote to Backlog',
      badge: 'New',
      keywords: 'release launch upcoming date countdown calendar',
      run: () => openReleaseModal(null)
    },
    {
      id: 'act-export-ics',
      group: 'Actions',
      title: 'Export Wishlisted Launches (.ics)',
      subtitle: 'Download calendar file of upcoming wishlisted release dates',
      badge: 'ICS',
      keywords: 'ics calendar export launch wishlist dates',
      run: () => exportWishlistIcs()
    },
    {
      id: 'act-theme',
      group: 'Actions',
      title: state.preferences.theme === 'dark' ? 'Switch to Light Glass' : 'Switch to Dark Glass',
      subtitle: 'Toggle surface theme and contrast mode',
      badge: 'Theme',
      keywords: 'dark light glass appearance theme',
      run: () => {
        state.preferences.theme = state.preferences.theme === 'dark' ? 'light' : 'dark';
        applyAppearance();
        saveState();
        renderAppearanceControls();
      }
    },
    {
      id: 'act-heatmap',
      group: 'Analytics',
      title: 'Open Playtime Heatmap Studio',
      subtitle: 'Inspect 3m, 6m, or 12m calendar and daily session logs',
      badge: 'Stats',
      keywords: 'heatmap calendar year daily sessions streak analytics',
      run: () => {
        ui.tab = 'stats';
        ui.statsSubView = 'heatmap';
        renderApp();
      }
    },
    {
      id: 'act-replay',
      group: 'Analytics',
      title: 'Open Gaming Replay Card',
      subtitle: 'View Year-in-Review highlights and export PNG snapshot',
      badge: 'Replay',
      keywords: 'replay year review wrap snapshot png share card',
      run: () => {
        ui.tab = 'stats';
        ui.statsSubView = 'replay';
        renderApp();
      }
    },
    {
      id: 'act-replay-png',
      group: 'Analytics',
      title: 'Download Gaming Replay PNG',
      subtitle: 'Export your shareable high-res Replay snapshot card',
      badge: 'PNG',
      keywords: 'download png image replay snapshot card export',
      run: () => {
        const replay = computeReplaySnapshot(ui.replayYear || 'all', getAllSessions());
        downloadReplayPng(replay, ui.replayTheme || 'signature');
      }
    },
    {
      id: 'act-library-insights',
      group: 'Analytics',
      title: 'Open Library Collection Insights',
      subtitle: 'View backlog pace forecast, shelf progress, and tags explorer',
      badge: 'Library',
      keywords: 'insights shelves tags backlog forecast completion rate',
      run: () => {
        ui.tab = 'library';
        ui.librarySubView = 'insights';
        renderApp();
      }
    },
    {
      id: 'act-export-json',
      group: 'Actions',
      title: 'Export JSON Backup',
      subtitle: 'Download full local tracker snapshot',
      badge: 'Backup',
      keywords: 'json export download backup',
      run: () => exportJsonBackup()
    },
    {
      id: 'act-export-csv',
      group: 'Actions',
      title: 'Export Library CSV',
      subtitle: 'Download games list as spreadsheet CSV',
      badge: 'Export',
      keywords: 'csv spreadsheet export',
      run: () => exportGamesCsv()
    }
  ];

  const navTabs = [
    { id: 'tab-games', title: 'Go to Active Games', tab: 'games', subtitle: 'Playing queue, quick log & streak' },
    { id: 'tab-library', title: 'Go to Game Library', tab: 'library', subtitle: 'All statuses, custom shelves & tags' },
    { id: 'tab-stats', title: 'Go to Gaming Stats', tab: 'stats', subtitle: 'Overview, full-year heatmap & Gaming Replay' },
    { id: 'tab-streams', title: 'Go to Live Streams', tab: 'streams', subtitle: 'Followed creators & streams' },
    { id: 'tab-new', title: 'Go to New & Upcoming', tab: 'new', subtitle: 'Upcoming releases & wishlist' }
  ].map((t) => ({
    id: t.id,
    group: 'Navigation',
    title: t.title,
    subtitle: t.subtitle,
    badge: 'Tab',
    keywords: `tab navigate ${t.tab}`,
    run: () => {
      ui.tab = t.tab;
      renderApp();
    }
  }));

  const shelfItems = getShelves().map((shelf) => {
    const count = state.games.filter((g) => (g.shelfIds || []).includes(shelf.id)).length;
    return {
      id: `shelf-${shelf.id}`,
      group: 'Shelves',
      title: `Shelf: ${shelf.name}`,
      subtitle: `${count} ${count === 1 ? 'game' : 'games'} · Filter Library by shelf`,
      badge: 'Shelf',
      keywords: `shelf collection ${shelf.name}`,
      run: () => {
        ui.tab = 'library';
        ui.shelfFilter = shelf.id;
        ui.statusFilter = 'All';
        renderApp();
      }
    };
  });

  const gameItems = state.games.map((g) => ({
    id: `game-${g.id}`,
    group: 'Games',
    title: g.title,
    subtitle: `${g.platform} · ${g.status} · ${g.progress}%${(g.tags || []).length ? ` · ${(g.tags || []).slice(0, 3).map((t) => `#${t}`).join(' ')}` : ''}`,
    badge: formatHoursLabel(g.hours),
    keywords: `${g.platform} ${g.genre} ${g.status} ${(g.tags || []).join(' ')} ${g.notes || ''}`,
    run: () => openHistoryModal(g.id, 'sessions')
  }));

  items.push(...actions, ...navTabs, ...shelfItems, ...gameItems);

  const filtered = q
    ? items.filter((it) => `${it.title} ${it.subtitle} ${it.keywords}`.toLowerCase().includes(q))
    : items;

  return filtered.slice(0, 32);
}

function executeCommandItem(item) {
  if (!item) return;
  closeModal('commandPaletteBackdrop');
  item.run();
}

function renderCommandPalette() {
  const resultsEl = document.getElementById('commandPaletteResults');
  if (!resultsEl) return;
  const items = getCommandPaletteItems(ui.cmdQuery);
  if (ui.cmdSelectedIndex >= items.length) ui.cmdSelectedIndex = Math.max(0, items.length - 1);

  if (items.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'cmd-empty';
    empty.textContent = 'No matching commands, shelves, or games.';
    resultsEl.replaceChildren(empty);
    return;
  }

  const nodes = [];
  let lastGroup = '';
  items.forEach((item, idx) => {
    if (item.group !== lastGroup) {
      lastGroup = item.group;
      const gLabel = document.createElement('div');
      gLabel.className = 'cmd-group-label';
      gLabel.textContent = lastGroup;
      nodes.push(gLabel);
    }

    const row = document.createElement('button');
    row.type = 'button';
    row.className = `cmd-item${idx === ui.cmdSelectedIndex ? ' is-selected' : ''}`;
    row.setAttribute('role', 'option');
    row.setAttribute('aria-selected', String(idx === ui.cmdSelectedIndex));

    const copy = document.createElement('div');
    copy.className = 'cmd-item-copy';
    const title = document.createElement('span');
    title.className = 'cmd-item-title';
    title.textContent = item.title;
    const sub = document.createElement('span');
    sub.className = 'cmd-item-sub';
    sub.textContent = item.subtitle;
    copy.append(title, sub);

    const badge = document.createElement('span');
    badge.className = 'cmd-item-badge';
    badge.textContent = item.badge;

    row.append(copy, badge);
    row.addEventListener('mouseenter', () => {
      ui.cmdSelectedIndex = idx;
      resultsEl.querySelectorAll('.cmd-item').forEach((el, elIdx) => {
        el.classList.toggle('is-selected', elIdx === idx);
        el.setAttribute('aria-selected', String(elIdx === idx));
      });
    });
    row.addEventListener('click', () => executeCommandItem(item));
    nodes.push(row);
  });

  resultsEl.replaceChildren(...nodes);
  const selectedEl = resultsEl.querySelector('.cmd-item.is-selected');
  if (selectedEl && typeof selectedEl.scrollIntoView === 'function') {
    selectedEl.scrollIntoView({ block: 'nearest' });
  }
}

function openCommandPalette() {
  closeAllModals();
  ui.cmdQuery = '';
  ui.cmdSelectedIndex = 0;
  const input = document.getElementById('commandPaletteInput');
  if (input) input.value = '';
  renderCommandPalette();
  openModal('commandPaletteBackdrop');
  setTimeout(() => input && input.focus(), 20);
}

// ---------- CSV Import Wizard ----------

const SAMPLE_IMPORT_CSV = [
  'Title,Platform,Status,Priority,Genre,Progress,Hours,Rating,Tags,Notes',
  'Hollow Knight,PC,Backlog,High,Metroidvania,0,0,5,"Indie, Soulslike",Play before Silksong',
  'Persona 5 Royal,PS5,Playing,High,JRPG,45,38.5,5,"Story, Turn-based",Just finished Futaba palace',
  'Balatro,Switch,Playing,Normal,Roguelike,70,18,5,"Indie, Roguelike, Short",One more ante run',
  'Astro Bot,PS5,Completed,Normal,Platformer,100,14,5,"Short, Platinum",All VIP bots rescued'
].join('\n');

function parseCsvText(rawText) {
  const clean = String(rawText || '').replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell.trim());
      cell = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && clean[i + 1] === '\n') i += 1;
      row.push(cell.trim());
      if (row.some((v) => v !== '')) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some((v) => v !== '')) rows.push(row);
  return rows;
}

function autoDetectCsvField(header) {
  const h = String(header || '').trim().toLowerCase();
  if (!h) return 'ignore';
  if (/^(title|game|game title|name)$/.test(h)) return 'title';
  if (/^(platform|system|console)$/.test(h)) return 'platform';
  if (/^(status|state)$/.test(h)) return 'status';
  if (/^(priority)$/.test(h)) return 'priority';
  if (/^(genre|category)$/.test(h)) return 'genre';
  if (/^(progress|progress \(%\)|completion|pct|%)$/.test(h)) return 'progress';
  if (/^(hours|hours played|playtime|time)$/.test(h)) return 'hours';
  if (/^(rating|score|stars)$/.test(h)) return 'rating';
  if (/^(tags|tag|labels)$/.test(h)) return 'tags';
  if (/^(notes|note|comments|comment)$/.test(h)) return 'notes';
  return 'ignore';
}

function normalizeImportedPlatform(raw) {
  const v = String(raw || '').trim().toLowerCase();
  if (!v) return state.profile.platform || 'PC';
  if (v.includes('ps5') || v.includes('playstation')) return 'PS5';
  if (v.includes('xbox')) return 'Xbox';
  if (v.includes('switch') || v.includes('nintendo')) return 'Switch';
  if (v.includes('pc') || v.includes('steam') || v.includes('windows') || v.includes('deck')) return 'PC';
  return state.profile.platform || 'PC';
}

function normalizeImportedStatus(raw) {
  const v = String(raw || '').trim().toLowerCase();
  if (!v) return 'Backlog';
  if (v.includes('comp') || v.includes('done') || v.includes('beat') || v.includes('finish')) return 'Completed';
  if (v.includes('play') || v.includes('active') || v.includes('current')) return 'Playing';
  if (v.includes('paus') || v.includes('hold')) return 'Paused';
  if (v.includes('back') || v.includes('wish') || v.includes('plan') || v.includes('queue')) return 'Backlog';
  return 'Backlog';
}

function normalizeImportedPriority(raw) {
  const v = String(raw || '').trim().toLowerCase();
  if (v.startsWith('h')) return 'High';
  if (v.startsWith('l')) return 'Low';
  return 'Normal';
}

function mapCsvRowToRecord(row, mapping) {
  const record = {
    title: '',
    platform: state.profile.platform || 'PC',
    status: 'Backlog',
    priority: 'Normal',
    genre: 'Adventure',
    progress: null,
    hours: 0,
    rating: 0,
    tags: [],
    notes: ''
  };

  mapping.forEach((field, colIdx) => {
    if (!field || field === 'ignore') return;
    const raw = row[colIdx] ?? '';
    if (field === 'title') record.title = String(raw).trim().slice(0, 80);
    else if (field === 'platform') record.platform = normalizeImportedPlatform(raw);
    else if (field === 'status') record.status = normalizeImportedStatus(raw);
    else if (field === 'priority') record.priority = normalizeImportedPriority(raw);
    else if (field === 'genre') record.genre = String(raw).trim().slice(0, 32) || 'Adventure';
    else if (field === 'progress') {
      const n = parseFloat(String(raw).replace(/%/g, ''));
      record.progress = Number.isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 0;
    } else if (field === 'hours') {
      const n = parseFloat(String(raw).replace(/[^0-9.]/g, ''));
      record.hours = Number.isFinite(n) ? Math.max(0, Math.min(9999, Math.round(n * 10) / 10)) : 0;
    } else if (field === 'rating') {
      const n = parseFloat(String(raw));
      record.rating = Number.isFinite(n) ? Math.max(0, Math.min(5, Math.round(n))) : 0;
    } else if (field === 'tags') {
      record.tags = normalizeTagsList(String(raw).split(/[,;|]/));
    } else if (field === 'notes') {
      record.notes = String(raw).trim().slice(0, 240);
    }
  });

  if (record.progress === null) {
    record.progress = record.status === 'Completed' ? 100 : 0;
  } else if (record.progress === 100 && record.status === 'Playing') {
    record.status = 'Completed';
  }

  return record;
}

function loadCsvIntoWizard(csvText, sourceLabel) {
  const parsed = parseCsvText(csvText);
  const statusEl = document.getElementById('csvFileStatus');
  if (parsed.length < 2) {
    ui.csvWizard = null;
    if (statusEl) statusEl.textContent = 'Need a header row plus at least 1 data row.';
    renderCsvMappingAndPreview();
    return;
  }
  const headers = parsed[0].map((h, idx) => h || `Column ${idx + 1}`);
  const rows = parsed.slice(1);
  ui.csvWizard = {
    sourceLabel: sourceLabel || 'CSV',
    headers,
    rows,
    mapping: headers.map(autoDetectCsvField),
    duplicatePolicy: document.getElementById('csvDuplicatePolicy')?.value || 'skip',
    targetShelfId: document.getElementById('csvTargetShelfSelect')?.value || ''
  };
  if (statusEl) {
    statusEl.textContent = `${ui.csvWizard.sourceLabel} · ${rows.length} ${rows.length === 1 ? 'row' : 'rows'} detected`;
  }
  renderCsvMappingAndPreview();
}

function renderCsvMappingAndPreview() {
  const section = document.getElementById('csvMappingSection');
  const mapGrid = document.getElementById('csvMappingGrid');
  const previewBody = document.getElementById('csvPreviewBody');
  const previewSummary = document.getElementById('csvPreviewSummary');
  const confirmBtn = document.getElementById('csvConfirmImportBtn');
  const shelfSelect = document.getElementById('csvTargetShelfSelect');

  if (!section || !mapGrid || !previewBody || !confirmBtn) return;
  const wiz = ui.csvWizard;
  if (!wiz) {
    section.hidden = true;
    confirmBtn.disabled = true;
    confirmBtn.textContent = 'Import Games';
    return;
  }

  section.hidden = false;

  if (shelfSelect) {
    const prevShelf = wiz.targetShelfId || '';
    const shelfOpts = [
      Object.assign(document.createElement('option'), { value: '', textContent: 'None' }),
      ...getShelves().map((s) => Object.assign(document.createElement('option'), { value: s.id, textContent: s.name }))
    ];
    shelfSelect.replaceChildren(...shelfOpts);
    shelfSelect.value = getShelves().some((s) => s.id === prevShelf) ? prevShelf : '';
    wiz.targetShelfId = shelfSelect.value;
  }

  mapGrid.replaceChildren(
    ...wiz.headers.map((header, idx) => {
      const box = document.createElement('label');
      box.className = 'csv-map-item';
      const lbl = document.createElement('span');
      lbl.className = 'csv-map-col';
      lbl.textContent = header;
      const sel = document.createElement('select');
      sel.setAttribute('aria-label', `Map column ${header}`);
      CSV_FIELD_OPTIONS.forEach((opt) => {
        const optEl = document.createElement('option');
        optEl.value = opt.id;
        optEl.textContent = opt.label;
        sel.append(optEl);
      });
      sel.value = wiz.mapping[idx] || 'ignore';
      sel.addEventListener('change', () => {
        wiz.mapping[idx] = sel.value;
        renderCsvPreviewOnly();
      });
      box.append(lbl, sel);
      return box;
    })
  );

  renderCsvPreviewOnly();
}

function renderCsvPreviewOnly() {
  const previewBody = document.getElementById('csvPreviewBody');
  const previewSummary = document.getElementById('csvPreviewSummary');
  const confirmBtn = document.getElementById('csvConfirmImportBtn');
  const wiz = ui.csvWizard;
  if (!wiz || !previewBody || !confirmBtn) return;

  const existingByTitle = new Map(state.games.map((g) => [g.title.toLowerCase(), g]));
  let importCount = 0;
  let updateCount = 0;
  let skipCount = 0;

  const tableRows = wiz.rows.slice(0, 50).map((row) => {
    const rec = mapCsvRowToRecord(row, wiz.mapping);
    let action = 'Import';
    let badgeTone = 'import';
    if (!rec.title) {
      action = 'Missing Title';
      badgeTone = 'skip';
      skipCount += 1;
    } else if (existingByTitle.has(rec.title.toLowerCase())) {
      if (wiz.duplicatePolicy === 'update') {
        action = 'Update';
        badgeTone = 'update';
        updateCount += 1;
      } else if (wiz.duplicatePolicy === 'allow') {
        action = 'Import Copy';
        badgeTone = 'import';
        importCount += 1;
      } else {
        action = 'Skip';
        badgeTone = 'skip';
        skipCount += 1;
      }
    } else {
      importCount += 1;
    }

    const tr = document.createElement('tr');
    const cells = [
      rec.title || '—',
      rec.platform,
      rec.status,
      formatHoursLabel(rec.hours),
      `${rec.progress}%`
    ];
    cells.forEach((val) => {
      const td = document.createElement('td');
      td.textContent = val;
      tr.append(td);
    });
    const actTd = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `csv-action-badge is-${badgeTone}`;
    badge.textContent = action;
    actTd.append(badge);
    tr.append(actTd);
    return tr;
  });

  if (wiz.rows.length > 50) {
    wiz.rows.slice(50).forEach((row) => {
      const rec = mapCsvRowToRecord(row, wiz.mapping);
      if (!rec.title) skipCount += 1;
      else if (existingByTitle.has(rec.title.toLowerCase())) {
        if (wiz.duplicatePolicy === 'update') updateCount += 1;
        else if (wiz.duplicatePolicy === 'allow') importCount += 1;
        else skipCount += 1;
      } else {
        importCount += 1;
      }
    });
  }

  previewBody.replaceChildren(...tableRows);
  const totalActionable = importCount + updateCount;
  if (previewSummary) {
    previewSummary.textContent = `${importCount} new · ${updateCount} update · ${skipCount} skipped`;
  }
  confirmBtn.disabled = totalActionable === 0;
  confirmBtn.textContent = totalActionable > 0
    ? `Import ${totalActionable} ${totalActionable === 1 ? 'Game' : 'Games'}`
    : 'Import Games';
}

function commitCsvImport() {
  const wiz = ui.csvWizard;
  if (!wiz) return;
  const records = wiz.rows.map((r) => mapCsvRowToRecord(r, wiz.mapping)).filter((r) => r.title);
  if (records.length === 0) {
    showToast('Map a Title column before importing');
    return;
  }

  pushUndoSnapshot(`CSV import (${records.length} rows)`);
  const existingByTitle = new Map(state.games.map((g) => [g.title.toLowerCase(), g]));
  let added = 0;
  let updated = 0;
  const coverIds = PRESET_COVERS.map((c) => c.id);

  records.forEach((rec, idx) => {
    const existing = existingByTitle.get(rec.title.toLowerCase());
    if (existing && wiz.duplicatePolicy === 'skip') return;
    if (existing && wiz.duplicatePolicy === 'update') {
      existing.platform = rec.platform;
      existing.status = rec.status;
      existing.priority = rec.priority;
      existing.genre = rec.genre;
      existing.progress = rec.progress;
      existing.hours = rec.hours;
      if (rec.rating > 0) existing.rating = rec.rating;
      if (rec.tags.length > 0) existing.tags = normalizeTagsList([...(existing.tags || []), ...rec.tags]);
      if (rec.notes) existing.notes = rec.notes;
      if (wiz.targetShelfId && !(existing.shelfIds || []).includes(wiz.targetShelfId)) {
        existing.shelfIds = [...(existing.shelfIds || []), wiz.targetShelfId];
      }
      if (rec.status === 'Completed' && !existing.completedAt) existing.completedAt = Date.now();
      existing.updatedAt = Date.now();
      updated += 1;
      return;
    }

    const coverId = coverIds[idx % coverIds.length] || 'cover-cyan';
    state.games.unshift({
      id: `game-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
      title: rec.title,
      platform: rec.platform,
      genre: rec.genre,
      status: rec.status,
      priority: rec.priority,
      progress: rec.progress,
      hours: rec.hours,
      rating: rec.rating,
      coverId,
      customCoverDataUrl: '',
      notes: rec.notes,
      tags: rec.tags,
      shelfIds: wiz.targetShelfId ? [wiz.targetShelfId] : [],
      checklist: [],
      sessions: [],
      journal: [],
      completedAt: rec.status === 'Completed' ? Date.now() : 0,
      updatedAt: Date.now()
    });
    added += 1;
  });

  if (added + updated === 0) {
    undoStack.pop();
    showToast('No new or updated games matched your settings');
    return;
  }

  saveState();
  closeModal('csvImportModalBackdrop');
  ui.csvWizard = null;
  if (wiz.targetShelfId) {
    ui.tab = 'library';
    ui.shelfFilter = wiz.targetShelfId;
  } else if (added > 0) {
    ui.tab = 'library';
  }
  renderApp();
  showUndoToast(`CSV imported: ${added} added, ${updated} updated`);
}

function openCsvImportModal() {
  ui.csvWizard = null;
  const fileStatus = document.getElementById('csvFileStatus');
  const pasteInput = document.getElementById('csvPasteInput');
  const dupSel = document.getElementById('csvDuplicatePolicy');
  const shelfSel = document.getElementById('csvTargetShelfSelect');
  if (fileStatus) fileStatus.textContent = 'No CSV loaded yet';
  if (pasteInput) pasteInput.value = '';
  if (dupSel) dupSel.value = 'skip';
  if (shelfSel) shelfSel.value = '';
  renderCsvMappingAndPreview();
  openModal('csvImportModalBackdrop');
}

// ---------- Steam Library Import Wizard ----------

const SAMPLE_STEAM_LIBRARY_PAYLOAD = {
  profile: {
    steamId: '76561198000000042',
    personaName: 'Gordon_Glass',
    privacyState: 'public',
    avatarUrl: '',
    profileUrl: 'https://steamcommunity.com/profiles/76561198000000042'
  },
  source: 'sample',
  games: [
    { appId: 1145360, name: 'Hades', playtimeMinutes: 2640, playtime2WeeksMinutes: 190 },
    { appId: 620, name: 'Portal 2', playtimeMinutes: 980, playtime2WeeksMinutes: 0 },
    { appId: 367520, name: 'Hollow Knight', playtimeMinutes: 1890, playtime2WeeksMinutes: 0 },
    { appId: 2379780, name: 'Balatro', playtimeMinutes: 1420, playtime2WeeksMinutes: 310 },
    { appId: 413150, name: 'Stardew Valley', playtimeMinutes: 45, playtime2WeeksMinutes: 0 },
    { appId: 1091500, name: 'Cyberpunk 2077', playtimeMinutes: 0, playtime2WeeksMinutes: 0 },
    { appId: 632470, name: 'Disco Elysium - The Final Cut', playtimeMinutes: 0, playtime2WeeksMinutes: 0 }
  ]
};

const STORE_CACHE_STORAGE_KEY = 'fm_glass_store_cache_v1';
const STORE_CACHE_TTL_MS = 14 * 24 * 60 * 60 * 1000;
const STORE_CACHE_MAX_ITEMS = 250;

function readStoreCacheStore() {
  try {
    const raw = localStorage.getItem(STORE_CACHE_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const now = Date.now();
    const cleaned = {};
    for (const [key, val] of Object.entries(parsed)) {
      if (val && typeof val === 'object' && now - (Number(val.cachedAt) || 0) < STORE_CACHE_TTL_MS) {
        cleaned[key] = val;
      }
    }
    return cleaned;
  } catch {
    return {};
  }
}

function writeStoreCacheStore(cacheObj) {
  try {
    const entries = Object.entries(cacheObj)
      .sort((a, b) => (Number(b[1]?.cachedAt) || 0) - (Number(a[1]?.cachedAt) || 0))
      .slice(0, STORE_CACHE_MAX_ITEMS);
    localStorage.setItem(STORE_CACHE_STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

function sanitizeClientStoreDetails(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const appId = Number(raw.appId);
  if (!Number.isInteger(appId) || appId <= 0) return null;
  const coverUrl = isSafeSteamImageUrl(raw.coverUrl) ? raw.coverUrl.trim() : '';
  const capsuleUrl = isSafeSteamImageUrl(raw.capsuleUrl) ? raw.capsuleUrl.trim() : coverUrl;
  const genres = Array.isArray(raw.genres)
    ? raw.genres.map((g) => String(g || '').trim().slice(0, 28)).filter(Boolean).slice(0, 4)
    : [];
  const primaryGenre = typeof raw.primaryGenre === 'string' && raw.primaryGenre.trim()
    ? raw.primaryGenre.trim().slice(0, 40)
    : genres.slice(0, 2).join(', ').slice(0, 40);
  const mcNum = Number(raw.metacritic);
  const metacritic = Number.isFinite(mcNum) && mcNum > 0 && mcNum <= 100 ? Math.round(mcNum) : 0;
  const yearNum = Number(raw.releaseYear);
  const releaseYear = Number.isInteger(yearNum) && yearNum >= 1970 && yearNum <= 2035 ? yearNum : 0;
  return {
    appId,
    title: String(raw.title || `Steam App ${appId}`).trim().slice(0, 100),
    coverUrl,
    capsuleUrl,
    genres,
    primaryGenre,
    developer: String(raw.developer || '').trim().slice(0, 60),
    releaseYear,
    metacritic,
    shortDesc: String(raw.shortDesc || '').trim().slice(0, 220),
    tags: normalizeTagsList(raw.tags || genres.slice(0, 2)),
    cachedAt: Number(raw.cachedAt) || Date.now()
  };
}

function getCachedStoreDetails(appId) {
  const num = Number(appId);
  if (!Number.isInteger(num) || num <= 0) return null;
  const store = readStoreCacheStore();
  return sanitizeClientStoreDetails(store[String(num)]);
}

function setCachedStoreDetailsBatch(detailsList) {
  if (!Array.isArray(detailsList) || detailsList.length === 0) return;
  const store = readStoreCacheStore();
  const now = Date.now();
  detailsList.forEach((raw) => {
    const clean = sanitizeClientStoreDetails(raw);
    if (clean) {
      clean.cachedAt = now;
      store[String(clean.appId)] = clean;
    }
  });
  writeStoreCacheStore(store);
}

async function fetchStoreSearch(query) {
  const clean = String(query || '').trim();
  const res = await fetch(`./api/store/search?q=${encodeURIComponent(clean)}`);
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || 'Could not search the Steam Store right now.');
  }
  return Array.isArray(data.items) ? data.items : [];
}

async function fetchStoreDetails(appId) {
  const cached = getCachedStoreDetails(appId);
  if (cached) return cached;

  const res = await fetch(`./api/store/details?appId=${encodeURIComponent(String(appId))}`);
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok || !data?.details) {
    throw new Error(data?.error || 'Could not load Steam Store details right now.');
  }
  const clean = sanitizeClientStoreDetails(data.details);
  if (!clean) throw new Error('Invalid store metadata returned.');
  setCachedStoreDetailsBatch([clean]);
  return clean;
}

async function enrichSteamAppIds(appIds) {
  const uniqueIds = [...new Set(
    (Array.isArray(appIds) ? appIds : [])
      .map((n) => Number(n))
      .filter((n) => Number.isInteger(n) && n > 0)
  )];
  const results = {};
  const missingIds = [];

  uniqueIds.forEach((id) => {
    const cached = getCachedStoreDetails(id);
    if (cached) results[String(id)] = cached;
    else missingIds.push(id);
  });

  const chunkSize = 15;
  for (let i = 0; i < missingIds.length; i += chunkSize) {
    const chunk = missingIds.slice(i, i + chunkSize);
    const res = await fetch('./api/store/enrich', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ appIds: chunk })
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok && data.results && typeof data.results === 'object') {
      const batchToCache = [];
      Object.entries(data.results).forEach(([k, val]) => {
        const clean = sanitizeClientStoreDetails(val);
        if (clean) {
          results[k] = clean;
          batchToCache.push(clean);
        }
      });
      setCachedStoreDetailsBatch(batchToCache);
    }
  }

  return results;
}

function applyDetailsToSteamWizardGames(wiz, detailsMap) {
  if (!wiz || !detailsMap) return 0;
  let count = 0;
  wiz.games.forEach((g) => {
    const det = detailsMap[String(g.appId)];
    if (!det) return;
    if (det.coverUrl) g.storeCoverUrl = det.coverUrl;
    if (det.primaryGenre) g.primaryGenre = det.primaryGenre;
    if (Array.isArray(det.tags) && det.tags.length > 0) g.storeTags = det.tags;
    g.storeMeta = {
      appId: det.appId,
      developer: det.developer,
      releaseYear: det.releaseYear,
      metacritic: det.metacritic,
      shortDesc: det.shortDesc,
      coverUrl: det.coverUrl
    };
    g.enriched = true;
    count += 1;
  });
  return count;
}

async function enrichSteamWizardGames({ limit = 30, silent = false } = {}) {
  const wiz = ui.steamWizard;
  if (!wiz || wiz.games.length === 0) return;

  const filtered = getFilteredSteamGames(wiz);
  const targets = filtered.filter((g) => !g.enriched).slice(0, limit);
  if (targets.length === 0) {
    if (!silent) showToast('Visible Steam games are already enriched');
    return;
  }

  const enrichBtn = document.getElementById('steamEnrichBtn');
  if (enrichBtn && !silent) {
    enrichBtn.disabled = true;
    enrichBtn.textContent = 'Enriching...';
  }
  if (!silent) {
    setSteamFetchStatus(`Fetching cover art and genres for ${targets.length} Steam games...`, 'loading');
  }

  try {
    const detailsMap = await enrichSteamAppIds(targets.map((g) => g.appId));
    const appliedCount = applyDetailsToSteamWizardGames(wiz, detailsMap);
    if (ui.steamWizard === wiz) {
      renderSteamPreviewOnly();
      if (!silent) {
        setSteamFetchStatus(
          appliedCount > 0
            ? `Enriched ${appliedCount} games with Steam Store genres, ratings, and artwork.`
            : 'No additional Steam Store metadata found for these titles.',
          appliedCount > 0 ? 'success' : 'neutral'
        );
      }
    }
  } catch {
    if (!silent) {
      setSteamFetchStatus('Could not reach /api/store/enrich right now.', 'error');
    }
  } finally {
    if (enrichBtn) {
      enrichBtn.disabled = false;
      enrichBtn.textContent = 'Enrich Genres & Art';
    }
  }
}

function setSteamFetchStatus(message, tone = 'neutral') {
  const el = document.getElementById('steamFetchStatus');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('is-error', 'is-success', 'is-loading');
  if (tone === 'error' || tone === 'success' || tone === 'loading') {
    el.classList.add(`is-${tone}`);
  }
}

let steamKeyTooltipPinned = false;

function setSteamKeyTooltipOpen(isOpen, isPinned) {
  const popover = document.getElementById('steamKeyTooltipPopover');
  const triggerBtn = document.getElementById('steamKeyTooltipBtn');
  if (!popover || !triggerBtn) return;
  if (typeof isPinned === 'boolean') {
    steamKeyTooltipPinned = isPinned;
  } else if (!isOpen) {
    steamKeyTooltipPinned = false;
  }
  popover.hidden = !isOpen;
  triggerBtn.setAttribute('aria-expanded', String(isOpen));
}

function parseSteamJsonInput(rawText) {
  const text = String(rawText || '').trim();
  if (!text) {
    throw new Error('Paste a Steam GetOwnedGames JSON payload first.');
  }
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('Invalid JSON syntax. Paste the full JSON object from GetOwnedGames.');
  }
  const rawGames = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.response?.games)
      ? parsed.response.games
      : Array.isArray(parsed?.games)
        ? parsed.games
        : null;
  if (!rawGames || rawGames.length === 0) {
    throw new Error('No games array found in JSON (expected response.games or games).');
  }
  const games = rawGames
    .map((item) => {
      if (!item || typeof item !== 'object') return null;
      const appId = Number(item.appid ?? item.appId);
      if (!Number.isInteger(appId) || appId <= 0) return null;
      const name = String(item.name || '').trim() || `Steam App ${appId}`;
      const playtimeMinutes = Math.max(0, Math.round(Number(item.playtime_forever ?? item.playtimeMinutes) || 0));
      const playtime2WeeksMinutes = Math.max(0, Math.round(Number(item.playtime_2weeks ?? item.playtime2WeeksMinutes) || 0));
      const iconHash = typeof item.img_icon_url === 'string' && /^[a-f0-9]{16,64}$/i.test(item.img_icon_url)
        ? item.img_icon_url
        : '';
      const rawIcon = item.iconUrl
        || (iconHash ? `https://media.steampowered.com/steamcommunity/public/images/apps/${appId}/${iconHash}.jpg` : '');
      return {
        appId,
        name: name.slice(0, 100),
        playtimeMinutes,
        playtime2WeeksMinutes,
        iconUrl: isSafeSteamImageUrl(rawIcon) ? rawIcon : ''
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.playtimeMinutes - a.playtimeMinutes || a.name.localeCompare(b.name));

  if (games.length === 0) {
    throw new Error('No valid Steam app entries (with numeric appid) were found.');
  }

  return {
    profile: parsed.profile || {
      steamId: String(parsed.steamId || 'JSON Import'),
      personaName: String(parsed.personaName || 'Pasted Steam Library'),
      privacyState: 'public',
      avatarUrl: ''
    },
    source: 'json-paste',
    games
  };
}

function loadSteamPayloadIntoWizard(payload) {
  const games = Array.isArray(payload?.games) ? payload.games : [];
  const pasteDetails = document.getElementById('steamPasteDetails');
  if (pasteDetails) pasteDetails.open = false;
  const dupSel = document.getElementById('steamDuplicatePolicy');
  const minSel = document.getElementById('steamMinMinutesSelect');
  const unplayedSel = document.getElementById('steamUnplayedStatus');
  const playedSel = document.getElementById('steamPlayedStatus');
  const shelfSel = document.getElementById('steamTargetShelfSelect');
  const tagsInput = document.getElementById('steamTagsInput');
  const recentToggle = document.getElementById('steamRecentPlayingToggle');
  const highHoursToggle = document.getElementById('steamHighHoursCompletedToggle');
  const filterInput = document.getElementById('steamFilterInput');

  ui.steamWizard = {
    profile: payload.profile || null,
    source: payload.source || 'steam-web-api',
    totalCount: Number(payload.totalCount) || games.length,
    truncated: Boolean(payload.truncated),
    games,
    selectedAppIds: new Set(games.map((g) => g.appId)),
    statusOverrides: {},
    filterText: filterInput?.value || '',
    duplicatePolicy: dupSel?.value || 'skip',
    minMinutes: Number(minSel?.value) || 0,
    unplayedStatus: unplayedSel?.value || 'Backlog',
    playedStatus: playedSel?.value || 'Backlog',
    targetShelfId: shelfSel?.value || '',
    extraTagsRaw: tagsInput?.value ?? 'Steam',
    recentAsPlaying: recentToggle ? recentToggle.checked : true,
    highHoursAsCompleted: highHoursToggle ? highHoursToggle.checked : false
  };

  // Pre-hydrate immediately from local store metadata cache
  const cachedMap = {};
  games.forEach((g) => {
    const cached = getCachedStoreDetails(g.appId);
    if (cached) cachedMap[String(g.appId)] = cached;
  });
  applyDetailsToSteamWizardGames(ui.steamWizard, cachedMap);

  renderSteamWizard();

  // Gently auto-enrich top 12 uncached titles in background
  if (games.some((g) => !g.enriched)) {
    void enrichSteamWizardGames({ limit: 12, silent: true });
  }
}

function computeSteamMappedRow(game, wiz, existingMaps) {
  const hours = Math.round((Math.max(0, Number(game.playtimeMinutes) || 0) / 60) * 10) / 10;
  let mappedStatus = wiz.playedStatus || 'Backlog';
  if (wiz.statusOverrides[game.appId]) {
    mappedStatus = wiz.statusOverrides[game.appId];
  } else if (wiz.recentAsPlaying && (game.playtime2WeeksMinutes || 0) > 0) {
    mappedStatus = 'Playing';
  } else if (wiz.highHoursAsCompleted && hours >= 25) {
    mappedStatus = 'Completed';
  } else if ((game.playtimeMinutes || 0) === 0) {
    mappedStatus = wiz.unplayedStatus || 'Backlog';
  }

  let progress = 0;
  if (mappedStatus === 'Completed') progress = 100;
  else if (mappedStatus === 'Playing') progress = hours > 0 ? Math.min(85, Math.max(10, Math.round(hours * 3))) : 5;
  else if (mappedStatus === 'Paused') progress = hours > 0 ? Math.min(75, Math.max(10, Math.round(hours * 2.5))) : 0;
  else progress = hours > 0 ? Math.min(35, Math.max(5, Math.round(hours * 2))) : 0;

  const existing = existingMaps.byAppId.get(String(game.appId)) || existingMaps.byTitle.get(game.name.toLowerCase()) || null;
  const isSelected = wiz.selectedAppIds.has(game.appId);
  let action = 'Import';
  let tone = 'import';
  if (!isSelected) {
    action = 'Deselected';
    tone = 'skip';
  } else if (existing) {
    if (wiz.duplicatePolicy === 'update') {
      action = 'Update';
      tone = 'update';
    } else if (wiz.duplicatePolicy === 'allow') {
      action = 'Import Copy';
      tone = 'import';
    } else {
      action = 'Skip';
      tone = 'skip';
    }
  }

  return { game, hours, mappedStatus, progress, existing, isSelected, action, tone };
}

function buildExistingSteamMaps() {
  const byTitle = new Map();
  const byAppId = new Map();
  state.games.forEach((g) => {
    byTitle.set(g.title.toLowerCase(), g);
    const match = String(g.notes || '').match(/Steam AppID\s+(\d+)/i);
    if (match) byAppId.set(match[1], g);
  });
  return { byTitle, byAppId };
}

function getFilteredSteamGames(wiz) {
  if (!wiz) return [];
  const minMins = Math.max(0, Number(wiz.minMinutes) || 0);
  const query = String(wiz.filterText || '').trim().toLowerCase();
  return wiz.games.filter((g) => {
    if ((g.playtimeMinutes || 0) < minMins) return false;
    if (query && !g.name.toLowerCase().includes(query) && !String(g.appId).includes(query)) return false;
    return true;
  });
}

function renderSteamWizard() {
  const banner = document.getElementById('steamProfileBanner');
  const avatarBox = document.getElementById('steamProfileAvatar');
  const nameEl = document.getElementById('steamProfileName');
  const subEl = document.getElementById('steamProfileSub');
  const statsEl = document.getElementById('steamProfileStats');
  const section = document.getElementById('steamMappingSection');
  const shelfSelect = document.getElementById('steamTargetShelfSelect');
  const confirmBtn = document.getElementById('steamConfirmImportBtn');

  const wiz = ui.steamWizard;
  if (!wiz || !section || !confirmBtn) {
    if (banner) banner.hidden = true;
    if (section) section.hidden = true;
    if (confirmBtn) {
      confirmBtn.disabled = true;
      confirmBtn.textContent = 'Import Games';
    }
    return;
  }

  if (banner && wiz.profile) {
    banner.hidden = false;
    const persona = String(wiz.profile.personaName || wiz.profile.steamId || 'Steam User');
    if (nameEl) nameEl.textContent = persona;
    if (subEl) {
      const idText = wiz.profile.steamId ? `SteamID: ${wiz.profile.steamId}` : 'Public Library';
      subEl.textContent = wiz.truncated ? `${idText} · Top ${wiz.games.length} of ${wiz.totalCount}` : idText;
    }
    if (avatarBox) {
      avatarBox.replaceChildren();
      if (isSafeSteamImageUrl(wiz.profile.avatarUrl)) {
        const img = document.createElement('img');
        img.src = wiz.profile.avatarUrl;
        img.alt = '';
        img.referrerPolicy = 'no-referrer';
        img.addEventListener('error', () => {
          img.remove();
          avatarBox.textContent = persona.slice(0, 2).toUpperCase();
        });
        avatarBox.append(img);
      } else {
        avatarBox.textContent = persona.slice(0, 2).toUpperCase();
      }
    }
    if (statsEl) {
      const totalHrs = Math.round((wiz.games.reduce((sum, g) => sum + (g.playtimeMinutes || 0), 0) / 60) * 10) / 10;
      const countPill = document.createElement('span');
      countPill.className = 'steam-stat-chip';
      countPill.textContent = `${wiz.games.length} games`;
      const hrsPill = document.createElement('span');
      hrsPill.className = 'steam-stat-chip';
      hrsPill.textContent = `${formatHoursLabel(totalHrs)} Steam total`;
      statsEl.replaceChildren(countPill, hrsPill);
    }
  } else if (banner) {
    banner.hidden = true;
  }

  if (shelfSelect) {
    const prevVal = wiz.targetShelfId || '';
    const existingSteamShelf = getShelves().find((s) => s.name.toLowerCase() === 'steam library');
    const opts = [
      Object.assign(document.createElement('option'), { value: '', textContent: 'None' })
    ];
    if (!existingSteamShelf) {
      opts.push(Object.assign(document.createElement('option'), {
        value: '__create_steam__',
        textContent: 'Create "Steam Library" shelf'
      }));
    }
    getShelves().forEach((s) => {
      opts.push(Object.assign(document.createElement('option'), { value: s.id, textContent: s.name }));
    });
    shelfSelect.replaceChildren(...opts);
    const valid = prevVal === '__create_steam__' || getShelves().some((s) => s.id === prevVal);
    shelfSelect.value = valid ? prevVal : '';
    wiz.targetShelfId = shelfSelect.value;
  }

  section.hidden = false;
  renderSteamPreviewOnly();
}

function renderSteamPreviewOnly() {
  const wiz = ui.steamWizard;
  const previewBody = document.getElementById('steamPreviewBody');
  const previewSummary = document.getElementById('steamPreviewSummary');
  const confirmBtn = document.getElementById('steamConfirmImportBtn');
  if (!wiz || !previewBody || !confirmBtn) return;

  const filtered = getFilteredSteamGames(wiz);
  const existingMaps = buildExistingSteamMaps();

  let importCount = 0;
  let updateCount = 0;
  let skipCount = 0;

  const rows = [];
  filtered.forEach((game, idx) => {
    const mapped = computeSteamMappedRow(game, wiz, existingMaps);
    if (mapped.action === 'Import' || mapped.action === 'Import Copy') importCount += 1;
    else if (mapped.action === 'Update') updateCount += 1;
    else skipCount += 1;

    if (idx >= 120) return;

    const tr = document.createElement('tr');
    if (!mapped.isSelected) tr.classList.add('is-row-deselected');

    const pickTd = document.createElement('td');
    pickTd.className = 'steam-col-check';
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = mapped.isSelected;
    cb.setAttribute('aria-label', `Include ${game.name}`);
    cb.addEventListener('change', () => {
      if (cb.checked) wiz.selectedAppIds.add(game.appId);
      else wiz.selectedAppIds.delete(game.appId);
      renderSteamPreviewOnly();
    });
    pickTd.append(cb);
    tr.append(pickTd);

    const titleTd = document.createElement('td');
    const gameCell = document.createElement('div');
    gameCell.className = 'steam-game-cell';
    const previewThumbUrl = isSafeSteamImageUrl(game.storeCoverUrl)
      ? game.storeCoverUrl
      : isSafeSteamImageUrl(game.iconUrl)
        ? game.iconUrl
        : '';
    if (previewThumbUrl) {
      const thumb = document.createElement('img');
      thumb.className = `steam-game-thumb${game.storeCoverUrl ? ' is-store-art' : ''}`;
      thumb.src = previewThumbUrl;
      thumb.alt = '';
      thumb.loading = 'lazy';
      thumb.referrerPolicy = 'no-referrer';
      thumb.addEventListener('error', () => thumb.remove());
      gameCell.append(thumb);
    }
    const titleWrap = document.createElement('div');
    titleWrap.className = 'steam-game-title-wrap';
    const titleStrong = document.createElement('strong');
    titleStrong.textContent = game.name;
    const subSpan = document.createElement('span');
    const subParts = [];
    if (game.primaryGenre) subParts.push(game.primaryGenre);
    if (game.storeMeta?.releaseYear) subParts.push(String(game.storeMeta.releaseYear));
    if (game.storeMeta?.metacritic > 0) subParts.push(`MC ${game.storeMeta.metacritic}`);
    if (subParts.length === 0) subParts.push(`AppID ${game.appId}`);
    if (game.playtime2WeeksMinutes > 0) {
      subParts.push(`${formatHoursLabel(Math.round((game.playtime2WeeksMinutes / 60) * 10) / 10)} 2w`);
    }
    subSpan.textContent = subParts.join(' · ');
    titleWrap.append(titleStrong, subSpan);
    gameCell.append(titleWrap);
    titleTd.append(gameCell);
    tr.append(titleTd);

    const hrsTd = document.createElement('td');
    hrsTd.textContent = formatHoursLabel(mapped.hours);
    tr.append(hrsTd);

    const statusTd = document.createElement('td');
    const statusSel = document.createElement('select');
    statusSel.className = 'steam-inline-status-select';
    statusSel.setAttribute('aria-label', `Status for ${game.name}`);
    STATUSES.filter((st) => st !== 'All').forEach((st) => {
      const opt = document.createElement('option');
      opt.value = st;
      opt.textContent = st;
      statusSel.append(opt);
    });
    statusSel.value = mapped.mappedStatus;
    statusSel.addEventListener('change', () => {
      wiz.statusOverrides[game.appId] = statusSel.value;
      renderSteamPreviewOnly();
    });
    statusTd.append(statusSel);
    tr.append(statusTd);

    const progTd = document.createElement('td');
    progTd.textContent = `${mapped.progress}%`;
    tr.append(progTd);

    const actTd = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = `csv-action-badge is-${mapped.tone}`;
    badge.textContent = mapped.action;
    actTd.append(badge);
    tr.append(actTd);

    rows.push(tr);
  });

  if (rows.length === 0) {
    const emptyTr = document.createElement('tr');
    const emptyTd = document.createElement('td');
    emptyTd.colSpan = 6;
    emptyTd.className = 'steam-empty-row';
    emptyTd.textContent = 'No Steam games match the current playtime or title filter.';
    emptyTr.append(emptyTd);
    rows.push(emptyTr);
  }

  previewBody.replaceChildren(...rows);

  const actionable = importCount + updateCount;
  if (previewSummary) {
    const extraNote = filtered.length > 120 ? ` (showing first 120 of ${filtered.length})` : '';
    previewSummary.textContent = `${importCount} new · ${updateCount} update · ${skipCount} skipped${extraNote}`;
  }
  confirmBtn.disabled = actionable === 0;
  confirmBtn.textContent = actionable > 0
    ? `Import ${actionable} ${actionable === 1 ? 'Game' : 'Games'}`
    : 'Import Games';
}

async function fetchSteamLibraryFromApi(identifierRaw) {
  const identifier = String(identifierRaw || '').trim();
  if (!identifier) {
    setSteamFetchStatus('Enter a SteamID64, custom URL handle, or steamcommunity.com profile URL.', 'error');
    document.getElementById('steamIdInput')?.focus();
    return;
  }

  const apiKeyInput = document.getElementById('steamApiKeyInput');
  const userApiKey = (apiKeyInput?.value || state.preferences?.steamApiKey || '').trim();
  if (userApiKey !== (state.preferences?.steamApiKey || '')) {
    state.preferences.steamApiKey = userApiKey;
    saveState({ trackChange: false });
  }

  const fetchBtn = document.getElementById('steamFetchBtn');
  if (fetchBtn) {
    fetchBtn.disabled = true;
    fetchBtn.textContent = 'Fetching...';
  }
  setSteamFetchStatus('Contacting Steam Web API...', 'loading');

  try {
    const response = await fetch('./api/steam/library', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, apiKey: userApiKey })
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.ok) {
      const errMsg = data?.error || `Steam lookup failed (${response.status}).`;
      setSteamFetchStatus(errMsg, 'error');
      if (data?.profile && !data.games) {
        ui.steamWizard = {
          profile: data.profile,
          source: 'profile-only',
          totalCount: 0,
          truncated: false,
          games: [],
          selectedAppIds: new Set(),
          statusOverrides: {},
          filterText: '',
          duplicatePolicy: 'skip',
          minMinutes: 0,
          unplayedStatus: 'Backlog',
          playedStatus: 'Backlog',
          targetShelfId: '',
          extraTagsRaw: 'Steam',
          recentAsPlaying: true,
          highHoursAsCompleted: false
        };
        renderSteamWizard();
        const mapSec = document.getElementById('steamMappingSection');
        if (mapSec) mapSec.hidden = true;
      }
      if (data?.code === 'STEAM_API_KEY_REQUIRED') {
        const pasteDetails = document.getElementById('steamPasteDetails');
        if (pasteDetails) pasteDetails.open = true;
      }
      return;
    }

    setSteamFetchStatus(
      `Loaded ${data.games.length} public Steam ${data.games.length === 1 ? 'game' : 'games'} for ${data.profile?.personaName || identifier}.`,
      'success'
    );
    loadSteamPayloadIntoWizard(data);
  } catch {
    setSteamFetchStatus('Network error reaching server /api/steam/library endpoint.', 'error');
  } finally {
    if (fetchBtn) {
      fetchBtn.disabled = false;
      fetchBtn.textContent = 'Fetch Library';
    }
  }
}

function commitSteamImport() {
  const wiz = ui.steamWizard;
  if (!wiz) return;

  const filtered = getFilteredSteamGames(wiz);
  const existingMaps = buildExistingSteamMaps();
  const candidates = filtered
    .map((g) => computeSteamMappedRow(g, wiz, existingMaps))
    .filter((m) => m.action === 'Import' || m.action === 'Import Copy' || m.action === 'Update');

  if (candidates.length === 0) {
    showToast('Select at least one Steam game to import');
    return;
  }

  pushUndoSnapshot(`Steam library import (${candidates.length} games)`);

  let resolvedShelfId = wiz.targetShelfId || '';
  if (resolvedShelfId === '__create_steam__') {
    const existingShelf = getShelves().find((s) => s.name.toLowerCase() === 'steam library');
    if (existingShelf) {
      resolvedShelfId = existingShelf.id;
    } else {
      const createdShelf = {
        id: `shelf-steam-${Date.now().toString(36)}`,
        name: 'Steam Library',
        color: 'cobalt'
      };
      state.shelves = [...getShelves(), createdShelf];
      resolvedShelfId = createdShelf.id;
    }
  }

  const extraTags = normalizeTagsList(String(wiz.extraTagsRaw || '').split(/[,;|]/));
  const coverIds = PRESET_COVERS.map((c) => c.id);
  let added = 0;
  let updated = 0;

  candidates.forEach((item, idx) => {
    const { game, hours, mappedStatus, progress, existing, action } = item;
    const appIdNote = `Steam AppID ${game.appId}`;
    const mergedTags = normalizeTagsList([
      ...extraTags,
      ...(Array.isArray(game.storeTags) ? game.storeTags : [])
    ]);

    if (action === 'Update' && existing) {
      existing.platform = 'PC';
      existing.hours = Math.max(Number(existing.hours) || 0, hours);
      existing.status = mappedStatus;
      existing.progress = mappedStatus === 'Completed' ? 100 : Math.max(Number(existing.progress) || 0, progress);
      if (game.primaryGenre && (!existing.genre || existing.genre === 'PC / Steam' || existing.genre === 'Adventure')) {
        existing.genre = game.primaryGenre;
      }
      if (!existing.coverUrl && game.storeCoverUrl) {
        existing.coverUrl = game.storeCoverUrl;
      }
      if (!existing.storeMeta && game.storeMeta) {
        existing.storeMeta = { ...game.storeMeta };
      }
      if (mergedTags.length > 0) {
        existing.tags = normalizeTagsList([...(existing.tags || []), ...mergedTags]);
      }
      if (!existing.notes) existing.notes = appIdNote;
      if (resolvedShelfId && !(existing.shelfIds || []).includes(resolvedShelfId)) {
        existing.shelfIds = [...(existing.shelfIds || []), resolvedShelfId];
      }
      if (mappedStatus === 'Completed' && !existing.completedAt) existing.completedAt = Date.now();
      existing.updatedAt = Date.now();
      updated += 1;
      return;
    }

    const coverId = coverIds[idx % coverIds.length] || 'cover-cyan';
    state.games.unshift({
      id: `game-steam-${game.appId}-${Date.now().toString(36)}-${idx}`,
      title: game.name,
      platform: 'PC',
      genre: game.primaryGenre || 'PC / Steam',
      status: mappedStatus,
      priority: mappedStatus === 'Backlog' ? 'Normal' : 'High',
      progress,
      hours,
      rating: 0,
      coverId,
      customCoverDataUrl: '',
      coverUrl: game.storeCoverUrl || '',
      storeMeta: game.storeMeta ? { ...game.storeMeta } : { appId: game.appId, developer: '', releaseYear: 0, metacritic: 0, shortDesc: '', coverUrl: '' },
      notes: appIdNote,
      tags: mergedTags.length > 0 ? mergedTags : ['Steam'],
      shelfIds: resolvedShelfId ? [resolvedShelfId] : [],
      checklist: [],
      sessions: [],
      journal: [],
      completedAt: mappedStatus === 'Completed' ? Date.now() : 0,
      updatedAt: Date.now()
    });
    added += 1;
  });

  if (added + updated === 0) {
    undoStack.pop();
    showToast('No games matched your import settings');
    return;
  }

  saveState();
  closeModal('steamImportModalBackdrop');
  ui.steamWizard = null;
  if (resolvedShelfId) {
    ui.tab = 'library';
    ui.librarySubView = 'collection';
    ui.shelfFilter = resolvedShelfId;
  } else {
    ui.tab = 'library';
    ui.librarySubView = 'collection';
  }
  renderApp();
  showUndoToast(`Steam library synced: ${added} added, ${updated} updated`);
}

function openSteamImportModal() {
  ui.steamWizard = null;
  const idInput = document.getElementById('steamIdInput');
  const apiKeyInput = document.getElementById('steamApiKeyInput');
  const toggleKeyBtn = document.getElementById('steamToggleKeyMaskBtn');
  const pasteDetails = document.getElementById('steamPasteDetails');
  const pasteBox = document.getElementById('steamJsonPasteInput');
  const filterInput = document.getElementById('steamFilterInput');
  const tagsInput = document.getElementById('steamTagsInput');
  const dupSel = document.getElementById('steamDuplicatePolicy');
  const minSel = document.getElementById('steamMinMinutesSelect');
  const unplayedSel = document.getElementById('steamUnplayedStatus');
  const playedSel = document.getElementById('steamPlayedStatus');
  const recentToggle = document.getElementById('steamRecentPlayingToggle');
  const highHoursToggle = document.getElementById('steamHighHoursCompletedToggle');

  if (idInput) idInput.value = '';
  if (apiKeyInput) {
    apiKeyInput.value = state.preferences?.steamApiKey || '';
    apiKeyInput.type = 'password';
  }
  if (toggleKeyBtn) toggleKeyBtn.textContent = 'Show';
  if (pasteDetails) pasteDetails.open = false;
  if (pasteBox) pasteBox.value = '';
  if (filterInput) filterInput.value = '';
  if (tagsInput) tagsInput.value = 'Steam';
  if (dupSel) dupSel.value = 'skip';
  if (minSel) minSel.value = '0';
  if (unplayedSel) unplayedSel.value = 'Backlog';
  if (playedSel) playedSel.value = 'Backlog';
  if (recentToggle) recentToggle.checked = true;
  if (highHoursToggle) highHoursToggle.checked = false;

  setSteamFetchStatus(
    apiKeyInput?.value
      ? 'Steam Web API key loaded from local storage. Enter your SteamID64 or handle to fetch.'
      : 'Enter your SteamID64 or vanity handle and paste your Steam Web API Key.'
  );
  setSteamKeyTooltipOpen(false);
  renderSteamWizard();
  openModal('steamImportModalBackdrop');
  setTimeout(() => idInput?.focus(), 20);
}

// ---------- Local Multi-Tab Sync & Backup Diff Inspector ----------

function pruneStalePeers() {
  const cutoff = Date.now() - 28000;
  for (const [peerId, seenAt] of syncRuntime.peers.entries()) {
    if (seenAt < cutoff) syncRuntime.peers.delete(peerId);
  }
}

function getLivePeerCount() {
  pruneStalePeers();
  return syncRuntime.peers.size;
}

function recordSyncLog(label) {
  syncRuntime.activityLog.unshift({
    id: `slog-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    label,
    at: Date.now()
  });
  if (syncRuntime.activityLog.length > 6) syncRuntime.activityLog.length = 6;
  if (!document.getElementById('syncDiffModalBackdrop')?.hidden) {
    renderSyncActivityList();
  }
}

function broadcastTabSyncMessage(payload) {
  if (!syncRuntime.channel) return;
  try {
    syncRuntime.channel.postMessage({
      ...payload,
      tabId: TAB_ID,
      sentAt: Date.now()
    });
  } catch {
    // Ignore closed-channel edge cases
  }
}

function pulseSyncChip(logLabel) {
  if (logLabel) recordSyncLog(logLabel);
  syncRuntime.isSyncing = true;
  if (syncRuntime.pulseTimer) clearTimeout(syncRuntime.pulseTimer);
  renderSidebarSyncChip();
  syncRuntime.pulseTimer = setTimeout(() => {
    syncRuntime.isSyncing = false;
    renderSidebarSyncChip();
  }, 650);
}

function formatSyncTimeShort(ts) {
  if (!ts) return 'Just now';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 12) return 'Just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function renderSidebarSyncChip() {
  const chip = dom.sidebarSyncChip;
  if (!chip) return;
  const peerCount = getLivePeerCount();
  const totalTabs = peerCount + 1;
  const offline = navigator.onLine === false;

  chip.classList.toggle('is-syncing', syncRuntime.isSyncing);
  chip.classList.toggle('is-live', !offline && peerCount > 0);
  chip.classList.toggle('is-offline', offline);

  if (dom.sidebarSyncLabel) {
    if (syncRuntime.isSyncing) dom.sidebarSyncLabel.textContent = 'Syncing tabs…';
    else if (offline) dom.sidebarSyncLabel.textContent = 'Local · Offline';
    else if (peerCount > 0) dom.sidebarSyncLabel.textContent = `Live · ${totalTabs} tabs`;
    else dom.sidebarSyncLabel.textContent = 'Local · Synced';
  }
  if (dom.sidebarSyncMeta) {
    dom.sidebarSyncMeta.textContent = peerCount > 0 ? 'Live' : formatSyncTimeShort(syncRuntime.lastSyncAt);
  }
  chip.title = peerCount > 0
    ? `Synced across ${totalTabs} open browser tabs (${formatSyncTimeShort(syncRuntime.lastSyncAt)}) — Click for sync & backup diff`
    : `Stored locally (${formatSyncTimeShort(syncRuntime.lastSyncAt)}) — Click for multi-tab sync & backup diff`;

  const modalBackdrop = document.getElementById('syncDiffModalBackdrop');
  if (modalBackdrop && !modalBackdrop.hidden) {
    const mDot = document.getElementById('syncModalDot');
    const mTitle = document.getElementById('syncLiveTitle');
    const mSub = document.getElementById('syncLiveSub');
    if (mDot) {
      mDot.classList.toggle('is-syncing', syncRuntime.isSyncing);
      mDot.classList.toggle('is-live', !offline && peerCount > 0);
      mDot.classList.toggle('is-offline', offline);
    }
    if (mTitle) {
      mTitle.textContent = peerCount > 0
        ? `Live Multi-Tab Sync (${totalTabs} tabs connected)`
        : 'Local Storage Sync Ready (1 tab open)';
    }
    if (mSub) {
      mSub.textContent = `Last saved ${formatSyncTimeShort(syncRuntime.lastSyncAt)} · Open another tab to watch live updates`;
    }
  }
}

function renderSyncActivityList() {
  const host = document.getElementById('syncActivityList');
  if (!host) return;
  host.replaceChildren(
    ...syncRuntime.activityLog.map((entry) => {
      const row = document.createElement('div');
      row.className = 'sync-activity-item';
      const lbl = document.createElement('span');
      lbl.textContent = entry.label;
      const tm = document.createElement('time');
      tm.textContent = formatSyncTimeShort(entry.at);
      row.append(lbl, tm);
      return row;
    })
  );
}

function applyExternalStateSync(rawJson, originLabel = 'another tab') {
  if (!rawJson || rawJson === syncRuntime.lastSyncedRaw) return false;
  try {
    const parsed = JSON.parse(rawJson);
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.games)) return false;
    state = normalizeState(parsed);
    syncRuntime.lastSyncedRaw = rawJson;
    syncRuntime.lastSyncAt = Date.now();
    syncTimerInterval();
    applyAppearance();
    renderApp();
    if (!document.getElementById('shelfManagerModalBackdrop')?.hidden) {
      renderShelfManagerList();
    }
    if (!document.getElementById('historyModalBackdrop')?.hidden && ui.historyGameId) {
      const hGame = state.games.find((g) => g.id === ui.historyGameId);
      if (hGame) {
        renderHistoryModal();
        renderJournalPane(hGame);
        renderChecklistPane(hGame);
      }
    }
    pulseSyncChip(`Synced update from ${originLabel}`);
    showToast('Synced changes from another tab');
    return true;
  } catch {
    return false;
  }
}

function pullLatestFromLocalStorage(originLabel = 'another tab') {
  try {
    const latestRaw = localStorage.getItem(STORAGE_KEY);
    if (latestRaw && latestRaw !== syncRuntime.lastSyncedRaw) {
      return applyExternalStateSync(latestRaw, originLabel);
    }
  } catch {
    // Ignore storage read failure
  }
  return false;
}

function initMultiTabSync() {
  if ('BroadcastChannel' in window) {
    try {
      syncRuntime.channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
      syncRuntime.channel.onmessage = (event) => {
        const msg = event.data;
        if (!msg || msg.tabId === TAB_ID) return;
        syncRuntime.peers.set(msg.tabId, Date.now());

        if (msg.type === 'HELLO') {
          broadcastTabSyncMessage({ type: 'PONG' });
          recordSyncLog('Connected another open tab');
          renderSidebarSyncChip();
        } else if (msg.type === 'PONG' || msg.type === 'HEARTBEAT') {
          renderSidebarSyncChip();
        } else if (msg.type === 'BYE') {
          syncRuntime.peers.delete(msg.tabId);
          recordSyncLog('Another tab closed');
          renderSidebarSyncChip();
        } else if (msg.type === 'STATE_UPDATED') {
          if (!pullLatestFromLocalStorage(msg.syncLabel ? `tab (${msg.syncLabel})` : 'another tab')) {
            renderSidebarSyncChip();
          }
        }
      };
      broadcastTabSyncMessage({ type: 'HELLO' });
    } catch {
      syncRuntime.channel = null;
    }
  }

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      applyExternalStateSync(e.newValue, 'storage event');
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      broadcastTabSyncMessage({ type: 'HELLO' });
      pullLatestFromLocalStorage('background tab');
      renderSidebarSyncChip();
    }
  });

  setInterval(() => {
    if (!document.hidden) broadcastTabSyncMessage({ type: 'HEARTBEAT' });
    renderSidebarSyncChip();
  }, 10000);

  window.addEventListener('pagehide', () => {
    broadcastTabSyncMessage({ type: 'BYE' });
  });

  renderSidebarSyncChip();
}

function summarizeGameChanges(cur, inc) {
  const fields = [];
  if (cur.status !== inc.status) fields.push(`Status: ${cur.status} → ${inc.status}`);
  if (Number(cur.progress || 0) !== Number(inc.progress || 0)) fields.push(`Progress: ${cur.progress}% → ${inc.progress}%`);
  if (Number(cur.hours || 0) !== Number(inc.hours || 0)) fields.push(`Hours: ${formatHoursLabel(cur.hours)} → ${formatHoursLabel(inc.hours)}`);
  if ((cur.priority || 'Normal') !== (inc.priority || 'Normal')) fields.push(`Priority: ${cur.priority || 'Normal'} → ${inc.priority || 'Normal'}`);
  if (Number(cur.rating || 0) !== Number(inc.rating || 0)) fields.push(`Rating: ${cur.rating || 0}★ → ${inc.rating || 0}★`);
  if (cur.platform !== inc.platform) fields.push(`Platform: ${cur.platform} → ${inc.platform}`);
  if ((cur.notes || '') !== (inc.notes || '')) fields.push('Notes edited');

  const curTags = (cur.tags || []).join('|');
  const incTags = (inc.tags || []).join('|');
  if (curTags !== incTags) fields.push(`Tags (${(cur.tags || []).length} → ${(inc.tags || []).length})`);

  const curShelves = (cur.shelfIds || []).join('|');
  const incShelves = (inc.shelfIds || []).join('|');
  if (curShelves !== incShelves) fields.push(`Shelves updated`);

  const curSes = (cur.sessions || []).length;
  const incSes = (inc.sessions || []).length;
  if (curSes !== incSes) fields.push(`Sessions: ${curSes} → ${incSes}`);

  const curJrn = (cur.journal || []).length;
  const incJrn = (inc.journal || []).length;
  if (curJrn !== incJrn) fields.push(`Journal: ${curJrn} → ${incJrn}`);

  const curChk = (cur.checklist || []).length;
  const incChk = (inc.checklist || []).length;
  if (curChk !== incChk) fields.push(`Goals: ${curChk} → ${incChk}`);

  return fields;
}

function loadIncomingIntoDiffWizard(rawObj, sourceLabel) {
  const statusEl = document.getElementById('diffFileStatus');
  if (!rawObj || typeof rawObj !== 'object' || !Array.isArray(rawObj.games)) {
    ui.diffWizard = null;
    if (statusEl) statusEl.textContent = 'Invalid JSON snapshot. Expected an FM Glass backup object with a games list.';
    renderSyncDiffResults();
    return;
  }

  const incomingState = normalizeState(rawObj);
  const currentById = new Map(state.games.map((g) => [g.id, g]));
  const currentByKey = new Map(state.games.map((g) => [`${g.title.toLowerCase()}::${g.platform}`, g]));
  const matchedCurrentIds = new Set();

  const added = [];
  const updated = [];
  const unchanged = [];

  incomingState.games.forEach((inc) => {
    let cur = currentById.get(inc.id);
    if (!cur) cur = currentByKey.get(`${inc.title.toLowerCase()}::${inc.platform}`);
    if (!cur) {
      added.push({
        key: inc.id,
        kind: 'added',
        incoming: inc,
        fields: ['New game', inc.platform, inc.status, formatHoursLabel(inc.hours)]
      });
      return;
    }

    matchedCurrentIds.add(cur.id);
    const fields = summarizeGameChanges(cur, inc);
    if (fields.length > 0) {
      updated.push({
        key: cur.id,
        kind: 'updated',
        current: cur,
        incoming: inc,
        fields
      });
    } else {
      unchanged.push(cur);
    }
  });

  const removed = state.games
    .filter((g) => !matchedCurrentIds.has(g.id))
    .map((g) => ({ key: g.id, kind: 'removed', current: g }));

  const currentShelfIds = new Set(getShelves().map((s) => s.id));
  const newShelves = (incomingState.preferences?.shelves || []).filter((s) => !currentShelfIds.has(s.id));

  const selectedIds = new Set([...added.map((a) => a.key), ...updated.map((u) => u.key)]);
  ui.diffWizard = {
    sourceLabel: sourceLabel || 'Backup JSON',
    incomingState,
    selectedIds,
    diff: { added, updated, unchanged, removed, newShelves }
  };

  if (statusEl) {
    statusEl.textContent = `Comparing against: ${ui.diffWizard.sourceLabel}`;
  }
  renderSyncDiffResults();
}

function renderSyncDiffResults() {
  const section = document.getElementById('diffResultsSection');
  const pillsHost = document.getElementById('diffSummaryPills');
  const listHost = document.getElementById('diffList');
  const mergeBtn = document.getElementById('diffApplyMergeBtn');
  const replaceBtn = document.getElementById('diffReplaceAllBtn');
  if (!section || !pillsHost || !listHost || !mergeBtn || !replaceBtn) return;

  const wiz = ui.diffWizard;
  if (!wiz) {
    section.hidden = true;
    mergeBtn.disabled = true;
    mergeBtn.textContent = 'Merge Selected';
    replaceBtn.disabled = true;
    return;
  }

  section.hidden = false;
  const { added, updated, unchanged, removed, newShelves } = wiz.diff;

  const summarySpecs = [
    { label: `+${added.length} Added`, tone: 'added' },
    { label: `~${updated.length} Updated`, tone: 'updated' },
    { label: `${unchanged.length} Identical`, tone: 'same' },
    { label: `${removed.length} Local Only`, tone: 'removed' }
  ];
  if (newShelves.length > 0) {
    summarySpecs.push({ label: `+${newShelves.length} Shelves`, tone: 'updated' });
  }

  pillsHost.replaceChildren(
    ...summarySpecs.map((sp) => {
      const span = document.createElement('span');
      span.className = `diff-summary-pill is-${sp.tone}`;
      span.textContent = sp.label;
      return span;
    })
  );

  const actionable = [...added, ...updated];
  const nodes = [];

  if (actionable.length === 0 && removed.length === 0 && newShelves.length === 0) {
    const identicalMsg = document.createElement('p');
    identicalMsg.className = 'history-empty';
    identicalMsg.textContent = 'This backup matches your current local library — zero differences found.';
    nodes.push(identicalMsg);
  } else {
    actionable.forEach((item) => {
      const game = item.incoming;
      const row = document.createElement('label');
      row.className = `diff-row is-${item.kind}`;

      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.checked = wiz.selectedIds.has(item.key);
      cb.addEventListener('change', () => {
        if (cb.checked) wiz.selectedIds.add(item.key);
        else wiz.selectedIds.delete(item.key);
        updateDiffActionButtons();
      });

      const body = document.createElement('div');
      body.className = 'diff-row-body';

      const head = document.createElement('div');
      head.className = 'diff-row-head';
      const title = document.createElement('strong');
      title.textContent = game.title;
      const badge = document.createElement('span');
      badge.className = `csv-action-badge is-${item.kind === 'added' ? 'import' : 'update'}`;
      badge.textContent = item.kind === 'added' ? 'New Game' : 'Updated';
      head.append(title, badge);

      const chips = document.createElement('div');
      chips.className = 'diff-field-chips';
      item.fields.forEach((f) => {
        const chip = document.createElement('span');
        chip.className = 'diff-field-chip';
        chip.textContent = f;
        chips.append(chip);
      });

      body.append(head, chips);
      row.append(cb, body);
      nodes.push(row);
    });

    removed.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'diff-row is-removed';
      const body = document.createElement('div');
      body.className = 'diff-row-body';
      const head = document.createElement('div');
      head.className = 'diff-row-head';
      const title = document.createElement('strong');
      title.textContent = item.current.title;
      const badge = document.createElement('span');
      badge.className = 'csv-action-badge is-skip';
      badge.textContent = 'Only in Current Library';
      head.append(title, badge);
      const sub = document.createElement('span');
      sub.className = 'helper-text';
      sub.textContent = `${item.current.platform} · ${item.current.status} · Kept automatically during merge`;
      body.append(head, sub);
      row.append(body);
      nodes.push(row);
    });
  }

  listHost.replaceChildren(...nodes);
  replaceBtn.disabled = false;
  updateDiffActionButtons();
}

function updateDiffActionButtons() {
  const mergeBtn = document.getElementById('diffApplyMergeBtn');
  if (!mergeBtn) return;
  const wiz = ui.diffWizard;
  const count = wiz ? wiz.selectedIds.size : 0;
  mergeBtn.disabled = count === 0;
  mergeBtn.textContent = count > 0 ? `Merge ${count} ${count === 1 ? 'Change' : 'Changes'}` : 'Merge Selected';
}

function mergeArrayById(baseList, incomingList) {
  const map = new Map();
  (Array.isArray(baseList) ? baseList : []).forEach((it) => {
    if (it && it.id) map.set(it.id, it);
  });
  (Array.isArray(incomingList) ? incomingList : []).forEach((it) => {
    if (it && it.id && !map.has(it.id)) map.set(it.id, it);
  });
  return [...map.values()];
}

function applySelectedBackupMerge() {
  const wiz = ui.diffWizard;
  if (!wiz || wiz.selectedIds.size === 0) return;
  const { added, updated, newShelves } = wiz.diff;
  const selectedAdds = added.filter((a) => wiz.selectedIds.has(a.key));
  const selectedUpdates = updated.filter((u) => wiz.selectedIds.has(u.key));
  if (selectedAdds.length + selectedUpdates.length === 0) return;

  pushUndoSnapshot(`Merge backup (${selectedAdds.length + selectedUpdates.length} changes)`);

  if (newShelves.length > 0) {
    const existingIds = new Set(getShelves().map((s) => s.id));
    const toAddShelves = newShelves.filter((s) => !existingIds.has(s.id));
    state.preferences.shelves = [...getShelves(), ...toAddShelves];
  }

  selectedAdds.forEach((item) => {
    state.games.unshift(cloneJsonSafe(item.incoming));
  });

  selectedUpdates.forEach((item) => {
    const cur = state.games.find((g) => g.id === item.key);
    const inc = item.incoming;
    if (!cur) return;
    cur.platform = inc.platform;
    cur.status = inc.status;
    cur.priority = inc.priority;
    cur.genre = inc.genre;
    cur.progress = inc.progress;
    cur.hours = inc.hours;
    cur.rating = inc.rating;
    cur.notes = inc.notes;
    cur.tags = normalizeTagsList([...(cur.tags || []), ...(inc.tags || [])]);
    cur.shelfIds = [...new Set([...(cur.shelfIds || []), ...(inc.shelfIds || [])])];
    cur.sessions = mergeArrayById(cur.sessions, inc.sessions);
    cur.journal = mergeArrayById(cur.journal, inc.journal);
    cur.checklist = mergeArrayById(cur.checklist, inc.checklist);
    cur.completedAt = inc.status === 'Completed' ? (cur.completedAt || inc.completedAt || Date.now()) : 0;
    cur.updatedAt = Date.now();
  });

  saveState({ syncLabel: 'Backup diff merged' });
  closeModal('syncDiffModalBackdrop');
  ui.diffWizard = null;
  renderApp();
  showUndoToast(`Merged ${selectedAdds.length} new, ${selectedUpdates.length} updated`);
}

function applyFullBackupReplace() {
  const wiz = ui.diffWizard;
  if (!wiz) return;
  pushUndoSnapshot(`Replace from ${wiz.sourceLabel}`);
  state = normalizeState(cloneJsonSafe(wiz.incomingState));
  syncTimerInterval();
  applyAppearance();
  saveState({ silentAchievements: true, syncLabel: 'Backup restored' });
  closeModal('syncDiffModalBackdrop');
  ui.diffWizard = null;
  renderApp();
  showUndoToast(`Restored ${state.games.length} games from backup`);
}

function buildSampleDiffSnapshot() {
  const sample = cloneJsonSafe(state);
  if (sample.games.length > 0) {
    sample.games[0].hours = Math.round((Number(sample.games[0].hours || 0) + 3.5) * 10) / 10;
    sample.games[0].progress = Math.min(100, (Number(sample.games[0].progress) || 0) + 12);
    sample.games[0].tags = normalizeTagsList([...(sample.games[0].tags || []), 'Weekend Run']);
    sample.games[0].notes = `${sample.games[0].notes ? `${sample.games[0].notes} · ` : ''}Updated on secondary device`;
  }
  sample.games.unshift({
    id: 'game-sample-diff-silksong',
    title: 'Hollow Knight: Silksong',
    platform: 'PC',
    genre: 'Metroidvania',
    status: 'Backlog',
    priority: 'High',
    progress: 0,
    hours: 0,
    rating: 5,
    coverId: 'cover-emerald',
    customCoverDataUrl: '',
    notes: 'Synced from desktop backup snapshot.',
    tags: ['Indie', 'Soulslike'],
    shelfIds: ['sh-platinum'],
    sessions: [],
    checklist: [],
    journal: [],
    completedAt: 0,
    updatedAt: Date.now()
  });
  return sample;
}

function openSyncDiffModal() {
  ui.diffWizard = null;
  const pasteEl = document.getElementById('diffPasteInput');
  const statusEl = document.getElementById('diffFileStatus');
  if (pasteEl) pasteEl.value = '';
  if (statusEl) statusEl.textContent = 'Pick a backup JSON file, compare session changes, or load a sample diff.';
  renderSyncDiffResults();
  openModal('syncDiffModalBackdrop');
  renderSidebarSyncChip();
  renderSyncActivityList();
}

// ---------- Event Wiring ----------

function wireEvents() {
  dom.sidebarBadgesBtn.addEventListener('click', jumpToAchievements);
  if (dom.sidebarSyncChip) dom.sidebarSyncChip.addEventListener('click', openSyncDiffModal);
  if (dom.sidebarGoalsBtn) dom.sidebarGoalsBtn.addEventListener('click', jumpToMonthlyGoals);
  dom.achievementToast.addEventListener('click', jumpToAchievements);
  if (dom.commandPaletteBtn) dom.commandPaletteBtn.addEventListener('click', openCommandPalette);
  if (dom.manageShelvesBtn) dom.manageShelvesBtn.addEventListener('click', openShelfManagerModal);
  const modalManageShelvesBtn = document.getElementById('gameModalManageShelvesBtn');
  if (modalManageShelvesBtn) modalManageShelvesBtn.addEventListener('click', openShelfManagerModal);
  const openCsvBtn = document.getElementById('openCsvImportBtn');
  if (openCsvBtn) {
    openCsvBtn.addEventListener('click', () => {
      closeModal('profileModalBackdrop');
      openCsvImportModal();
    });
  }
  const openSteamBtn = document.getElementById('openSteamImportBtn');
  if (openSteamBtn) {
    openSteamBtn.addEventListener('click', () => {
      closeModal('profileModalBackdrop');
      openSteamImportModal();
    });
  }
  const libSteamBtn = document.getElementById('librarySteamImportBtn');
  if (libSteamBtn) {
    libSteamBtn.addEventListener('click', openSteamImportModal);
  }
  const openDiffBtn = document.getElementById('openSyncDiffBtn');
  if (openDiffBtn) {
    openDiffBtn.addEventListener('click', () => {
      closeModal('profileModalBackdrop');
      openSyncDiffModal();
    });
  }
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
  dom.toggleQuickAddBtn.addEventListener('click', () => toggleQuickAddBar());
  dom.closeQuickAddBtn.addEventListener('click', () => toggleQuickAddBar(false));
  dom.addGameBtn.addEventListener('click', () => openGameModal(null));
  document.getElementById('openShortcutsBtn').addEventListener('click', openShortcutsModal);
  if (dom.sidebarCollapseBtn) {
    dom.sidebarCollapseBtn.addEventListener('click', () => {
      state.preferences.sidebarCollapsed = !state.preferences.sidebarCollapsed;
      applyAppearance();
      saveState({ trackChange: false });
    });
  }
  if (dom.sessionAlertsBtn) {
    dom.sessionAlertsBtn.addEventListener('click', () => {
      const cur = Number(state.preferences.timerAlertMins) || 0;
      const idx = TIMER_ALERT_CYCLE.indexOf(cur);
      const next = TIMER_ALERT_CYCLE[(idx + 1) % TIMER_ALERT_CYCLE.length];
      state.preferences.timerAlertMins = next;
      if (state.activeTimer) state.activeTimer.lastAlertMilestoneMins = 0;
      saveState({ trackChange: false });
      renderActiveSessionStrip();
      showToast(next > 0 ? `Break reminders set to every ${next} minutes` : 'Timer break reminders turned off');
    });
  }
  if (dom.sessionPauseBtn) dom.sessionPauseBtn.addEventListener('click', toggleTimerPause);
  if (dom.sessionFinishBtn) dom.sessionFinishBtn.addEventListener('click', openFinishTimerModal);
  if (dom.sessionDiscardBtn) dom.sessionDiscardBtn.addEventListener('click', discardActiveTimer);
  if (dom.sessionFocusBtn) dom.sessionFocusBtn.addEventListener('click', openFocusOverlay);
  if (dom.sessionStripCover) {
    dom.sessionStripCover.style.cursor = 'pointer';
    dom.sessionStripCover.addEventListener('click', openFocusOverlay);
  }
  if (dom.sessionStripTitle) {
    dom.sessionStripTitle.style.cursor = 'pointer';
    dom.sessionStripTitle.addEventListener('click', openFocusOverlay);
  }

  // Focus Overlay controls
  if (dom.focusChimeToggleBtn) {
    dom.focusChimeToggleBtn.addEventListener('click', () => {
      const next = !(state.preferences?.soundChimes !== false);
      state.preferences.soundChimes = next;
      saveState({ trackChange: false });
      renderFocusOverlay();
      showToast(next ? 'Timer chimes enabled' : 'Timer chimes muted');
    });
  }
  if (dom.focusTestChimeBtn) {
    dom.focusTestChimeBtn.addEventListener('click', () => {
      playGentleChime('break', { force: true });
      showToast('Played gentle break chime');
    });
  }
  if (dom.focusPauseBtn) dom.focusPauseBtn.addEventListener('click', toggleTimerPause);
  if (dom.focusDiscardBtn) dom.focusDiscardBtn.addEventListener('click', discardActiveTimer);
  if (dom.focusFinishBtn) dom.focusFinishBtn.addEventListener('click', openFinishTimerModal);
  if (dom.focusLiveNoteInput) {
    dom.focusLiveNoteInput.addEventListener('input', () => {
      ui.focusNoteDraft = dom.focusLiveNoteInput.value;
    });
  }
  if (dom.focusProgressRange) {
    dom.focusProgressRange.addEventListener('input', () => {
      const val = Number(dom.focusProgressRange.value);
      dom.focusProgressRange.style.setProperty('--fill', `${val}%`);
      if (dom.focusProgressReadout) dom.focusProgressReadout.textContent = `${val}%`;
    });
    dom.focusProgressRange.addEventListener('change', () => {
      if (!state.activeTimer) return;
      const target = state.games.find((g) => g.id === state.activeTimer.gameId);
      if (!target) return;
      const val = Math.max(0, Math.min(100, Number(dom.focusProgressRange.value) || 0));
      pushUndoSnapshot(`Progress update on ${target.title}`);
      target.progress = val;
      if (val === 100 && target.status !== 'Completed') {
        target.status = 'Completed';
        target.completedAt = Date.now();
      } else if (val < 100 && target.status === 'Completed') {
        target.status = 'Playing';
        target.completedAt = 0;
      }
      target.updatedAt = Date.now();
      saveState();
      renderApp();
      renderFocusOverlay();
    });
  }

  // Multi-select bulk bar events
  if (dom.toggleSelectModeBtn) {
    dom.toggleSelectModeBtn.addEventListener('click', () => toggleSelectMode());
  }
  if (dom.bulkSelectAllBtn) {
    dom.bulkSelectAllBtn.addEventListener('click', () => {
      const visible = getFilteredGames(ui.tab === 'games');
      ui.selectedGameIds = visible.map((g) => g.id);
      ui.selectMode = true;
      renderApp();
    });
  }
  if (dom.bulkClearBtn) {
    dom.bulkClearBtn.addEventListener('click', () => toggleSelectMode(false));
  }
  if (dom.bulkApplyStatusBtn) {
    dom.bulkApplyStatusBtn.addEventListener('click', () => {
      const nextStatus = dom.bulkStatusSelect?.value;
      if (!nextStatus || ui.selectedGameIds.length === 0) return;
      const selectedSet = new Set(ui.selectedGameIds);
      const targets = state.games.filter((g) => selectedSet.has(g.id));
      if (targets.length === 0) return;
      pushUndoSnapshot(`Batch set ${targets.length} games to ${nextStatus}`);
      const now = Date.now();
      targets.forEach((g) => {
        g.status = nextStatus;
        if (nextStatus === 'Completed') {
          g.progress = 100;
          g.completedAt = now;
        } else {
          g.completedAt = 0;
        }
        g.updatedAt = now;
      });
      dom.bulkStatusSelect.value = '';
      saveState();
      renderApp();
      showUndoToast(`Updated ${targets.length} ${targets.length === 1 ? 'game' : 'games'} to ${nextStatus}`);
    });
  }
  if (dom.bulkApplyShelfBtn) {
    dom.bulkApplyShelfBtn.addEventListener('click', () => {
      const shelfId = dom.bulkShelfSelect?.value;
      const shelf = getShelves().find((s) => s.id === shelfId);
      if (!shelf || ui.selectedGameIds.length === 0) return;
      const selectedSet = new Set(ui.selectedGameIds);
      const targets = state.games.filter((g) => selectedSet.has(g.id));
      if (targets.length === 0) return;
      pushUndoSnapshot(`Add ${targets.length} games to ${shelf.name}`);
      const now = Date.now();
      targets.forEach((g) => {
        const cur = Array.isArray(g.shelfIds) ? g.shelfIds : [];
        if (!cur.includes(shelf.id)) g.shelfIds = [...cur, shelf.id];
        g.updatedAt = now;
      });
      dom.bulkShelfSelect.value = '';
      saveState();
      renderApp();
      showUndoToast(`Added ${targets.length} ${targets.length === 1 ? 'game' : 'games'} to "${shelf.name}"`);
    });
  }
  if (dom.bulkApplyTagBtn) {
    dom.bulkApplyTagBtn.addEventListener('click', () => {
      const raw = dom.bulkTagInput?.value || '';
      const newTags = parseTagInputValue(raw);
      if (newTags.length === 0 || ui.selectedGameIds.length === 0) return;
      const selectedSet = new Set(ui.selectedGameIds);
      const targets = state.games.filter((g) => selectedSet.has(g.id));
      if (targets.length === 0) return;
      pushUndoSnapshot(`Tag ${targets.length} games`);
      const now = Date.now();
      targets.forEach((g) => {
        g.tags = normalizeTagsList([...(g.tags || []), ...newTags]);
        g.updatedAt = now;
      });
      dom.bulkTagInput.value = '';
      saveState();
      renderApp();
      showUndoToast(`Tagged ${targets.length} ${targets.length === 1 ? 'game' : 'games'} with #${newTags[0]}`);
    });
  }
  if (dom.bulkEnrichBtn) {
    dom.bulkEnrichBtn.addEventListener('click', async () => {
      pruneSelectedGameIds();
      const selectedSet = new Set(ui.selectedGameIds);
      const targets = state.games.filter((g) => selectedSet.has(g.id)).slice(0, 15);
      if (targets.length === 0) return;

      dom.bulkEnrichBtn.disabled = true;
      dom.bulkEnrichBtn.textContent = 'Fetching...';
      try {
        const directAppIds = [];
        const searchTargets = [];
        targets.forEach((g) => {
          const idFromMeta = Number(g.storeMeta?.appId);
          const noteMatch = String(g.notes || '').match(/Steam AppID\s+(\d+)/i);
          const resolvedId = (Number.isInteger(idFromMeta) && idFromMeta > 0)
            ? idFromMeta
            : noteMatch
              ? Number(noteMatch[1])
              : 0;
          if (resolvedId > 0) directAppIds.push({ game: g, appId: resolvedId });
          else searchTargets.push(g);
        });

        // Resolve appIds by searching Store for manually added titles
        for (const g of searchTargets) {
          try {
            const matches = await fetchStoreSearch(g.title);
            if (matches.length > 0) {
              const exact = matches.find((m) => m.title.toLowerCase() === g.title.toLowerCase()) || matches[0];
              if (exact?.appId) directAppIds.push({ game: g, appId: exact.appId });
            }
          } catch {
            // Skip failed title search silently
          }
        }

        const detailsMap = await enrichSteamAppIds(directAppIds.map((item) => item.appId));
        let updatedCount = 0;
        if (directAppIds.some(({ appId }) => detailsMap[String(appId)])) {
          pushUndoSnapshot(`Enrich ${targets.length} selected games`);
          const now = Date.now();
          directAppIds.forEach(({ game, appId }) => {
            const det = detailsMap[String(appId)];
            if (!det) return;
            if (!game.coverUrl && det.coverUrl) game.coverUrl = det.coverUrl;
            if (det.primaryGenre && (!game.genre || game.genre === 'PC / Steam' || game.genre === 'Adventure')) {
              game.genre = det.primaryGenre;
            }
            game.storeMeta = {
              appId: det.appId,
              developer: det.developer,
              releaseYear: det.releaseYear,
              metacritic: det.metacritic,
              shortDesc: det.shortDesc,
              coverUrl: det.coverUrl
            };
            if (Array.isArray(det.tags) && det.tags.length > 0) {
              game.tags = normalizeTagsList([...(game.tags || []), ...det.tags]);
            }
            game.updatedAt = now;
            updatedCount += 1;
          });
          saveState();
          renderApp();
        }
        showUndoToast(
          updatedCount > 0
            ? `Fetched store art & genres for ${updatedCount} ${updatedCount === 1 ? 'game' : 'games'}`
            : 'No matching store metadata found for selected games'
        );
      } catch {
        showToast('Could not reach store metadata service');
      } finally {
        dom.bulkEnrichBtn.disabled = false;
        dom.bulkEnrichBtn.textContent = 'Fetch Art';
      }
    });
  }
  if (dom.bulkDeleteBtn) {
    dom.bulkDeleteBtn.addEventListener('click', () => {
      pruneSelectedGameIds();
      const count = ui.selectedGameIds.length;
      if (count === 0) return;
      document.getElementById('confirmModalTitle').textContent = `Delete ${count} Selected ${count === 1 ? 'Game' : 'Games'}`;
      document.getElementById('confirmModalCopy').textContent = `Remove ${count} selected ${count === 1 ? 'game' : 'games'} from your tracker? You can undo right after deleting.`;
      document.getElementById('confirmActionBtn').textContent = 'Delete Selected';
      ui.confirmCallback = () => {
        const delSet = new Set(ui.selectedGameIds);
        pushUndoSnapshot(`Delete ${count} selected games`);
        state.games = state.games.filter((g) => !delSet.has(g.id));
        if (Array.isArray(state.preferences.playQueue)) {
          state.preferences.playQueue = state.preferences.playQueue.filter((id) => !delSet.has(id));
        }
        if (state.activeTimer && delSet.has(state.activeTimer.gameId)) {
          state.activeTimer = null;
          ui.focusNoteDraft = '';
          closeModal('focusOverlayBackdrop');
          syncTimerInterval();
        }
        ui.selectedGameIds = [];
        ui.selectMode = false;
        saveState();
        renderApp();
        showUndoToast(`Deleted ${count} ${count === 1 ? 'game' : 'games'}`);
      };
      openModal('confirmModalBackdrop');
    });
  }

  // Custom Release Form
  const releaseForm = document.getElementById('releaseForm');
  if (releaseForm) {
    releaseForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('releaseIdInput').value;
      const titleInput = document.getElementById('releaseTitleInput');
      const titleErr = document.getElementById('releaseTitleError');
      const title = titleInput.value.trim();
      if (!title) {
        titleErr.hidden = false;
        titleInput.focus();
        return;
      }
      titleErr.hidden = true;

      const normalized = normalizeRelease({
        id: id || undefined,
        title,
        platform: document.getElementById('releasePlatformInput').value,
        genre: document.getElementById('releaseGenreInput').value.trim() || 'Adventure',
        releaseDate: document.getElementById('releaseDateInput').value,
        coverId: document.getElementById('releaseCoverInput').value,
        description: document.getElementById('releaseDescInput').value.trim()
      });
      if (!normalized) return;

      if (!Array.isArray(state.customReleases)) state.customReleases = [];
      if (id) {
        const idx = state.customReleases.findIndex((r) => r.id === id);
        if (idx >= 0) state.customReleases[idx] = normalized;
        else state.customReleases.unshift(normalized);
      } else {
        state.customReleases.unshift(normalized);
        if (!state.wishlistedReleaseIds.includes(normalized.id)) {
          state.wishlistedReleaseIds.push(normalized.id);
        }
      }

      ui.tab = 'new';
      const promoted = promoteReleasedWishlistedTitles({ notify: true, skipSave: true });
      saveState({ trackChange: false });
      closeModal('releaseModalBackdrop');
      renderApp();
      if (!promoted.includes(normalized.title)) {
        showToast(id ? `Updated ${normalized.title}` : `Added ${normalized.title} to New & Upcoming`);
      }
    });
  }

  if (dom.viewModeToggle) {
    dom.viewModeToggle.querySelectorAll('[data-view-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.viewMode === 'grid' ? 'grid' : 'list';
        if (state.preferences.viewMode === mode) return;
        state.preferences.viewMode = mode;
        saveState({ trackChange: false });
        renderApp();
      });
    });
  }

  const timerFinishForm = document.getElementById('timerFinishForm');
  if (timerFinishForm) {
    timerFinishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.activeTimer) {
        closeModal('timerFinishModalBackdrop');
        return;
      }
      const game = state.games.find((g) => g.id === state.activeTimer.gameId);
      if (!game) {
        state.activeTimer = null;
        ui.focusNoteDraft = '';
        saveState({ trackChange: false });
        syncTimerInterval();
        closeModal('timerFinishModalBackdrop');
        closeModal('focusOverlayBackdrop');
        renderApp();
        return;
      }
      const hoursVal = Math.max(0.1, Math.min(99, Math.round((Number(document.getElementById('timerFinishHours').value) || 0.1) * 10) / 10));
      const progressVal = Math.max(0, Math.min(100, Math.round(Number(document.getElementById('timerFinishProgress').value) || 0)));
      const noteVal = document.getElementById('timerFinishNote').value.trim();

      pushUndoSnapshot(`Log timed session for ${game.title}`);
      const session = {
        id: `ses-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        hours: hoursVal,
        progress: progressVal,
        note: noteVal,
        createdAt: Date.now()
      };

      game.sessions = [session, ...(Array.isArray(game.sessions) ? game.sessions : [])];
      game.hours = Math.round((Number(game.hours || 0) + hoursVal) * 10) / 10;
      game.progress = progressVal;
      if (progressVal === 100) {
        game.status = 'Completed';
        game.completedAt = Date.now();
      } else if (game.status === 'Backlog') {
        game.status = 'Playing';
        game.completedAt = 0;
      } else if (game.status === 'Completed' && progressVal < 100) {
        game.completedAt = 0;
      }
      game.updatedAt = Date.now();

      state.activeTimer = null;
      ui.focusNoteDraft = '';
      syncTimerInterval();
      saveState();
      closeModal('timerFinishModalBackdrop');
      closeModal('focusOverlayBackdrop');
      playGentleChime('complete');
      renderApp();
      showUndoToast(`Logged +${formatHoursLabel(hoursVal)} for ${game.title}`);
    });
  }

  dom.bannerExportBtn.addEventListener('click', exportJsonBackup);
  dom.bannerDismissBtn.addEventListener('click', () => {
    state.preferences.backupReminderDismissedAt = Date.now();
    saveState({ isBackupAction: true });
    renderBackupBanner();
    showToast('Backup reminder snoozed for 3 days');
  });

  // Inline Quick-Add Form
  dom.quickAddBar.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = dom.quickAddTitle.value.trim();
    if (!title) {
      dom.quickAddTitle.focus();
      return;
    }
    pushUndoSnapshot(`Quick-add ${title}`);
    const status = dom.quickAddStatus.value;
    const isDone = status === 'Completed';
    state.games.unshift({
      id: `game-${Date.now()}`,
      title,
      platform: dom.quickAddPlatform.value,
      genre: 'Adventure',
      status,
      priority: 'Normal',
      progress: isDone ? 100 : 0,
      hours: 0,
      rating: 0,
      coverId: 'cover-cyan',
      customCoverDataUrl: '',
      notes: '',
      tags: [],
      shelfIds: ui.tab === 'library' && ui.shelfFilter !== 'All' ? [ui.shelfFilter] : [],
      checklist: [],
      sessions: [],
      journal: [],
      completedAt: isDone ? Date.now() : 0,
      updatedAt: Date.now()
    });
    dom.quickAddTitle.value = '';
    saveState();
    renderApp();
    dom.quickAddTitle.focus();
    showUndoToast(`Quick-added ${title}`);
  });

  // History modal tab switching & checklist
  document.querySelectorAll('[data-history-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      ui.historyTab = btn.dataset.historyTab;
      syncHistoryModalTabs();
      const game = state.games.find((g) => g.id === ui.historyGameId);
      if (game && ui.historyTab === 'checklist') renderChecklistPane(game);
      if (game && ui.historyTab === 'journal') renderJournalPane(game);
    });
  });

  const journalShotInput = document.getElementById('journalScreenshotInput');
  if (journalShotInput) {
    journalShotInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      try {
        ui.pendingJournalShot = await resizeImageFileToDataUrl(file, 480);
        renderJournalShotPreview();
        showToast('Screenshot attached');
      } catch (err) {
        showToast(err.message || 'Could not attach screenshot');
      }
    });
  }

  const clearShotBtn = document.getElementById('clearJournalShotBtn');
  if (clearShotBtn) {
    clearShotBtn.addEventListener('click', () => {
      ui.pendingJournalShot = '';
      renderJournalShotPreview();
    });
  }

  const journalForm = document.getElementById('journalEntryForm');
  if (journalForm) {
    journalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const game = state.games.find((g) => g.id === ui.historyGameId);
      if (!game) return;
      const titleInput = document.getElementById('journalTitleInput');
      const noteInput = document.getElementById('journalNoteInput');
      const titleVal = titleInput.value.trim();
      const noteVal = noteInput.value.trim();
      if (!noteVal && !ui.pendingJournalShot) {
        noteInput.focus();
        showToast('Write a note or attach a screenshot first');
        return;
      }
      if (!Array.isArray(game.journal)) game.journal = [];
      game.journal.unshift({
        id: `jrn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: titleVal,
        mood: ui.journalMood || 'focused',
        rating: ui.journalRating || 0,
        note: noteVal,
        screenshotDataUrl: ui.pendingJournalShot || '',
        createdAt: Date.now()
      });
      game.updatedAt = Date.now();
      titleInput.value = '';
      noteInput.value = '';
      ui.pendingJournalShot = '';
      ui.journalRating = 0;
      ui.journalMoodFilter = 'All';
      saveState();
      renderJournalPane(game);
      renderApp();
      showToast('Journal entry saved');
    });
  }

  document.getElementById('checklistAddForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const game = state.games.find((g) => g.id === ui.historyGameId);
    if (!game) return;
    const input = document.getElementById('checklistItemInput');
    const text = input.value.trim();
    if (!text) return;
    pushUndoSnapshot(`Add goal to ${game.title}`);
    if (!Array.isArray(game.checklist)) game.checklist = [];
    game.checklist.push({
      id: `chk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      text: text.slice(0, 100),
      done: false
    });
    game.updatedAt = Date.now();
    input.value = '';
    saveState();
    renderChecklistPane(game);
    renderApp();
    input.focus();
  });

  document.getElementById('syncProgressFromChecklistBtn').addEventListener('click', () => {
    const game = state.games.find((g) => g.id === ui.historyGameId);
    if (!game || !Array.isArray(game.checklist) || game.checklist.length === 0) return;
    pushUndoSnapshot(`Sync progress for ${game.title}`);
    const done = game.checklist.filter((c) => c.done).length;
    const pct = Math.round((done / game.checklist.length) * 100);
    game.progress = pct;
    if (pct === 100) {
      game.status = 'Completed';
      game.completedAt = Date.now();
    } else if (game.status === 'Completed') {
      game.status = 'Playing';
      game.completedAt = 0;
    }
    game.updatedAt = Date.now();
    saveState();
    renderHistoryModal();
    renderChecklistPane(game);
    renderApp();
    showUndoToast(`Synced progress to ${pct}%`);
  });

  document.getElementById('resetShortcutsBtn').addEventListener('click', () => {
    state.preferences.shortcuts = { ...DEFAULT_SHORTCUTS };
    ui.recordingShortcutId = null;
    saveState();
    renderShortcutsModal();
    renderSidebar();
    showToast('Keyboard shortcuts reset to defaults');
  });

  dom.searchInput.addEventListener('input', () => {
    ui.search = dom.searchInput.value;
    renderToolbar();
    if (ui.tab === 'games') renderGamesView(true);
    else if (ui.tab === 'library') renderGamesView(false);
    else if (ui.tab === 'streams') renderStreamsView();
    else if (ui.tab === 'new') renderNewReleasesView();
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
      if (e.target === backdrop) {
        backdrop.hidden = true;
        if (backdrop.id === 'shortcutsModalBackdrop') ui.recordingShortcutId = null;
      }
    });
  });

  // Command Palette input + keyboard navigation
  const cmdInput = document.getElementById('commandPaletteInput');
  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      ui.cmdQuery = cmdInput.value;
      ui.cmdSelectedIndex = 0;
      renderCommandPalette();
    });
    cmdInput.addEventListener('keydown', (e) => {
      const items = getCommandPaletteItems(ui.cmdQuery);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (items.length > 0) {
          ui.cmdSelectedIndex = (ui.cmdSelectedIndex + 1) % items.length;
          renderCommandPalette();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (items.length > 0) {
          ui.cmdSelectedIndex = (ui.cmdSelectedIndex - 1 + items.length) % items.length;
          renderCommandPalette();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (items[ui.cmdSelectedIndex]) executeCommandItem(items[ui.cmdSelectedIndex]);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeModal('commandPaletteBackdrop');
      }
    });
  }

  // Shelf Manager create form
  const shelfCreateForm = document.getElementById('shelfCreateForm');
  if (shelfCreateForm) {
    shelfCreateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newShelfNameInput');
      const colorSel = document.getElementById('newShelfColorSelect');
      const name = input.value.trim().slice(0, 28);
      if (!name) {
        input.focus();
        return;
      }
      if (getShelves().some((s) => s.name.toLowerCase() === name.toLowerCase())) {
        showToast('A shelf with that name already exists');
        input.focus();
        return;
      }
      pushUndoSnapshot(`Create shelf ${name}`);
      const newShelf = {
        id: `sh-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
        name,
        color: SHELF_COLORS.includes(colorSel.value) ? colorSel.value : 'teal'
      };
      state.preferences.shelves = [...getShelves(), newShelf];
      input.value = '';
      saveState();
      renderShelfManagerList();
      if (!document.getElementById('gameModalBackdrop')?.hidden) {
        ui.modalShelfIds.push(newShelf.id);
        renderGameShelvesPicker();
      }
      renderApp();
      showUndoToast(`Created shelf "${name}"`);
    });
  }

  // CSV Import Wizard handlers
  const csvFileInput = document.getElementById('csvFileInput');
  if (csvFileInput) {
    csvFileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      try {
        const text = await file.text();
        loadCsvIntoWizard(text, file.name);
      } catch {
        showToast('Could not read CSV file');
      }
    });
  }

  const csvLoadSampleBtn = document.getElementById('csvLoadSampleBtn');
  if (csvLoadSampleBtn) {
    csvLoadSampleBtn.addEventListener('click', () => {
      const pasteEl = document.getElementById('csvPasteInput');
      if (pasteEl) pasteEl.value = SAMPLE_IMPORT_CSV;
      loadCsvIntoWizard(SAMPLE_IMPORT_CSV, 'sample-backlog.csv');
    });
  }

  const csvParsePasteBtn = document.getElementById('csvParsePasteBtn');
  if (csvParsePasteBtn) {
    csvParsePasteBtn.addEventListener('click', () => {
      const pasteEl = document.getElementById('csvPasteInput');
      loadCsvIntoWizard(pasteEl?.value || '', 'Pasted CSV');
    });
  }

  const csvDupSel = document.getElementById('csvDuplicatePolicy');
  if (csvDupSel) {
    csvDupSel.addEventListener('change', () => {
      if (!ui.csvWizard) return;
      ui.csvWizard.duplicatePolicy = csvDupSel.value;
      renderCsvPreviewOnly();
    });
  }

  const csvShelfSel = document.getElementById('csvTargetShelfSelect');
  if (csvShelfSel) {
    csvShelfSel.addEventListener('change', () => {
      if (!ui.csvWizard) return;
      ui.csvWizard.targetShelfId = csvShelfSel.value;
    });
  }

  const csvConfirmBtn = document.getElementById('csvConfirmImportBtn');
  if (csvConfirmBtn) {
    csvConfirmBtn.addEventListener('click', commitCsvImport);
  }

  const steamLookupForm = document.getElementById('steamLookupForm');
  if (steamLookupForm) {
    steamLookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputEl = document.getElementById('steamIdInput');
      fetchSteamLibraryFromApi(inputEl?.value || '');
    });
  }

  const steamToggleKeyMaskBtn = document.getElementById('steamToggleKeyMaskBtn');
  if (steamToggleKeyMaskBtn) {
    steamToggleKeyMaskBtn.addEventListener('click', () => {
      const keyInput = document.getElementById('steamApiKeyInput');
      if (!keyInput) return;
      const isPassword = keyInput.type === 'password';
      keyInput.type = isPassword ? 'text' : 'password';
      steamToggleKeyMaskBtn.textContent = isPassword ? 'Hide' : 'Show';
    });
  }

  const steamClearKeyBtn = document.getElementById('steamClearKeyBtn');
  if (steamClearKeyBtn) {
    steamClearKeyBtn.addEventListener('click', () => {
      const keyInput = document.getElementById('steamApiKeyInput');
      if (keyInput) keyInput.value = '';
      state.preferences.steamApiKey = '';
      saveState({ trackChange: false });
      showToast('Steam API key removed from local storage');
    });
  }

  // Interactive Steam Key Tooltip listeners
  const steamKeyTooltipBtn = document.getElementById('steamKeyTooltipBtn');
  const steamKeyTooltipWrap = document.getElementById('steamKeyTooltipWrap');
  const closeSteamKeyTooltipBtn = document.getElementById('closeSteamKeyTooltipBtn');
  const steamTooltipGotItBtn = document.getElementById('steamTooltipGotItBtn');

  let tooltipHoverTimer = null;

  if (steamKeyTooltipBtn) {
    steamKeyTooltipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const popover = document.getElementById('steamKeyTooltipPopover');
      const isCurrentlyHidden = popover ? popover.hidden : true;
      if (isCurrentlyHidden) {
        setSteamKeyTooltipOpen(true, true);
      } else if (steamKeyTooltipPinned) {
        setSteamKeyTooltipOpen(false, false);
      } else {
        // Was opened by hover preview: pin it open
        steamKeyTooltipPinned = true;
      }
    });
  }

  if (closeSteamKeyTooltipBtn) {
    closeSteamKeyTooltipBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setSteamKeyTooltipOpen(false, false);
      steamKeyTooltipBtn?.focus();
    });
  }

  if (steamTooltipGotItBtn) {
    steamTooltipGotItBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setSteamKeyTooltipOpen(false, false);
      document.getElementById('steamApiKeyInput')?.focus();
    });
  }

  if (steamKeyTooltipWrap) {
    steamKeyTooltipWrap.addEventListener('mouseenter', () => {
      if (tooltipHoverTimer) clearTimeout(tooltipHoverTimer);
      setSteamKeyTooltipOpen(true, steamKeyTooltipPinned);
    });
    steamKeyTooltipWrap.addEventListener('mouseleave', () => {
      if (steamKeyTooltipPinned) return;
      if (tooltipHoverTimer) clearTimeout(tooltipHoverTimer);
      tooltipHoverTimer = setTimeout(() => {
        if (!steamKeyTooltipPinned) {
          setSteamKeyTooltipOpen(false, false);
        }
      }, 240);
    });
  }

  document.addEventListener('click', (e) => {
    const wrap = document.getElementById('steamKeyTooltipWrap');
    if (wrap && !wrap.contains(e.target)) {
      setSteamKeyTooltipOpen(false, false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const popover = document.getElementById('steamKeyTooltipPopover');
      if (popover && !popover.hidden) {
        setSteamKeyTooltipOpen(false, false);
        steamKeyTooltipBtn?.focus();
      }
    }
  });

  const steamLoadSampleBtn = document.getElementById('steamLoadSampleBtn');
  if (steamLoadSampleBtn) {
    steamLoadSampleBtn.addEventListener('click', () => {
      const idEl = document.getElementById('steamIdInput');
      if (idEl && !idEl.value.trim()) idEl.value = 'gordon_glass';
      setSteamFetchStatus('Loaded sample Steam library (7 PC titles). Adjust mapping rules and preview below.', 'success');
      loadSteamPayloadIntoWizard(SAMPLE_STEAM_LIBRARY_PAYLOAD);
    });
  }

  const steamParseJsonBtn = document.getElementById('steamParseJsonBtn');
  if (steamParseJsonBtn) {
    steamParseJsonBtn.addEventListener('click', () => {
      const pasteBox = document.getElementById('steamJsonPasteInput');
      try {
        const parsedPayload = parseSteamJsonInput(pasteBox?.value || '');
        setSteamFetchStatus(
          `Loaded ${parsedPayload.games.length} Steam ${parsedPayload.games.length === 1 ? 'game' : 'games'} from pasted JSON.`,
          'success'
        );
        loadSteamPayloadIntoWizard(parsedPayload);
      } catch (err) {
        setSteamFetchStatus(err.message || 'Could not parse Steam JSON.', 'error');
      }
    });
  }

  const steamDupSel = document.getElementById('steamDuplicatePolicy');
  if (steamDupSel) {
    steamDupSel.addEventListener('change', () => {
      if (!ui.steamWizard) return;
      ui.steamWizard.duplicatePolicy = steamDupSel.value;
      renderSteamPreviewOnly();
    });
  }

  const steamMinSel = document.getElementById('steamMinMinutesSelect');
  if (steamMinSel) {
    steamMinSel.addEventListener('change', () => {
      if (!ui.steamWizard) return;
      ui.steamWizard.minMinutes = Number(steamMinSel.value) || 0;
      renderSteamPreviewOnly();
    });
  }

  const steamUnplayedSel = document.getElementById('steamUnplayedStatus');
  if (steamUnplayedSel) {
    steamUnplayedSel.addEventListener('change', () => {
      if (!ui.steamWizard) return;
      ui.steamWizard.unplayedStatus = steamUnplayedSel.value;
      renderSteamPreviewOnly();
    });
  }

  const steamPlayedSel = document.getElementById('steamPlayedStatus');
  if (steamPlayedSel) {
    steamPlayedSel.addEventListener('change', () => {
      if (!ui.steamWizard) return;
      ui.steamWizard.playedStatus = steamPlayedSel.value;
      renderSteamPreviewOnly();
    });
  }

  const steamShelfSel = document.getElementById('steamTargetShelfSelect');
  if (steamShelfSel) {
    steamShelfSel.addEventListener('change', () => {
      if (!ui.steamWizard) return;
      ui.steamWizard.targetShelfId = steamShelfSel.value;
    });
  }

  const steamTagsInput = document.getElementById('steamTagsInput');
  if (steamTagsInput) {
    steamTagsInput.addEventListener('input', () => {
      if (!ui.steamWizard) return;
      ui.steamWizard.extraTagsRaw = steamTagsInput.value;
    });
  }

  const steamRecentToggle = document.getElementById('steamRecentPlayingToggle');
  if (steamRecentToggle) {
    steamRecentToggle.addEventListener('change', () => {
      if (!ui.steamWizard) return;
      ui.steamWizard.recentAsPlaying = steamRecentToggle.checked;
      renderSteamPreviewOnly();
    });
  }

  const steamHighHoursToggle = document.getElementById('steamHighHoursCompletedToggle');
  if (steamHighHoursToggle) {
    steamHighHoursToggle.addEventListener('change', () => {
      if (!ui.steamWizard) return;
      ui.steamWizard.highHoursAsCompleted = steamHighHoursToggle.checked;
      renderSteamPreviewOnly();
    });
  }

  const steamFilterInput = document.getElementById('steamFilterInput');
  if (steamFilterInput) {
    steamFilterInput.addEventListener('input', () => {
      if (!ui.steamWizard) return;
      ui.steamWizard.filterText = steamFilterInput.value;
      renderSteamPreviewOnly();
    });
  }

  const steamSelectAllBtn = document.getElementById('steamSelectAllBtn');
  if (steamSelectAllBtn) {
    steamSelectAllBtn.addEventListener('click', () => {
      if (!ui.steamWizard) return;
      getFilteredSteamGames(ui.steamWizard).forEach((g) => ui.steamWizard.selectedAppIds.add(g.appId));
      renderSteamPreviewOnly();
    });
  }

  const steamDeselectAllBtn = document.getElementById('steamDeselectAllBtn');
  if (steamDeselectAllBtn) {
    steamDeselectAllBtn.addEventListener('click', () => {
      if (!ui.steamWizard) return;
      getFilteredSteamGames(ui.steamWizard).forEach((g) => ui.steamWizard.selectedAppIds.delete(g.appId));
      renderSteamPreviewOnly();
    });
  }

  const steamEnrichBtn = document.getElementById('steamEnrichBtn');
  if (steamEnrichBtn) {
    steamEnrichBtn.addEventListener('click', () => {
      void enrichSteamWizardGames({ limit: 30, silent: false });
    });
  }

  const steamConfirmBtn = document.getElementById('steamConfirmImportBtn');
  if (steamConfirmBtn) {
    steamConfirmBtn.addEventListener('click', commitSteamImport);
  }

  // Local Sync & Backup Diff Modal events
  const syncPingBtn = document.getElementById('syncPingTabsBtn');
  if (syncPingBtn) {
    syncPingBtn.addEventListener('click', () => {
      broadcastTabSyncMessage({ type: 'HELLO' });
      const pulled = pullLatestFromLocalStorage('manual refresh');
      pulseSyncChip(pulled ? 'Synced newer data from storage' : 'Checked all open tabs');
      showToast(pulled ? 'Pulled latest state from another tab' : `${getLivePeerCount() + 1} tab(s) synchronized locally`);
    });
  }

  const syncCopyBtn = document.getElementById('syncCopySnapshotBtn');
  if (syncCopyBtn) {
    syncCopyBtn.addEventListener('click', async () => {
      const jsonText = JSON.stringify(state, null, 2);
      try {
        await navigator.clipboard.writeText(jsonText);
        showToast('Copied current state JSON to clipboard');
      } catch {
        const pasteBox = document.getElementById('diffPasteInput');
        if (pasteBox) {
          pasteBox.value = jsonText;
          const details = pasteBox.closest('details');
          if (details) details.open = true;
        }
        showToast('Placed state JSON into text box');
      }
    });
  }

  const diffFileInput = document.getElementById('diffFileInput');
  if (diffFileInput) {
    diffFileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        loadIncomingIntoDiffWizard(parsed, file.name);
      } catch {
        showToast('Could not parse JSON backup file');
      }
    });
  }

  const diffCompareSessionBtn = document.getElementById('diffCompareSessionBtn');
  if (diffCompareSessionBtn) {
    diffCompareSessionBtn.addEventListener('click', () => {
      loadIncomingIntoDiffWizard(sessionStartSnapshot, 'Session Start Snapshot');
    });
  }

  const diffCompareCheckpointBtn = document.getElementById('diffCompareCheckpointBtn');
  if (diffCompareCheckpointBtn) {
    diffCompareCheckpointBtn.addEventListener('click', () => {
      try {
        const raw = localStorage.getItem(CHECKPOINT_STORAGE_KEY);
        if (!raw) {
          showToast('No saved checkpoint yet — click Save Checkpoint first');
          return;
        }
        const parsed = JSON.parse(raw);
        loadIncomingIntoDiffWizard(parsed.state || parsed, `Checkpoint (${formatSessionDate(parsed.savedAt)})`);
      } catch {
        showToast('Could not read saved checkpoint');
      }
    });
  }

  const diffLoadSampleBtn = document.getElementById('diffLoadSampleBtn');
  if (diffLoadSampleBtn) {
    diffLoadSampleBtn.addEventListener('click', () => {
      loadIncomingIntoDiffWizard(buildSampleDiffSnapshot(), 'Sample Multi-Device Backup');
    });
  }

  const diffSaveCheckpointBtn = document.getElementById('diffSaveCheckpointBtn');
  if (diffSaveCheckpointBtn) {
    diffSaveCheckpointBtn.addEventListener('click', () => saveLocalCheckpoint(false));
  }

  const diffParsePasteBtn = document.getElementById('diffParsePasteBtn');
  if (diffParsePasteBtn) {
    diffParsePasteBtn.addEventListener('click', () => {
      const txt = document.getElementById('diffPasteInput')?.value || '';
      try {
        loadIncomingIntoDiffWizard(JSON.parse(txt), 'Pasted JSON Snapshot');
      } catch {
        showToast('Invalid JSON pasted. Please check formatting.');
      }
    });
  }

  const diffSelectAllBtn = document.getElementById('diffSelectAllBtn');
  if (diffSelectAllBtn) {
    diffSelectAllBtn.addEventListener('click', () => {
      if (!ui.diffWizard) return;
      const { added, updated } = ui.diffWizard.diff;
      ui.diffWizard.selectedIds = new Set([...added.map((a) => a.key), ...updated.map((u) => u.key)]);
      renderSyncDiffResults();
    });
  }

  const diffSelectNoneBtn = document.getElementById('diffSelectNoneBtn');
  if (diffSelectNoneBtn) {
    diffSelectNoneBtn.addEventListener('click', () => {
      if (!ui.diffWizard) return;
      ui.diffWizard.selectedIds.clear();
      renderSyncDiffResults();
    });
  }

  const diffApplyMergeBtn = document.getElementById('diffApplyMergeBtn');
  if (diffApplyMergeBtn) {
    diffApplyMergeBtn.addEventListener('click', applySelectedBackupMerge);
  }

  const diffReplaceAllBtn = document.getElementById('diffReplaceAllBtn');
  if (diffReplaceAllBtn) {
    diffReplaceAllBtn.addEventListener('click', applyFullBackupReplace);
  }

  // Global keyboard handler (Cmd/Ctrl+K + Cmd/Ctrl+Z + Escape + customizable shortcuts + recording)
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k' && !ui.recordingShortcutId) {
      e.preventDefault();
      const backdrop = document.getElementById('commandPaletteBackdrop');
      if (backdrop && !backdrop.hidden) closeModal('commandPaletteBackdrop');
      else openCommandPalette();
      return;
    }

    if (e.key === 'Escape') {
      if (ui.recordingShortcutId) {
        ui.recordingShortcutId = null;
        renderShortcutsModal();
        return;
      }
      closeAllModals();
      closeMobileSidebar();
      return;
    }

    if (ui.recordingShortcutId) {
      e.preventDefault();
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return;
      const recorded = e.key.toLowerCase();
      const conflictEntry = Object.entries(state.preferences.shortcuts).find(
        ([k, v]) => k !== ui.recordingShortcutId && v === recorded
      );
      if (conflictEntry) {
        const meta = SHORTCUT_META.find((m) => m.id === conflictEntry[0]);
        showToast(`"${formatKeyLabel(recorded)}" is already assigned to ${meta ? meta.label : conflictEntry[0]}`);
        return;
      }
      state.preferences.shortcuts[ui.recordingShortcutId] = recorded;
      ui.recordingShortcutId = null;
      saveState();
      renderShortcutsModal();
      renderSidebar();
      showToast(`Shortcut saved (${formatKeyLabel(recorded)})`);
      return;
    }

    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const inEditable = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);

    if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'z' && !inEditable) {
      e.preventDefault();
      performUndo();
      return;
    }

    if (inEditable) {
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key.toLowerCase();
    const sc = state.preferences.shortcuts;
    if (key === sc.search) {
      e.preventDefault();
      if (ui.tab === 'stats') { ui.tab = 'games'; renderApp(); }
      dom.searchInput.focus();
    } else if (key === sc.quickAdd) {
      e.preventDefault();
      toggleQuickAddBar();
    } else if (key === sc.newGame) {
      e.preventDefault();
      openGameModal(null);
    } else if (key === sc.pickNext) {
      e.preventDefault();
      openBacklogPicker();
    } else if (key === sc.toggleTheme) {
      e.preventDefault();
      state.preferences.theme = state.preferences.theme === 'dark' ? 'light' : 'dark';
      applyAppearance();
      saveState();
      renderAppearanceControls();
    } else if (key === sc.tabStreams) {
      ui.tab = 'streams'; renderApp();
    } else if (key === sc.tabGames) {
      ui.tab = 'games'; renderApp();
    } else if (key === sc.tabStats) {
      ui.tab = 'stats'; renderApp();
    } else if (key === sc.tabNew) {
      ui.tab = 'new'; renderApp();
    } else if (key === sc.tabLibrary) {
      ui.tab = 'library'; renderApp();
    } else if (key === sc.showShortcuts) {
      e.preventDefault();
      openShortcutsModal();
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

  const gameTagsInputEl = document.getElementById('gameTagsInput');
  if (gameTagsInputEl) {
    gameTagsInputEl.addEventListener('input', renderGameTagSuggestions);
  }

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

  const clearStoreArtBtn = document.getElementById('clearStoreArtBtn');
  if (clearStoreArtBtn) {
    clearStoreArtBtn.addEventListener('click', () => {
      ui.pendingStoreCoverUrl = '';
      ui.pendingStoreMeta = null;
      document.getElementById('gameCoverUploadNote').textContent = 'Optional · Stored locally in your browser';
      renderCoverPicker();
    });
  }

  const lookupStoreBtn = document.getElementById('lookupStoreBtn');
  const setStoreLookupFeedback = (msg, tone = '') => {
    const el = document.getElementById('storeLookupStatus');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('is-error', 'is-success');
    if (tone) el.classList.add(`is-${tone}`);
  };

  const applyStoreMatchToForm = async (item) => {
    const resultsBox = document.getElementById('storeSearchResults');
    setStoreLookupFeedback(`Loading details for ${item.title}...`);
    try {
      const details = await fetchStoreDetails(item.appId);
      const titleEl = document.getElementById('gameTitleInput');
      const genreEl = document.getElementById('gameGenreInput');
      const tagsEl = document.getElementById('gameTagsInput');

      if (titleEl) titleEl.value = details.title;
      if (genreEl && details.primaryGenre) genreEl.value = details.primaryGenre;
      if (tagsEl && Array.isArray(details.tags) && details.tags.length > 0) {
        const merged = normalizeTagsList([...parseTagInputValue(tagsEl.value), ...details.tags]);
        tagsEl.value = merged.join(', ');
        renderGameTagSuggestions();
      }
      ui.pendingCustomCover = '';
      ui.pendingStoreCoverUrl = details.coverUrl;
      ui.pendingStoreMeta = {
        appId: details.appId,
        developer: details.developer,
        releaseYear: details.releaseYear,
        metacritic: details.metacritic,
        shortDesc: details.shortDesc,
        coverUrl: details.coverUrl
      };
      document.getElementById('gameCoverUploadNote').textContent = 'Steam Store art active (or upload/pick a preset)';
      if (resultsBox) resultsBox.hidden = true;
      renderCoverPicker();
      setStoreLookupFeedback(`Applied ${details.title}`, 'success');
    } catch (err) {
      setStoreLookupFeedback(err?.message || 'Could not apply store metadata.', 'error');
    }
  };

  if (lookupStoreBtn) {
    lookupStoreBtn.addEventListener('click', async () => {
      const query = document.getElementById('gameTitleInput')?.value.trim() || '';
      const resultsBox = document.getElementById('storeSearchResults');
      if (query.length < 2) {
        setStoreLookupFeedback('Type at least 2 characters in Title first.', 'error');
        document.getElementById('gameTitleInput')?.focus();
        return;
      }

      lookupStoreBtn.disabled = true;
      lookupStoreBtn.textContent = 'Searching...';
      setStoreLookupFeedback('Searching Steam Store...');
      try {
        const items = await fetchStoreSearch(query);
        if (!resultsBox) return;
        if (items.length === 0) {
          resultsBox.hidden = true;
          resultsBox.replaceChildren();
          setStoreLookupFeedback('No Steam Store matches found.', 'error');
          return;
        }
        resultsBox.replaceChildren(
          ...items.map((item) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'store-search-item';
            btn.setAttribute('role', 'option');

            if (isSafeSteamImageUrl(item.coverUrl || item.tinyImage)) {
              const thumb = document.createElement('img');
              thumb.className = 'store-search-thumb';
              thumb.src = item.coverUrl || item.tinyImage;
              thumb.alt = '';
              thumb.referrerPolicy = 'no-referrer';
              thumb.addEventListener('error', () => thumb.remove());
              btn.append(thumb);
            }

            const copy = document.createElement('div');
            copy.className = 'store-search-copy';
            const nameEl = document.createElement('strong');
            nameEl.textContent = item.title;
            const subEl = document.createElement('span');
            const subBits = [`AppID ${item.appId}`];
            if (item.metacritic > 0) subBits.push(`MC ${item.metacritic}`);
            if (Array.isArray(item.platforms) && item.platforms.length > 0) subBits.push(item.platforms.join(' / '));
            subEl.textContent = subBits.join(' · ');
            copy.append(nameEl, subEl);

            const applyPill = document.createElement('span');
            applyPill.className = 'store-search-apply';
            applyPill.textContent = 'Apply';

            btn.append(copy, applyPill);
            btn.addEventListener('click', () => {
              void applyStoreMatchToForm(item);
            });
            return btn;
          })
        );
        resultsBox.hidden = false;
        setStoreLookupFeedback(`${items.length} ${items.length === 1 ? 'match' : 'matches'} found`, 'success');
      } catch (err) {
        setStoreLookupFeedback(err?.message || 'Store lookup failed.', 'error');
      } finally {
        lookupStoreBtn.disabled = false;
        lookupStoreBtn.textContent = 'Lookup Store';
      }
    });
  }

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

    const validShelfIds = new Set(getShelves().map((s) => s.id));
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
      coverUrl: ui.pendingStoreCoverUrl,
      storeMeta: ui.pendingStoreMeta ? { ...ui.pendingStoreMeta } : null,
      notes: document.getElementById('gameNotesInput').value.trim(),
      tags: parseTagInputValue(document.getElementById('gameTagsInput')?.value || ''),
      shelfIds: ui.modalShelfIds.filter((sid) => validShelfIds.has(sid)),
      updatedAt: Date.now()
    };

    pushUndoSnapshot(id ? `Edit ${title}` : `Add ${title}`);

    if (id) {
      const target = state.games.find((g) => g.id === id);
      if (target) {
        if (payload.status === 'Completed' && target.status !== 'Completed') {
          payload.completedAt = Date.now();
        } else if (payload.status !== 'Completed') {
          payload.completedAt = 0;
        }
        Object.assign(target, payload);
      }
      showUndoToast(`Updated ${title}`);
    } else {
      state.games.unshift({
        id: `game-${Date.now()}`,
        checklist: [],
        sessions: [],
        journal: [],
        completedAt: payload.status === 'Completed' ? Date.now() : 0,
        ...payload
      });
      showUndoToast(`Added ${title}`);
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
    state.preferences.autoBackup = {
      enabled: Boolean(document.getElementById('autoBackupToggle')?.checked),
      mode: document.getElementById('autoBackupMode')?.value || 'changes-10'
    };

    saveState();
    closeModal('profileModalBackdrop');
    renderApp();
    showToast('Profile & backup settings saved');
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
        syncTimerInterval();
        ui.search = '';
        dom.searchInput.value = '';
        ui.platformFilter = 'All';
        ui.statusFilter = 'All';
        ui.streamFilter = 'All';
        ui.releaseFilter = 'All';
        applyAppearance();
        saveState({ silentAchievements: true });
        renderApp();
        showToast(`Imported ${state.games.length} games from backup`);
      };
      openModal('confirmModalBackdrop');
    } catch {
      showToast('Could not read JSON file. Check that it is valid JSON.');
    }
  });

  document.getElementById('exportDataBtn').addEventListener('click', exportJsonBackup);
  document.getElementById('exportCsvBtn').addEventListener('click', exportGamesCsv);

  document.getElementById('resetDataBtn').addEventListener('click', () => {
    closeModal('profileModalBackdrop');
    document.getElementById('confirmModalTitle').textContent = 'Reset Demo Data';
    document.getElementById('confirmModalCopy').textContent = 'Restore the default sample profile, games, and preferences? This replaces your current local data.';
    document.getElementById('confirmActionBtn').textContent = 'Reset Data';
    ui.confirmCallback = () => {
      state = createDefaultState();
      syncTimerInterval();
      ui.search = '';
      dom.searchInput.value = '';
      ui.platformFilter = 'All';
      ui.statusFilter = 'All';
      ui.streamFilter = 'All';
      ui.releaseFilter = 'All';
      applyAppearance();
      saveState({ silentAchievements: true });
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

    pushUndoSnapshot(`Log session for ${game.title}`);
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
    if (progress === 100) {
      game.status = 'Completed';
      game.completedAt = Date.now();
    } else if (game.status === 'Backlog') {
      game.status = 'Playing';
      game.completedAt = 0;
    } else if (game.status === 'Completed' && progress < 100) {
      game.completedAt = 0;
    }
    game.updatedAt = Date.now();

    document.getElementById('sessionNoteInput').value = '';
    saveState();
    renderHistoryModal();
    renderApp();
    showUndoToast(`Logged +${formatHoursLabel(hours)} for ${game.title}`);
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
    pushUndoSnapshot(`Start ${game.title}`);
    game.status = 'Playing';
    game.updatedAt = Date.now();
    ui.tab = 'games';
    saveState();
    closeModal('backlogPickerModalBackdrop');
    renderApp();
    showUndoToast(`Now playing ${game.title}`);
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
    pushUndoSnapshot(`Track ${st.gameTitle}`);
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
      tags: [],
      shelfIds: [],
      sessions: [],
      checklist: [],
      journal: [],
      completedAt: 0,
      updatedAt: Date.now()
    });
    saveState();
    closeModal('streamModalBackdrop');
    renderApp();
    showUndoToast(`Added ${st.gameTitle} to Library`);
  });
}

applyAppearance();
wireEvents();
syncTimerInterval();
initPwaAndConnectivity();
initMultiTabSync();
promoteReleasedWishlistedTitles({ notify: true });
renderApp();
