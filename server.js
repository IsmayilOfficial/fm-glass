import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.use(express.json({ limit: '16kb' }));

function getServerSteamApiKey() {
  return String(process.env.STEAM_API_KEY || '').trim();
}

function parseSteamIdentifier(rawInput) {
  if (typeof rawInput !== 'string') {
    throw new Error('Enter a SteamID64, custom vanity ID, or steamcommunity.com profile URL.');
  }
  const trimmed = rawInput.trim();
  if (!trimmed || trimmed.length > 200) {
    throw new Error('Steam identifier must be between 1 and 200 characters.');
  }

  if (/^7656119\d{10}$/.test(trimmed)) {
    return { kind: 'steamid', steamId: trimmed };
  }

  if (/^https?:\/\//i.test(trimmed)) {
    let parsed;
    try {
      parsed = new URL(trimmed);
    } catch {
      throw new Error('Invalid Steam profile URL.');
    }
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      throw new Error('Only HTTPS Steam Community URLs are supported.');
    }
    const hostname = parsed.hostname.toLowerCase();
    if (hostname !== 'steamcommunity.com' && hostname !== 'www.steamcommunity.com') {
      throw new Error('Only steamcommunity.com profile URLs are allowed.');
    }
    if (parsed.username || parsed.password || parsed.port) {
      throw new Error('Invalid Steam Community URL format.');
    }
    const profileMatch = parsed.pathname.match(/^\/profiles\/(7656119\d{10})(?:\/.*)?$/);
    if (profileMatch) {
      return { kind: 'steamid', steamId: profileMatch[1] };
    }
    const vanityMatch = parsed.pathname.match(/^\/id\/([a-zA-Z0-9_-]{2,64})(?:\/.*)?$/);
    if (vanityMatch) {
      return { kind: 'vanity', vanity: vanityMatch[1] };
    }
    throw new Error('URL must point to /id/<username> or /profiles/<steamid64>.');
  }

  const slashProfile = trimmed.match(/^profiles\/(7656119\d{10})\/?$/i);
  if (slashProfile) {
    return { kind: 'steamid', steamId: slashProfile[1] };
  }

  const slashVanity = trimmed.match(/^id\/([a-zA-Z0-9_-]{2,64})\/?$/i);
  if (slashVanity) {
    return { kind: 'vanity', vanity: slashVanity[1] };
  }

  if (/^[a-zA-Z0-9_-]{2,64}$/.test(trimmed)) {
    return { kind: 'vanity', vanity: trimmed };
  }

  throw new Error('Enter a 17-digit SteamID64, custom vanity handle, or steamcommunity.com profile URL.');
}

function decodeXmlTagValue(xml, tagName) {
  const re = new RegExp(`<${tagName}>([\\s\\S]*?)<\\/${tagName}>`, 'i');
  const match = xml.match(re);
  if (!match) return '';
  let val = match[1].trim();
  const cdata = val.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/);
  if (cdata) val = cdata[1];
  return val
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function sanitizeSteamImageUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) return '';
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return '';
    const host = parsed.hostname.toLowerCase();
    const allowed =
      host.endsWith('.steamstatic.com') ||
      host.endsWith('.steampowered.com') ||
      host === 'avatars.steamstatic.com';
    return allowed ? parsed.toString() : '';
  } catch {
    return '';
  }
}

function buildSteamGameIconUrl(appId, iconHash) {
  const idNum = Number(appId);
  if (!Number.isInteger(idNum) || idNum <= 0) return '';
  if (typeof iconHash === 'string' && /^[a-f0-9]{16,64}$/i.test(iconHash.trim())) {
    return `https://media.steampowered.com/steamcommunity/public/images/apps/${idNum}/${iconHash.trim()}.jpg`;
  }
  return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${idNum}/capsule_184x69.jpg`;
}

function normalizeSteamGamesList(rawGames) {
  if (!Array.isArray(rawGames)) return [];
  const normalized = [];
  for (const item of rawGames) {
    if (!item || typeof item !== 'object') continue;
    const appId = Number(item.appid ?? item.appId);
    if (!Number.isInteger(appId) || appId <= 0) continue;
    const name = String(item.name || '').trim() || `Steam App ${appId}`;
    const playtimeMinutes = Math.max(0, Math.round(Number(item.playtime_forever ?? item.playtimeMinutes) || 0));
    const playtime2WeeksMinutes = Math.max(0, Math.round(Number(item.playtime_2weeks ?? item.playtime2WeeksMinutes) || 0));
    const rtimeLastPlayed = Number(item.rtime_last_played) || 0;
    const lastPlayedAt = rtimeLastPlayed > 0 ? rtimeLastPlayed * 1000 : 0;
    const iconUrl =
      sanitizeSteamImageUrl(item.iconUrl || item.logo) ||
      buildSteamGameIconUrl(appId, item.img_icon_url);
    normalized.push({
      appId,
      name: name.slice(0, 100),
      playtimeMinutes,
      playtime2WeeksMinutes,
      lastPlayedAt,
      iconUrl
    });
  }
  normalized.sort((a, b) => b.playtimeMinutes - a.playtimeMinutes || a.name.localeCompare(b.name));
  return normalized;
}

async function fetchJsonSafe(url) {
  const res = await fetch(url, {
    headers: { Accept: 'application/json', 'User-Agent': 'FMGlassTracker/1.0' },
    signal: AbortSignal.timeout(9000)
  });
  if (res.status === 403) {
    throw new Error('Steam Web API returned 403 Forbidden. Please check that your Steam Web API key is valid.');
  }
  if (!res.ok) {
    throw new Error(`Steam Web API returned HTTP ${res.status}.`);
  }
  return res.json();
}

async function fetchSteamXmlProfile(parsedId) {
  const targetUrl =
    parsedId.kind === 'steamid'
      ? `https://steamcommunity.com/profiles/${encodeURIComponent(parsedId.steamId)}/?xml=1`
      : `https://steamcommunity.com/id/${encodeURIComponent(parsedId.vanity)}/?xml=1`;

  const res = await fetch(targetUrl, {
    headers: { Accept: 'application/xml, text/xml', 'User-Agent': 'FMGlassTracker/1.0' },
    signal: AbortSignal.timeout(9000)
  });
  if (!res.ok) {
    throw new Error(`Steam Community returned HTTP ${res.status}.`);
  }
  const xml = await res.text();
  if (!xml.includes('<profile>') || xml.includes('<error>')) {
    const errMsg = decodeXmlTagValue(xml, 'error') || 'Steam profile could not be found.';
    throw new Error(errMsg);
  }
  const steamId = decodeXmlTagValue(xml, 'steamID64');
  if (!/^7656119\d{10}$/.test(steamId)) {
    throw new Error('Could not resolve a valid SteamID64 for that profile.');
  }
  return {
    steamId,
    personaName: decodeXmlTagValue(xml, 'steamID') || steamId,
    privacyState: decodeXmlTagValue(xml, 'privacyState') || 'unknown',
    avatarUrl: sanitizeSteamImageUrl(decodeXmlTagValue(xml, 'avatarMedium') || decodeXmlTagValue(xml, 'avatarFull')),
    profileUrl: `https://steamcommunity.com/profiles/${steamId}`
  };
}

async function tryFetchPublicCommunityGames(steamId) {
  const url = `https://steamcommunity.com/profiles/${encodeURIComponent(steamId)}/games/?tab=all`;
  const res = await fetch(url, {
    headers: { Accept: 'text/html', 'User-Agent': 'FMGlassTracker/1.0' },
    signal: AbortSignal.timeout(9000)
  });
  if (!res.ok) return null;
  const html = await res.text();
  const rgMatch = html.match(/var\s+rgGames\s*=\s*(\[[\s\S]*?\]);/);
  if (rgMatch) {
    try {
      const parsed = JSON.parse(rgMatch[1]);
      if (Array.isArray(parsed)) return parsed;
    } catch {
      return null;
    }
  }
  return null;
}

const STORE_CACHE = new Map();
const STORE_CACHE_TTL_MS = 30 * 60 * 1000;
const STORE_CACHE_MAX_ENTRIES = 300;

function getStoreCache(key) {
  const hit = STORE_CACHE.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > STORE_CACHE_TTL_MS) {
    STORE_CACHE.delete(key);
    return null;
  }
  return hit.value;
}

function setStoreCache(key, value) {
  if (STORE_CACHE.size >= STORE_CACHE_MAX_ENTRIES) {
    const oldestKey = STORE_CACHE.keys().next().value;
    if (oldestKey) STORE_CACHE.delete(oldestKey);
  }
  STORE_CACHE.set(key, { at: Date.now(), value });
}

function stripHtmlTags(raw) {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractReleaseYear(dateStr) {
  if (typeof dateStr !== 'string') return 0;
  const match = dateStr.match(/\b(19[7-9]\d|20[0-3]\d)\b/);
  return match ? Number(match[1]) : 0;
}

function buildSteamHeaderUrl(appId) {
  const idNum = Number(appId);
  if (!Number.isInteger(idNum) || idNum <= 0) return '';
  return `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${idNum}/header.jpg`;
}

async function fetchSteamStoreDetails(appIdInput) {
  const appId = Number(appIdInput);
  if (!Number.isInteger(appId) || appId <= 0 || appId > 999999999) {
    throw new Error('Invalid Steam AppID.');
  }

  const cacheKey = `details:${appId}`;
  const cached = getStoreCache(cacheKey);
  if (cached) return cached;

  const url = `https://store.steampowered.com/api/appdetails?appids=${encodeURIComponent(String(appId))}&cc=US&l=english`;
  const data = await fetchJsonSafe(url);
  const entry = data?.[String(appId)];
  if (!entry || entry.success !== true || !entry.data || typeof entry.data !== 'object') {
    throw new Error(`No public Steam Store details found for AppID ${appId}.`);
  }

  const raw = entry.data;
  const genres = Array.isArray(raw.genres)
    ? raw.genres
      .map((g) => String(g?.description || '').trim().slice(0, 28))
      .filter(Boolean)
      .slice(0, 4)
    : [];
  const primaryGenre = genres.length > 0
    ? genres.slice(0, 2).join(', ').slice(0, 40)
    : '';
  const rawCats = Array.isArray(raw.categories)
    ? raw.categories.map((c) => String(c?.description || '').trim())
    : [];
  const tags = [];
  genres.slice(0, 2).forEach((g) => {
    if (g && !tags.includes(g)) tags.push(g);
  });
  if (rawCats.some((c) => /co-?op/i.test(c))) tags.push('Co-op');
  else if (rawCats.some((c) => /multi-?player/i.test(c))) tags.push('Multiplayer');
  if (rawCats.some((c) => /controller/i.test(c))) tags.push('Controller');

  const devRaw = Array.isArray(raw.developers) && raw.developers.length > 0
    ? raw.developers[0]
    : Array.isArray(raw.publishers) && raw.publishers.length > 0
      ? raw.publishers[0]
      : '';
  const mcScore = Number(raw.metacritic?.score);
  const metacritic = Number.isFinite(mcScore) && mcScore > 0 && mcScore <= 100
    ? Math.round(mcScore)
    : 0;

  const details = {
    appId,
    title: String(raw.name || `Steam App ${appId}`).trim().slice(0, 100),
    coverUrl:
      sanitizeSteamImageUrl(raw.header_image) ||
      sanitizeSteamImageUrl(raw.capsule_image) ||
      buildSteamHeaderUrl(appId),
    capsuleUrl:
      sanitizeSteamImageUrl(raw.capsule_imagev5 || raw.capsule_image) ||
      sanitizeSteamImageUrl(raw.header_image) ||
      buildSteamHeaderUrl(appId),
    genres,
    primaryGenre,
    developer: String(devRaw || '').trim().slice(0, 60),
    releaseYear: extractReleaseYear(raw.release_date?.date),
    metacritic,
    shortDesc: stripHtmlTags(raw.short_description || '').slice(0, 220),
    tags: tags.slice(0, 5)
  };

  setStoreCache(cacheKey, details);
  return details;
}

app.get('/api/store/search', async (req, res) => {
  const query = typeof req.query?.q === 'string' ? req.query.q.trim() : '';
  if (query.length < 2 || query.length > 100) {
    return res.status(200).json({
      ok: false,
      items: [],
      error: 'Enter 2 to 100 characters to search the Steam Store.'
    });
  }

  const cacheKey = `search:${query.toLowerCase()}`;
  const cached = getStoreCache(cacheKey);
  if (cached) {
    return res.json({ ok: true, cached: true, items: cached });
  }

  try {
    const url = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(query)}&l=english&cc=US`;
    const data = await fetchJsonSafe(url);
    const rawItems = Array.isArray(data?.items) ? data.items : [];
    const items = [];
    for (const item of rawItems) {
      if (!item || typeof item !== 'object') continue;
      const appId = Number(item.id);
      if (!Number.isInteger(appId) || appId <= 0) continue;
      const mcRaw = Number(item.metascore);
      const metacritic = Number.isFinite(mcRaw) && mcRaw > 0 && mcRaw <= 100 ? Math.round(mcRaw) : 0;
      const tinyImage = sanitizeSteamImageUrl(item.tiny_image) || buildSteamGameIconUrl(appId, '');
      const coverUrl = buildSteamHeaderUrl(appId);
      const platforms = [];
      if (item.platforms?.windows) platforms.push('Windows');
      if (item.platforms?.mac) platforms.push('Mac');
      if (item.platforms?.linux) platforms.push('Linux');
      items.push({
        appId,
        title: String(item.name || `Steam App ${appId}`).trim().slice(0, 100),
        tinyImage,
        coverUrl,
        metacritic,
        platforms
      });
      if (items.length >= 8) break;
    }

    setStoreCache(cacheKey, items);
    return res.json({ ok: true, items });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      items: [],
      error: err?.message || 'Unable to search Steam Store right now.'
    });
  }
});

app.get('/api/store/details', async (req, res) => {
  const appId = Number(req.query?.appId);
  if (!Number.isInteger(appId) || appId <= 0 || appId > 999999999) {
    return res.status(200).json({
      ok: false,
      error: 'Provide a valid numeric Steam AppID.'
    });
  }
  try {
    const details = await fetchSteamStoreDetails(appId);
    return res.json({ ok: true, details });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      error: err?.message || 'Unable to fetch Steam Store details right now.'
    });
  }
});

app.post('/api/store/enrich', async (req, res) => {
  const rawIds = Array.isArray(req.body?.appIds) ? req.body.appIds : [];
  const uniqueIds = [];
  const seen = new Set();
  for (const val of rawIds) {
    const num = Number(val);
    if (Number.isInteger(num) && num > 0 && num <= 999999999 && !seen.has(num)) {
      seen.add(num);
      uniqueIds.push(num);
      if (uniqueIds.length >= 15) break;
    }
  }

  if (uniqueIds.length === 0) {
    return res.status(200).json({
      ok: false,
      results: {},
      error: 'Provide 1 to 15 valid Steam AppIDs to enrich.'
    });
  }

  const results = {};
  const chunkSize = 3;
  for (let i = 0; i < uniqueIds.length; i += chunkSize) {
    const chunk = uniqueIds.slice(i, i + chunkSize);
    const settled = await Promise.allSettled(chunk.map((id) => fetchSteamStoreDetails(id)));
    settled.forEach((outcome, idx) => {
      if (outcome.status === 'fulfilled' && outcome.value) {
        results[String(chunk[idx])] = outcome.value;
      }
    });
  }

  return res.json({
    ok: true,
    enrichedCount: Object.keys(results).length,
    results
  });
});

app.get('/api/steam/status', (_req, res) => {
  res.json({
    ok: true,
    apiKeyConfigured: Boolean(getServerSteamApiKey())
  });
});

app.post('/api/steam/library', async (req, res) => {
  let parsedId;
  try {
    parsedId = parseSteamIdentifier(req.body?.identifier);
  } catch (err) {
    return res.status(400).json({ ok: false, error: err.message });
  }

  const userApiKey = typeof req.body?.apiKey === 'string' ? req.body.apiKey.trim() : '';
  if (userApiKey && !/^[a-zA-Z0-9]{24,64}$/.test(userApiKey)) {
    return res.status(200).json({
      ok: false,
      error: 'Invalid Steam Web API key format. Steam keys are 32 hexadecimal characters.'
    });
  }

  const apiKey = userApiKey || getServerSteamApiKey();

  try {
    if (apiKey) {
      let steamId = parsedId.steamId || '';
      if (parsedId.kind === 'vanity') {
        const resolveUrl = `https://api.steampowered.com/ISteamUser/ResolveVanityURL/v0001/?key=${encodeURIComponent(apiKey)}&vanityurl=${encodeURIComponent(parsedId.vanity)}`;
        const resolved = await fetchJsonSafe(resolveUrl);
        if (resolved?.response?.success !== 1 || !resolved?.response?.steamid) {
          return res.status(404).json({
            ok: false,
            error: `Could not find Steam user "${parsedId.vanity}". Try entering your 17-digit SteamID64.`
          });
        }
        steamId = String(resolved.response.steamid);
      }

      const [summaryData, ownedData] = await Promise.all([
        fetchJsonSafe(`https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=${encodeURIComponent(apiKey)}&steamids=${encodeURIComponent(steamId)}`),
        fetchJsonSafe(`https://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=${encodeURIComponent(apiKey)}&steamid=${encodeURIComponent(steamId)}&include_appinfo=true&include_played_free_games=true`)
      ]);

      const player = summaryData?.response?.players?.[0] || null;
      const profile = {
        steamId,
        personaName: String(player?.personaname || steamId),
        privacyState: player?.communityvisibilitystate === 3 ? 'public' : 'private',
        avatarUrl: sanitizeSteamImageUrl(player?.avatarmedium || player?.avatarfull || ''),
        profileUrl: `https://steamcommunity.com/profiles/${steamId}`
      };

      const rawGames = ownedData?.response?.games;
      if (!Array.isArray(rawGames) || rawGames.length === 0) {
        return res.status(422).json({
          ok: false,
          code: 'STEAM_LIBRARY_PRIVATE_OR_EMPTY',
          profile,
          error: 'No public games returned. Make sure "Game details" is set to Public in your Steam Privacy Settings.'
        });
      }

      const games = normalizeSteamGamesList(rawGames);
      const totalCount = games.length;
      const cappedGames = games.slice(0, 500);
      return res.json({
        ok: true,
        source: 'steam-web-api',
        profile,
        totalCount,
        truncated: totalCount > cappedGames.length,
        games: cappedGames
      });
    }

    // No server STEAM_API_KEY configured: resolve public XML profile + attempt public community games list
    const profile = await fetchSteamXmlProfile(parsedId);
    if (profile.privacyState !== 'public') {
      return res.status(422).json({
        ok: false,
        code: 'STEAM_PROFILE_PRIVATE',
        profile,
        error: `Found "${profile.personaName}", but this Steam profile is currently "${profile.privacyState}". Set Profile and Game Details to Public on Steam.`
      });
    }

    const publicGames = await tryFetchPublicCommunityGames(profile.steamId);
    if (Array.isArray(publicGames) && publicGames.length > 0) {
      const games = normalizeSteamGamesList(publicGames);
      const totalCount = games.length;
      const cappedGames = games.slice(0, 500);
      return res.json({
        ok: true,
        source: 'steam-community-public',
        profile,
        totalCount,
        truncated: totalCount > cappedGames.length,
        games: cappedGames
      });
    }

    return res.status(200).json({
      ok: false,
      code: 'STEAM_API_KEY_REQUIRED',
      profile,
      steamWebApiEndpointHint: `https://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=YOUR_KEY&steamid=${profile.steamId}&include_appinfo=true&include_played_free_games=true`,
      error: `Found "${profile.personaName}" (${profile.steamId}). Enter your personal Steam Web API key above to fetch owned games, or test with the Sample Steam Library.`
    });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      error: err?.message || 'Unable to reach Steam Web API right now.'
    });
  }
});

app.use('/api', (_req, res) => {
  res.status(404).json({ ok: false, error: 'API endpoint not found.' });
});

app.use('/images', express.static(path.join(__dirname, 'images')));
app.use('/icons', express.static(path.join(__dirname, 'icons')));

app.get('/manifest.webmanifest', (_req, res) => {
  res.type('application/manifest+json');
  res.sendFile(path.join(__dirname, 'manifest.webmanifest'));
});

app.get('/sw.js', (_req, res) => {
  res.type('application/javascript');
  res.setHeader('Service-Worker-Allowed', '/');
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'sw.js'));
});

app.get('/vendor/d3.min.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', 'd3', 'dist', 'd3.min.js'));
});

app.get('/style.css', (_req, res) => {
  res.sendFile(path.join(__dirname, 'style.css'));
});

app.get('/app.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'app.js'));
});

app.get('/index.html', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`FM Glass server running at http://${HOST}:${PORT}`);
});
