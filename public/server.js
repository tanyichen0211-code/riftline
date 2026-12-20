// 《裂空戰線 RIFTLINE》多人伺服器（零依賴版）
// 作者：譚亦宸
// 只需要 Node.js 18 以上，不用安裝任何套件： node server.js
// 同時提供遊戲網頁與多人房間同步（POST /actions）。
// 部署包採扁平佈局：index.html、icon.webp、js/css 與 server.js 全在
// 同一層，解壓後全選上傳到 GitHub repo 根目錄即可覆蓋更新。靜態檔案
// 同時支援「public/ 資料夾」與「全部攤平在最外層」兩種佈局，
// /assets/<檔名> 會自動對應到最外層的同名檔案。server.js 等伺服器
// 檔案不會被下載。多人功能含快速配對（公開房）與指定玩家邀請名單：
// 邀請名單只有通過 token 驗證的房主看得到。出生點由伺服器權威分配：
// 大廳輪詢、準備倒數、死亡回放與剛重生的舊座標都不會覆蓋出生點，
// 大亂鬥重生也會直接出現在最安全的出生點，不會先站在死亡地點再瞬移。
// 超狂暴機器人來襲：4–8 人可調，開局由伺服器抽一人當 Boss（聚光燈
// 動畫在前端播），Boss 血量 2000–4000（每多一人 +500），專屬
// 168×168 超大地圖；一人一條命、死亡不重生。獵人擊倒 Boss 獲勝，
// Boss 把獵人全滅或撐滿 5 分鐘獲勝。Boss 跑速更快、攻擊附帶周圍
// 360° 衝擊波、擊殺特寫拍機器人臉部（前端實作）。Boss 另有 500
// 護盾（淺橙色網格，前端實作）：護盾還在時打他不扣血，護盾一破
// 之後打他兩倍傷害，並進入 3 秒「對手護盾崩潰」（速度減半、受 4
// 倍傷害，前端提示「趁現在趕快攻擊吧」）；崩潰結束後再過 5 秒，
// 護盾恢復 500（伺服器權威，同步／讀取狀態時懶結算）；
// 血量低於 500 進狂暴模式（跑速兩倍、攻擊濺射、紅眼發光），還會
// 朝地圖隨機位置發射 6–7 顆飛彈（伺服器蓋章同步全房間）。
// 3.1 八人卡頓優化：syncRoom 支援 compact 壓縮封包（rosterHash
// 驗證後只傳變動欄位 tuple，約小 59%）、玩家位置帶 ageMs 伺服器
// 樣本年齡供前端插值還原真實時間軸、JSON 回應 gzip。
// 房間狀態存在記憶體裡：伺服器重啟或免費主機休眠喚醒後，舊房間會消失，
// 重新開房即可。累積戰績同樣存在記憶體，重啟後歸零。
"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const zlib = require("node:zlib");

const PORT = Number(process.env.PORT || 3000);
const ROOT_DIR = __dirname;
const PUBLIC_DIR = path.join(__dirname, "public");

// ---- 地圖與模式（與遊戲前端共用同一份定義） ----
const MAPS = [
  { id: "core-pit", width: 46, depth: 46 },
  { id: "subway-vault", width: 60, depth: 76 },
  { id: "neon-forge", width: 72, depth: 72 },
  { id: "frost-port", width: 64, depth: 88 },
  { id: "dune-depot", width: 84, depth: 60 },
  { id: "sky-ring", width: 88, depth: 56 },
  { id: "aurora-lab", width: 70, depth: 70 },
  { id: "rift-fortress", width: 96, depth: 96 },
  { id: "boss-colosseum", width: 168, depth: 168 },
];
const MODES = [
  { id: "1v1", label: "1 VS 1 決鬥", totalPlayers: 2, teamSize: 1, targetKills: 1, matchSeconds: 90, seriesWins: 3 },
  { id: "2v2", label: "2 VS 2 雙人小隊", totalPlayers: 4, teamSize: 2, targetKills: 2, matchSeconds: 120, seriesWins: 3 },
  { id: "3v3", label: "3 VS 3 三人小隊", totalPlayers: 6, teamSize: 3, targetKills: 3, matchSeconds: 150, seriesWins: 3 },
  { id: "ffa7", label: "7 人大亂鬥", totalPlayers: 7, teamSize: 0, targetKills: 15, matchSeconds: 360, seriesWins: 0 },
  // totalPlayers is only the hard cap; the host picks 4-8 per room.
  { id: "boss", label: "超狂暴機器人來襲", totalPlayers: 8, teamSize: 0, targetKills: 1, matchSeconds: 300, seriesWins: 0, kind: "boss" },
];
const PREP_SECONDS = 4;
const FFA_START_DELAY_SECONDS = 2.2;
const BOSS_MAP_ID = "boss-colosseum";
const BOSS_MIN_PLAYERS = 4;
const BOSS_MAX_PLAYERS = 8;
const BOSS_DEFAULT_PLAYERS = 6;
// Spotlight draw (3.4s) + armor-drop transform (5.9s: giant mech
// armor falls from the sky onto the chosen player, twitching and
// short-circuiting, bowed head, slow raise, red eyes ignite):
// combat and the match clock only start after the opening ceremony.
const BOSS_INTRO_SECONDS = 3.4 + 5.9;
// 500 shield absorbs every hit before HP moves; once broken, damage
// reaching HP is doubled. Right after the break, 3s of shield
// collapse (對手護盾崩潰): half run speed (client) and defense
// halved again = 4x taken. 5s after the collapse ends, the shield
// restores to the full 500 and must be broken again.
const BOSS_SHIELD = 500;
const BOSS_BROKEN_DAMAGE_MULT = 2;
const BOSS_BROKEN_FORM_SECONDS = 3;
const BOSS_BROKEN_FORM_DAMAGE_MULT = 4;
const BOSS_SHIELD_RESTORE_SECONDS = 5;
// Enrage below 500 HP: double run speed, splash, glowing red eyes
// (client) plus a 6-7 missile barrage at random arena positions.
const BOSS_ENRAGE_HP = 500;
const BOSS_MISSILE_MIN = 6;
const BOSS_MISSILE_MAX = 7;
function applyBossShieldDamage(hp, shield, dmg, brokenForm) {
  const raw = Math.max(0, dmg);
  const shieldBefore = Math.max(0, shield);
  const absorbed = Math.min(shieldBefore, raw);
  const overflow = raw - absorbed;
  // The breaking hit's overflow lands at the plain post-break double;
  // the 4x broken-form window starts right after it.
  const mult = shieldBefore > 0 ? BOSS_BROKEN_DAMAGE_MULT
    : brokenForm ? BOSS_BROKEN_FORM_DAMAGE_MULT : BOSS_BROKEN_DAMAGE_MULT;
  const hpDamage = overflow * mult;
  return {
    hp: Math.max(0, hp - hpDamage),
    shield: shieldBefore - absorbed,
    shieldDamage: absorbed,
    hpDamage,
    brokeShield: shieldBefore > 0 && shieldBefore - absorbed <= 0,
  };
}
// Lazy shield restore: bossBrokenUntil stamps the collapse end, so
// the shield comes back at bossBrokenUntil + 5s. Checked on every
// state read and before hit/barrage settlement, so a plain sync poll
// restores it even if nobody is shooting. Dead boss / finished match
// (transition pending) never restores.
function maybeRestoreBossShield(room, now = Date.now()) {
  if (!room || room.modeId !== "boss" || room.status !== "playing" ||
      room.transitionAt !== null || room.bossBrokenUntil == null) return false;
  if (now < room.bossBrokenUntil + BOSS_SHIELD_RESTORE_SECONDS * 1000) {
    return false;
  }
  const boss = room.players.find((p) => p.playerId === room.bossId);
  if (!boss || boss.alive !== 1 || boss.hp <= 0 || (boss.shield || 0) > 0) {
    return false;
  }
  boss.shield = BOSS_SHIELD;
  room.bossBrokenUntil = null;
  room.updatedAt = now;
  return true;
}
const DEATH_ANIMATION_SECONDS = 2.6;
const DEATH_CINEMATIC_SECONDS = 2.6 + 6.5;
const BOT_NAMES = ["夜梟", "鐵壁", "疾風", "獵隼", "斷罪", "零式", "狂嵐"];
const BOT_WEAPONS = ["plasma", "scatter", "rocket", "boltgun", "minigun", "autoshot", "ar"];

const mapById = (id) => MAPS.find((m) => m.id === id) || MAPS[2];
const modeById = (id) => MODES.find((m) => m.id === id) || MODES[3];
const seriesRounds = (mode) => (mode.seriesWins > 0 ? mode.seriesWins * 2 - 1 : 0);
const isBossMode = (mode) => mode.kind === "boss";
function clampBossPlayerCount(n) {
  if (!n || !Number.isFinite(n)) return BOSS_DEFAULT_PLAYERS;
  return Math.max(BOSS_MIN_PLAYERS, Math.min(BOSS_MAX_PLAYERS, Math.round(n)));
}
// 4 players = 2000 HP, 8 = 4000, evenly split: +500 per extra player.
const bossHpForPlayers = (count) => clampBossPlayerCount(count) * 500;
const modeCapacity = (mode, playerCount) =>
  isBossMode(mode) ? clampBossPlayerCount(playerCount) : mode.totalPlayers;
const roomCapacity = (room, mode) => modeCapacity(mode, room.playerCount);
/**
 * Boss mode always plays on its giant dedicated map with a host-chosen
 * 4-8 roster; the dedicated map never leaks into regular modes.
 */
function resolveConfig(mapId, modeId, playerCount) {
  const mode = modeById(modeId);
  if (isBossMode(mode)) {
    return { map: mapById(BOSS_MAP_ID), mode, playerCount: clampBossPlayerCount(playerCount) };
  }
  return {
    map: mapById(mapId === BOSS_MAP_ID ? "neon-forge" : mapId),
    mode, playerCount: 0,
  };
}

function spawnFor(map, mode, team, slot, playerCount) {
  const halfW = map.width / 2, halfD = map.depth / 2;
  if (isBossMode(mode)) {
    // Everyone lines up in a ring on the central plaza facing the
    // middle, so the opening spotlight can sweep across the whole
    // roster and land on the chosen boss. Respawn reuses the ring.
    const ringRadius = Math.min(halfW, halfD) * 0.19;
    const angle = (slot / clampBossPlayerCount(playerCount)) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(angle) * ringRadius;
    const z = Math.sin(angle) * ringRadius;
    return [x, 0, z, Math.atan2(x, z)];
  }
  if (mode.teamSize > 0) {
    const side = team === 1 ? 1 : -1;
    // Cap at 12: at 13 the outer 3v3 spawns landed inside arena
    // geometry (dune-depot pillars, aurora-lab chamber corners), so
    // players spawned stuck inside walls. Every spawn point at this
    // spread is verified clear of colliders for all maps/modes, and
    // it matches the client bundle's spawn table exactly.
    const spread = Math.min(halfD * 0.42, 12);
    const offsets = mode.teamSize === 1 ? [0]
      : mode.teamSize === 2 ? [-spread * 0.55, spread * 0.55]
      : [-spread, 0, spread];
    const z = offsets[Math.max(0, Math.min(offsets.length - 1, slot))] ?? 0;
    return [side * (halfW - 5), 0, z, side < 0 ? -Math.PI / 2 : Math.PI / 2];
  }
  const insetX = halfW - 6, insetZ = halfD - 6;
  const points = [
    [-insetX, -insetZ], [insetX, -insetZ], [-insetX, insetZ], [insetX, insetZ],
    [0, -halfD + 5], [0, halfD - 5], [-halfW + 5, 0], [halfW - 5, 0],
  ];
  const point = points[((slot % points.length) + points.length) % points.length] || [0, 0];
  return [point[0], 0, point[1], Math.atan2(point[0], point[1])];
}
const spawnValues = (map, mode, team, slot, playerCount) => {
  const s = spawnFor(map, mode, team, slot, playerCount);
  return { x: s[0], y: s[1], z: s[2], yaw: s[3], pitch: 0 };
};

/**
 * Server-authoritative respawn placement: the safest spawn point for
 * this player given where everyone alive currently stands. The server
 * chooses and writes the point itself — when each client picked its
 * own, other players first saw the respawned player standing at their
 * death spot, then teleporting (or gliding) to the real spawn.
 */
function safestSpawnValues(map, mode, player, players, playerCount) {
  const team = normalizedTeam(mode, player.team);
  const slots = isBossMode(mode) ? clampBossPlayerCount(playerCount)
    : mode.teamSize > 0 ? mode.teamSize : mode.totalPlayers;
  let best = spawnValues(map, mode, team, 0, playerCount);
  let bestScore = -Infinity;
  for (let slot = 0; slot < slots; slot++) {
    const spawn = spawnFor(map, mode, team, slot, playerCount);
    let nearestEnemy = Infinity;
    let nearestAnyone = Infinity;
    for (const other of players) {
      if (other.playerId === player.playerId || other.alive !== 1) continue;
      const d = Math.hypot(spawn[0] - other.x, spawn[2] - other.z);
      nearestAnyone = Math.min(nearestAnyone, d);
      const isEnemy = mode.teamSize > 0 || isBossMode(mode)
        ? normalizedTeam(mode, other.team) !== team
        : true;
      if (isEnemy) nearestEnemy = Math.min(nearestEnemy, d);
    }
    const score = Math.min(nearestEnemy, 80) * 2 + Math.min(nearestAnyone, 24);
    if (score > bestScore) {
      bestScore = score;
      best = { x: spawn[0], y: spawn[1], z: spawn[2], yaw: spawn[3], pitch: 0 };
    }
  }
  return best;
}

/**
 * Keep a synced position inside the arena no matter what a client
 * sends. A missing/non-finite coordinate keeps the current value
 * instead of snapping the player to the map centre (0,0) — that
 * centre-snap was another way to end up at a wrong "spawn".
 */
function clampToArena(map, x, y, z, fallback) {
  const clamp = (v, lo, hi, fb) =>
    Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : fb;
  return {
    x: clamp(x, -map.width / 2 + 0.4, map.width / 2 - 0.4, fallback.x),
    y: clamp(y, 0, 32, fallback.y),
    z: clamp(z, -map.depth / 2 + 0.4, map.depth / 2 - 0.4, fallback.z),
  };
}
const finiteOr = (v, fallback) => (Number.isFinite(v) ? v : fallback);

// ---- 記憶體資料庫 ----
const rooms = new Map(); // code -> room { ..., players: [] }
let stats = { matches: 0, wins: 0, kills: 0, deaths: 0, bestKills: 0 };
let nextPlayerSeq = 1;

function makeCode() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[crypto.randomInt(chars.length)];
  return out;
}
const makeId = () => crypto.randomBytes(9).toString("base64url");

function newPlayer(fields) {
  return Object.assign({
    seq: nextPlayerSeq++, token: "", weapon: "ar", isBot: 0, team: -1, color: 0,
    x: 0, y: 0, z: 0, yaw: 0, pitch: 0, hp: 100, shield: 0, kills: 0, deaths: 0,
    roundKills: 0, roundDeaths: 0, alive: 1, firing: 0, respawnAt: null,
    updatedAt: Date.now(),
  }, fields);
}
function colorFor(mode, team, slot) {
  if (mode.teamSize > 0) {
    const palette = team === 0 ? [0, 5, 6] : [1, 4, 3];
    return palette[Math.max(0, Math.min(palette.length - 1, slot))] ?? 0;
  }
  return ((slot % 7) + 7) % 7;
}
const normalizedTeam = (mode, team) =>
  isBossMode(mode) ? (team === 1 ? 1 : 0)
  : mode.teamSize > 0 ? (team === 1 ? 1 : 0) : -1;
function assignTeam(mode, players) {
  if (isBossMode(mode)) return 0; // boss is drawn at match start
  if (mode.teamSize <= 0) return -1;
  const humans = players.filter((p) => p.isBot === 0);
  const counts = [0, 0];
  for (const p of humans) counts[p.team === 1 ? 1 : 0] += 1;
  if (counts[0] !== counts[1]) return counts[0] < counts[1] ? 0 : 1;
  return humans.length % 2;
}
function slotFor(mode, players, team) {
  if (mode.teamSize <= 0) return players.filter((p) => p.isBot === 0).length;
  return players.filter((p) => p.isBot === 0 && normalizedTeam(mode, p.team) === team).length;
}
const round3 = (v) => Math.round(v * 1000) / 1000;
// Centimetre precision is plenty for positions and trims every sync
// payload; aim angles keep milliradian precision.
const round2 = (v) => Math.round(v * 100) / 100;
const ageMsOf = (p, now = Date.now()) =>
  Math.max(0, Math.min(2000, Math.round(now - (p.updatedAt || now))));
const toPlayer = (p) => ({
  playerId: p.playerId, name: p.name, weapon: p.weapon, isBot: p.isBot === 1,
  team: p.team, color: p.color,
  x: round2(p.x), y: round2(p.y), z: round2(p.z),
  yaw: round3(p.yaw), pitch: round3(p.pitch),
  hp: p.hp, shield: p.shield || 0, kills: p.kills, deaths: p.deaths,
  roundKills: p.roundKills,
  roundDeaths: p.roundDeaths, alive: p.alive === 1, firing: p.firing === 1,
  // Age of this position sample on the server clock (ms). Clients place
  // snapshots on the true sample timeline with it; arrival-time stamps
  // compress after a network stall and the puppet lunges.
  ageMs: ageMsOf(p),
});
/** Roster fingerprint: must match rosterHashOf in the client bundle.
 *  When it matches, syncRoom answers with compact player tuples
 *  instead of full objects (names/teams/colors are static for a match
 *  and were most of the payload at 8 players). */
function rosterHashOf(players) {
  let h = 5381;
  for (const p of players) {
    const key = `${p.playerId}|${p.name}|${p.team}|${p.color}|${p.isBot};`;
    for (let i = 0; i < key.length; i++) h = ((h << 5) + h + key.charCodeAt(i)) >>> 0;
  }
  return h.toString(36);
}
const sortedPlayers = (room) => [...room.players].sort((a, b) => a.seq - b.seq);
/** Compact sync tuples [playerId,x,y,z,yaw,pitch,hp,shield,kills,
 *  deaths,roundKills,roundDeaths,alive,firing,weapon,ageMs]. */
function compactTuples(players) {
  const now = Date.now();
  return players.map((pl) => [
    pl.playerId, round2(pl.x), round2(pl.y), round2(pl.z),
    round3(pl.yaw), round3(pl.pitch), pl.hp, pl.shield || 0,
    pl.kills, pl.deaths, pl.roundKills, pl.roundDeaths,
    pl.alive, pl.firing, pl.weapon, ageMsOf(pl, now),
  ]);
}

/** Invite matching ignores case and surrounding spaces in display names. */
const nameKey = (name) => String(name || "").trim().toLowerCase();

function roomState(code, playerId, myToken = "", matchedExisting = false, includeInvites = false) {
  const room = rooms.get(code);
  if (!room) {
    return {
      ok: false, error: "找不到這個房間代碼", code, playerId, myToken, hostId: "",
      status: "missing", mapId: "neon-forge", modeId: "ffa7",
      visibility: "private", invites: [], matchedExisting: false, totalPlayers: 7,
      playerCount: 0, bossId: "", bossMaxHp: 0, bossBrokenUntil: null,
      bossBarrageAt: null, bossBarrageSeed: 0, bossBarrageCount: 0,
      teamSize: 0, targetKills: 15, matchSeconds: 360, startedAt: null, seriesWins: 0,
      roundWins: [0, 0], roundNumber: 1, lastRoundWinner: -1, transitionAt: null,
      transitionKind: "", lastKillerId: "", lastVictimId: "", lastKillWeapon: "",
      lastKillHead: false, lastKillDamage: 0, lastDeathAt: null, players: [],
      compactPlayers: [],
    };
  }
  maybeRestoreBossShield(room);
  const map = mapById(room.mapId), mode = modeById(room.modeId);
  return {
    ok: true, error: null, code, playerId, myToken, hostId: room.hostId,
    status: room.status, mapId: map.id, modeId: mode.id,
    visibility: room.visibility === "public" ? "public" : "private",
    // Only a token-verified host sees the invite list; otherwise anyone
    // holding the code could read an invited name and join under it.
    invites: includeInvites ? [...(room.invites || [])] : [],
    matchedExisting: matchedExisting === true,
    totalPlayers: roomCapacity(room, mode),
    playerCount: isBossMode(mode) ? clampBossPlayerCount(room.playerCount) : 0,
    bossId: room.bossId || "", bossMaxHp: room.bossMaxHp || 0,
    bossBrokenUntil: room.bossBrokenUntil ?? null,
    bossBarrageAt: room.bossBarrageAt ?? null,
    bossBarrageSeed: room.bossBarrageSeed || 0,
    bossBarrageCount: room.bossBarrageCount || 0,
    teamSize: mode.teamSize,
    targetKills: room.targetKills, matchSeconds: mode.matchSeconds,
    startedAt: room.startedAt, seriesWins: mode.seriesWins,
    roundWins: [room.roundWins0, room.roundWins1], roundNumber: room.roundNumber,
    lastRoundWinner: room.lastRoundWinner, transitionAt: room.transitionAt,
    transitionKind: room.transitionKind, lastKillerId: room.lastKillerId,
    lastVictimId: room.lastVictimId, lastKillWeapon: room.lastKillWeapon,
    lastKillHead: room.lastKillHead === 1, lastKillDamage: room.lastKillDamage,
    lastDeathAt: room.lastDeathAt,
    players: sortedPlayers(room).map(toPlayer),
    compactPlayers: [],
  };
}
const fail = (code, playerId, error, includeInvites = false) => ({
  ...roomState(code, playerId, "", false, includeInvites), ok: false, error,
});
function resetSeriesFields(room) {
  Object.assign(room, {
    roundWins0: 0, roundWins1: 0, roundNumber: 1, lastRoundWinner: -1,
    transitionAt: null, transitionKind: "", lastKillerId: "", lastVictimId: "",
    lastKillWeapon: "", lastKillHead: 0, lastKillDamage: 0, lastDeathAt: null,
    bossBrokenUntil: null, bossBarrageAt: null,
    bossBarrageSeed: 0, bossBarrageCount: 0,
  });
}
function resetPlayerForRound(p, map, mode, team, slot, playerCount, hp = 100, shield = 0) {
  Object.assign(p, {
    team, color: colorFor(mode, team, slot), hp, shield, alive: 1, firing: 0,
    respawnAt: null, ...spawnValues(map, mode, team, slot, playerCount),
    updatedAt: Date.now(),
  });
}

// ---- 輸入清理（等同原版的欄位限制） ----
const str = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");
const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : 0);
const clampInt = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(num(v))));

function authCaller(room, playerId, token) {
  const caller = room.players.find((p) => p.playerId === playerId);
  if (!caller || caller.isBot === 1 || caller.token === "" || caller.token !== token) return null;
  return caller;
}

function createRoomInternal({ name, weapon, map, mode, visibility, playerCount }) {
  let code = makeCode();
  for (let i = 0; i < 10 && rooms.has(code); i++) code = makeCode();
  const playerId = makeId(), token = makeId() + makeId();
  const team = mode.teamSize > 0 || isBossMode(mode) ? 0 : -1;
  const room = {
    code, hostId: playerId, status: "lobby", targetKills: mode.targetKills,
    mapId: map.id, modeId: mode.id,
    visibility: visibility === "public" ? "public" : "private",
    playerCount: isBossMode(mode) ? clampBossPlayerCount(playerCount) : 0,
    bossId: "",
    bossMaxHp: isBossMode(mode) ? bossHpForPlayers(playerCount) : 0,
    invites: [], startedAt: null,
    createdAt: Date.now(), updatedAt: Date.now(), players: [],
  };
  resetSeriesFields(room);
  room.players.push(newPlayer({
    playerId, token, name, weapon, isBot: 0,
    team, color: colorFor(mode, team, 0),
    ...spawnValues(map, mode, team, 0, room.playerCount),
  }));
  rooms.set(code, room);
  return roomState(code, playerId, token, false, true);
}

function joinRoomInternal(room, { name, weapon }, matchedExisting = false) {
  const code = room.code;
  const map = mapById(room.mapId), mode = modeById(room.modeId);
  if (room.status !== "lobby") {
    return fail(code, "", "這場比賽已經開始，請等房主回到大廳再加入");
  }
  // A private room with named invites is a specified-player room: the
  // code alone is not enough, the joining name must be on the list.
  if (room.visibility !== "public" && (room.invites || []).length > 0 &&
      !room.invites.some((n) => nameKey(n) === nameKey(name))) {
    return fail(code, "", "這是指定玩家房間，你的名字不在邀請名單上，請用房主邀請的名字加入");
  }
  const humans = room.players.filter((p) => p.isBot === 0);
  const capacity = roomCapacity(room, mode);
  if (humans.length >= capacity) {
    return fail(code, "", `房間已滿（${mode.label}，共 ${capacity} 人）`);
  }
  const playerId = makeId(), token = makeId() + makeId();
  const team = assignTeam(mode, room.players);
  const slot = slotFor(mode, room.players, team);
  room.players.push(newPlayer({
    playerId, token, name, weapon, isBot: 0, team,
    color: colorFor(mode, team, slot),
    ...spawnValues(map, mode, team, slot, room.playerCount),
  }));
  room.updatedAt = Date.now();
  return roomState(code, playerId, token, matchedExisting);
}

/** Host-only gate shared by the recruitment actions. */
function hostGate(args) {
  const code = str(args.code, 8).trim().toUpperCase();
  const playerId = str(args.playerId, 40);
  const room = rooms.get(code);
  if (!room) return { error: roomState(code, playerId) };
  if (!authCaller(room, playerId, str(args.token, 80))) {
    return { error: fail(code, playerId, "身分驗證失敗") };
  }
  if (room.hostId !== playerId) {
    return { error: fail(code, playerId, "只有房主可以調整招募方式") };
  }
  if (room.status === "playing") {
    return { error: fail(code, playerId, "比賽進行中不能調整招募方式") };
  }
  return { room, code, playerId };
}

const actions = {
  getStats() {
    return { ...stats };
  },

  recordMatch(args) {
    const kills = clampInt(args.kills, 0, 999);
    stats = {
      matches: stats.matches + 1,
      wins: stats.wins + (args.won ? 1 : 0),
      kills: stats.kills + kills,
      deaths: stats.deaths + clampInt(args.deaths, 0, 999),
      bestKills: Math.max(stats.bestKills, kills),
    };
    return { ok: true };
  },

  createRoom(args) {
    const { map, mode, playerCount } = resolveConfig(
      str(args.mapId, 32), str(args.modeId, 32), num(args.playerCount) || undefined);
    return createRoomInternal({
      name: str(args.name, 12).trim() || "裂空者",
      weapon: str(args.weapon, 16) || "ar",
      map, mode, playerCount,
      visibility: args.visibility === "public" ? "public" : "private",
    });
  },

  joinRoom(args) {
    const code = str(args.code, 8).trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) return roomState(code, "");
    return joinRoomInternal(room, {
      name: str(args.name, 12).trim() || "裂空者",
      weapon: str(args.weapon, 16) || "ar",
    });
  },

  quickMatch(args) {
    const name = str(args.name, 12).trim() || "裂空者";
    const weapon = str(args.weapon, 16) || "ar";
    const { map, mode, playerCount } = resolveConfig(
      str(args.mapId, 32), str(args.modeId, 32), num(args.playerCount) || undefined);
    const now = Date.now();
    const candidates = [];
    for (const room of rooms.values()) {
      if (room.status !== "lobby" || room.visibility !== "public" ||
          room.modeId !== mode.id) continue;
      // Boss mode: only match the exact roster size the player chose.
      if (isBossMode(mode) &&
          clampBossPlayerCount(room.playerCount) !== playerCount) continue;
      const humans = room.players.filter((pl) => pl.isBot === 0);
      if (humans.length === 0 || humans.length >= roomCapacity(room, mode)) continue;
      // Only match into rooms whose host is still in the lobby
      // (the lobby polls syncRoom, keeping the host row fresh).
      const host = humans.find((pl) => pl.playerId === room.hostId);
      if (!host || now - host.updatedAt > 90_000) continue;
      candidates.push({ room, humans: humans.length });
    }
    candidates.sort((a, b) => {
      const mapA = a.room.mapId === map.id ? 0 : 1;
      const mapB = b.room.mapId === map.id ? 0 : 1;
      if (mapA !== mapB) return mapA - mapB;
      if (a.humans !== b.humans) return b.humans - a.humans;
      return a.room.createdAt - b.room.createdAt;
    });
    for (const candidate of candidates) {
      const joined = joinRoomInternal(candidate.room, { name, weapon }, true);
      if (joined.ok) return joined;
    }
    // Nobody waiting: open a public room so the next quick-match
    // player lands here.
    return createRoomInternal({ name, weapon, map, mode, playerCount, visibility: "public" });
  },

  setRoomVisibility(args) {
    const gate = hostGate(args);
    if (gate.error) return gate.error;
    gate.room.visibility = args.visibility === "public" ? "public" : "private";
    // Reopen recruitment after a finished match so new players can
    // join the rematch lobby.
    gate.room.status = "lobby";
    gate.room.updatedAt = Date.now();
    return roomState(gate.code, gate.playerId, "", false, true);
  },

  invitePlayer(args) {
    const gate = hostGate(args);
    if (gate.error) return gate.error;
    const room = gate.room;
    const name = str(args.name, 12).trim();
    const failInvite = (error) => fail(gate.code, gate.playerId, error, true);
    if (!name) return failInvite("請輸入要邀請的玩家名字");
    if (room.players.some((pl) => pl.isBot === 0 && nameKey(pl.name) === nameKey(name))) {
      return failInvite(`「${name}」已經在房間裡了`);
    }
    room.invites = room.invites || [];
    if (room.invites.some((n) => nameKey(n) === nameKey(name))) {
      return failInvite(`「${name}」已經在邀請名單上`);
    }
    if (room.invites.length >= 12) return failInvite("邀請名單最多 12 位玩家");
    room.invites.push(name);
    room.visibility = "private";
    room.status = "lobby";
    room.updatedAt = Date.now();
    return roomState(gate.code, gate.playerId, "", false, true);
  },

  removeInvite(args) {
    const gate = hostGate(args);
    if (gate.error) return gate.error;
    const name = str(args.name, 12).trim();
    gate.room.invites = (gate.room.invites || [])
      .filter((n) => nameKey(n) !== nameKey(name));
    gate.room.updatedAt = Date.now();
    return roomState(gate.code, gate.playerId, "", false, true);
  },

  startRoom(args) {
    const code = str(args.code, 8).toUpperCase();
    const playerId = str(args.playerId, 40);
    const room = rooms.get(code);
    if (!room) return roomState(code, playerId);
    if (!authCaller(room, playerId, str(args.token, 80))) return fail(code, playerId, "身分驗證失敗");
    if (room.hostId !== playerId) return fail(code, playerId, "只有房主可以開始比賽");
    const map = mapById(room.mapId), mode = modeById(room.modeId);
    const humans = room.players.filter((p) => p.isBot === 0);
    const capacity = roomCapacity(room, mode);
    if (humans.length > capacity) {
      return fail(code, playerId, `真人數超過 ${mode.label} 上限（${capacity} 人）`);
    }
    // 超狂暴機器人來襲: the spotlight draw happens here, once, on the
    // server — uniformly random over the full roster (humans + the AI
    // about to fill the room), so every client animates the same pick.
    const bossMode = isBossMode(mode);
    const playerCount = bossMode ? capacity : 0;
    const bossMaxHp = bossMode ? bossHpForPlayers(playerCount) : 0;
    const rosterIds = [
      ...humans.map((p) => p.playerId),
      ...Array.from({ length: capacity - humans.length }, (_, i) => `bot-${i}`),
    ];
    const bossId = bossMode
      ? rosterIds[crypto.randomInt(rosterIds.length)] || "" : "";

    room.players = humans; // 移除舊 AI
    const teamCounts = [0, 0];
    let ffaSlot = 0;
    for (const p of humans) {
      const isBoss = bossMode && p.playerId === bossId;
      const team = bossMode ? (isBoss ? 1 : 0) : normalizedTeam(mode, p.team);
      const slot = bossMode ? ffaSlot++
        : team >= 0 ? teamCounts[team]++ : ffaSlot++;
      Object.assign(p, { kills: 0, deaths: 0, roundKills: 0, roundDeaths: 0 });
      resetPlayerForRound(p, map, mode, team, slot, playerCount,
        isBoss ? bossMaxHp : 100, isBoss ? BOSS_SHIELD : 0);
    }
    let botIndex = 0;
    const addBot = (team, slot) => {
      const i = botIndex++;
      const isBoss = bossMode && `bot-${i}` === bossId;
      room.players.push(newPlayer({
        playerId: `bot-${i}`,
        name: BOT_NAMES[(humans.length + i) % BOT_NAMES.length] || `AI-${i}`,
        weapon: BOT_WEAPONS[i % BOT_WEAPONS.length] || "ar",
        isBot: 1, team: bossMode ? (isBoss ? 1 : 0) : team,
        color: colorFor(mode, team, slot),
        hp: isBoss ? bossMaxHp : 100, shield: isBoss ? BOSS_SHIELD : 0,
        ...spawnValues(map, mode, team, slot, playerCount),
      }));
    };
    if (mode.teamSize > 0) {
      for (const team of [0, 1]) {
        for (let slot = teamCounts[team]; slot < mode.teamSize; slot++) addBot(team, slot);
      }
    } else {
      for (let slot = humans.length; slot < capacity; slot++) {
        addBot(bossMode ? 0 : -1, slot);
      }
    }
    room.status = "playing";
    room.targetKills = mode.targetKills;
    room.playerCount = playerCount;
    room.bossId = bossId;
    room.bossMaxHp = bossMaxHp;
    resetSeriesFields(room);
    // Shared countdown clock so everyone leaves spawn together: boss
    // mode gets the spotlight+transform ceremony, series modes the
    // preparation countdown, FFA a short delay covering lobby polls.
    room.startedAt = Date.now() + (bossMode ? BOSS_INTRO_SECONDS
      : mode.seriesWins > 0 ? PREP_SECONDS
      : FFA_START_DELAY_SECONDS) * 1000;
    room.updatedAt = Date.now();
    return roomState(code, playerId, "", false, true);
  },

  updateRoomSettings(args) {
    const code = str(args.code, 8).toUpperCase();
    const playerId = str(args.playerId, 40);
    const room = rooms.get(code);
    if (!room) return roomState(code, playerId);
    if (!authCaller(room, playerId, str(args.token, 80))) return fail(code, playerId, "身分驗證失敗");
    if (room.hostId !== playerId) return fail(code, playerId, "只有房主可以切換地圖與模式");
    if (room.status === "playing") return fail(code, playerId, "比賽進行中不能切換地圖與模式");
    const { map, mode, playerCount } = resolveConfig(
      str(args.mapId, 32), str(args.modeId, 32), num(args.playerCount) || undefined);
    const humans = room.players.filter((p) => p.isBot === 0);
    const capacity = modeCapacity(mode, playerCount);
    if (humans.length > capacity) {
      return fail(code, playerId,
        `目前有 ${humans.length} 名真人，超過 ${mode.label} 上限（${capacity} 人），請先提高人數或換模式`);
    }
    room.players = humans;
    const ordered = [
      ...humans.filter((p) => p.playerId === room.hostId),
      ...humans.filter((p) => p.playerId !== room.hostId),
    ];
    const teamCounts = [0, 0];
    ordered.forEach((p, i) => {
      const team = isBossMode(mode) ? 0 : mode.teamSize > 0 ? i % 2 : -1;
      const slot = mode.teamSize > 0 ? teamCounts[team]++ : i;
      Object.assign(p, { kills: 0, deaths: 0, roundKills: 0, roundDeaths: 0 });
      resetPlayerForRound(p, map, mode, team, slot, playerCount);
    });
    room.status = "lobby";
    room.mapId = map.id;
    room.modeId = mode.id;
    room.targetKills = mode.targetKills;
    room.playerCount = playerCount;
    room.bossId = "";
    room.bossMaxHp = isBossMode(mode) ? bossHpForPlayers(playerCount) : 0;
    room.startedAt = null;
    resetSeriesFields(room);
    room.updatedAt = Date.now();
    return roomState(code, playerId, "", false, true);
  },

  syncRoom(args) {
    const code = str(args.code, 8).toUpperCase();
    const playerId = str(args.playerId, 40);
    const room = rooms.get(code);
    if (!room) return roomState(code, playerId);
    const map = mapById(room.mapId), mode = modeById(room.modeId);
    const now = Date.now();
    const players = room.players;
    const byId = new Map(players.map((p) => [p.playerId, p]));
    const caller = byId.get(playerId);
    if (!caller || caller.isBot === 1 || caller.token === "" || caller.token !== str(args.token, 80)) {
      return fail(code, playerId, "身分驗證失敗");
    }
    // 準備倒數（startedAt 在未來）與死亡回放期間凍結戰鬥：
    // 倒數中打人不掉血，回放播完才換下一場或結算，避免蹲復活點。
    const intermission = room.status === "playing" && room.startedAt !== null && now < room.startedAt;
    const transitionPending = room.status === "playing" && room.transitionAt !== null;
    const live = room.status === "playing" && !intermission && !transitionPending;
    let lastKillChanged = false;
    // Who was alive when this call began. A player who was dead (or
    // just respawned below) has not seen their spawn point yet, so
    // the coordinates in this call are their death spot — accepting
    // them would clobber the spawn the server just assigned. That
    // clobber, plus lobby polls doing the same after match start and
    // round resets, is what put players at the wrong spawn.
    const wasAlive = new Map(players.map((pl) => [pl.playerId, pl.alive === 1]));
    // False from the lobby poll: it only reads state, and its stale
    // coordinates must never overwrite an authoritative spawn.
    // Older clients omit the flag; the status/countdown/wasAlive
    // gates below still protect their spawns.
    const inGame = args.inGame !== false;

    // A due shield restore lands before any hit in this batch, so a
    // shot fired after the restore hits the shield, not bare HP.
    if (live) maybeRestoreBossShield(room, now);
    const hits = live && Array.isArray(args.hits) ? args.hits.slice(0, 40) : [];
    for (const hit of hits) {
      if (!hit || typeof hit !== "object") continue;
      const target = byId.get(str(hit.targetId, 40));
      const shooter = byId.get(str(hit.shooterId, 40));
      if (!target || !shooter || target.alive !== 1 || shooter.alive !== 1 ||
          shooter === target) continue;
      if ((mode.teamSize > 0 || isBossMode(mode)) &&
          normalizedTeam(mode, shooter.team) === normalizedTeam(mode, target.team)) continue;
      const shooterOwned = shooter.playerId === playerId ||
        (room.hostId === playerId && shooter.isBot === 1);
      if (!shooterOwned) continue;
      const dmg = Math.round(Math.max(0, Math.min(600, num(hit.dmg))));
      // Boss shield rule (authoritative here): the 500 shield absorbs
      // every hit before HP moves; once it breaks, damage reaching HP
      // is doubled, and 4x during the 3s shield-collapse window.
      const targetIsBoss = isBossMode(mode) && target.playerId === room.bossId;
      const settled = targetIsBoss
        ? applyBossShieldDamage(target.hp, target.shield || 0, dmg,
            room.bossBrokenUntil !== null && now < room.bossBrokenUntil)
        : null;
      if (settled) {
        target.hp = settled.hp;
        target.shield = settled.shield;
        if (settled.brokeShield) {
          // Shield collapse starts now; stamped on the room so every
          // client (and later hits in this batch) agree on the window.
          // Clients derive the restore moment as this stamp + 5s.
          room.bossBrokenUntil = now + BOSS_BROKEN_FORM_SECONDS * 1000;
        }
      } else {
        target.hp = Math.max(0, target.hp - dmg);
      }
      if (target.hp <= 0) {
        target.alive = 0;
        target.firing = 0;
        target.deaths += 1;
        target.roundDeaths += 1;
        // 系列賽與 Boss 模式都是一人一條命：死者不重生（Boss 模式
        // 死後觀戰存活獵人）。大亂鬥：真人看完死亡動畫＋回放才重生，
        // AI 只等倒下動畫。
        target.respawnAt = mode.seriesWins > 0 || isBossMode(mode) ? null
          : now + (target.isBot === 1 ? DEATH_ANIMATION_SECONDS : DEATH_CINEMATIC_SECONDS) * 1000;
        shooter.kills += 1;
        shooter.roundKills += 1;
        room.lastKillerId = shooter.playerId;
        room.lastVictimId = target.playerId;
        room.lastKillWeapon = str(hit.weapon, 16) || shooter.weapon;
        room.lastKillHead = hit.head ? 1 : 0;
        room.lastKillDamage = settled ? Math.round(settled.hpDamage) : dmg;
        room.lastDeathAt = now;
        lastKillChanged = true;
      }
    }

    // 大亂鬥重生計時。伺服器選最安全的出生點並與復活同時寫入，
    // 所有人看到的都是直接出現在出生點，不會先站在死亡地點。
    if (live && mode.seriesWins === 0 && !isBossMode(mode)) {
      for (const p of players) {
        if (p.alive === 0 && p.playerId !== room.bossId &&
            p.respawnAt !== null && p.respawnAt <= now) {
          const spawn = safestSpawnValues(map, mode, p, players, room.playerCount);
          Object.assign(p, {
            alive: 1, hp: 100, firing: 0, respawnAt: null, ...spawn,
          });
        }
      }
    }

    // 位置寫入有門檻：只有進行中、已在遊戲內、且本輪同步開始時
    // 就活著的玩家才能移動自己的座標。大廳輪詢、準備倒數、死亡
    // 回放與剛重生者帶的都是舊座標，接受了就會覆蓋伺服器剛分配
    // 的出生點。武器、開火與 updatedAt 照常更新，大廳換武器與
    // 房主存活檢查不受影響。倒數中可以轉頭看（只凍結 xyz）。
    const acceptPosition = (id) =>
      inGame && room.status === "playing" && !intermission &&
      !transitionPending && wasAlive.get(id) === true;
    const acceptAim = (id) =>
      inGame && room.status === "playing" && wasAlive.get(id) === true;

    const callerPos = acceptPosition(caller.playerId)
      ? clampToArena(map, args.x, args.y, args.z, caller)
      : { x: caller.x, y: caller.y, z: caller.z };
    Object.assign(caller, {
      ...callerPos,
      yaw: acceptAim(caller.playerId) ? finiteOr(args.yaw, caller.yaw) : caller.yaw,
      pitch: acceptAim(caller.playerId) ? finiteOr(args.pitch, caller.pitch) : caller.pitch,
      weapon: str(args.weapon, 16) || caller.weapon,
      firing: live && caller.alive === 1 && args.firing ? 1 : 0,
      updatedAt: now,
    });

    // AI 位置由房主權威同步（同樣受出生點門檻保護）。
    if (room.hostId === playerId && inGame && Array.isArray(args.bots)) {
      for (const b of args.bots.slice(0, 7)) {
        if (!b || typeof b !== "object") continue;
        const bot = byId.get(str(b.playerId, 40));
        if (!bot || bot.isBot !== 1) continue;
        const botPos = acceptPosition(bot.playerId)
          ? clampToArena(map, b.x, b.y, b.z, bot)
          : { x: bot.x, y: bot.y, z: bot.z };
        Object.assign(bot, {
          ...botPos,
          yaw: acceptAim(bot.playerId) ? finiteOr(b.yaw, bot.yaw) : bot.yaw,
          pitch: acceptAim(bot.playerId) ? finiteOr(b.pitch, bot.pitch) : bot.pitch,
          firing: live && bot.alive === 1 && b.firing ? 1 : 0,
          updatedAt: now,
        });
      }
    }

    // 死亡回放播完後執行換場／結算。
    if (room.status === "playing" && room.transitionAt !== null && now >= room.transitionAt) {
      if (room.transitionKind === "nextRound") {
        const teamCounts = [0, 0];
        for (const p of players) {
          const team = normalizedTeam(mode, p.team) === 1 ? 1 : 0;
          const slot = teamCounts[team]++;
          Object.assign(p, { roundKills: 0, roundDeaths: 0 });
          resetPlayerForRound(p, map, mode, team, slot);
        }
        room.roundNumber += 1;
        room.transitionAt = null;
        room.transitionKind = "";
        room.startedAt = now + PREP_SECONDS * 1000;
      } else {
        room.status = "finished";
        room.transitionAt = null;
        room.transitionKind = "";
      }
      room.updatedAt = now;
      return roomState(code, playerId, "", false, room.hostId === playerId);
    }

    // 勝負判定：系列賽全隊倒下或時間到換下一場，先贏 3 場或打滿 5 場結束；
    // 大亂鬥先拿 15 殺或時間到結束。
    if (live) {
      const timeUp = room.startedAt !== null &&
        now - room.startedAt >= mode.matchSeconds * 1000;
      const cinematicEndsAt = room.lastDeathAt
        ? room.lastDeathAt + DEATH_CINEMATIC_SECONDS * 1000 + 350 : 0;
      if (isBossMode(mode)) {
        // One life each. Hunters win when the boss falls (or leaves);
        // the boss wins by wiping out every hunter or surviving the
        // full five minutes.
        const boss = players.find((p) => p.playerId === room.bossId);
        const bossDown = !boss || boss.alive !== 1;
        const huntersAlive = players.filter(
          (p) => p.playerId !== room.bossId && p.alive === 1).length;
        const huntersWiped = huntersAlive === 0;
        if (bossDown || huntersWiped || timeUp) {
          const winner = bossDown ? 0 : 1;
          // A wiped squad waits for the final hunter's death replay
          // and boss face close-up. A fallen boss goes straight to
          // its explosion ending instead of waiting out a replay.
          const transitionAtMs = bossDown
            ? now
            : huntersWiped && lastKillChanged
              ? now + DEATH_CINEMATIC_SECONDS * 1000 + 350
              : Math.max(now, cinematicEndsAt);
          room.lastRoundWinner = winner;
          if (transitionAtMs > now + 75) {
            room.transitionAt = transitionAtMs;
            room.transitionKind = "finished";
          } else {
            room.status = "finished";
          }
        }
      } else if (mode.seriesWins > 0) {
        const aliveCounts = [0, 0], aliveHp = [0, 0], roundScores = [0, 0];
        const totalKills = [0, 0], totalDeaths = [0, 0];
        for (const p of players) {
          const team = normalizedTeam(mode, p.team) === 1 ? 1 : 0;
          if (p.alive === 1) { aliveCounts[team] += 1; aliveHp[team] += p.hp; }
          roundScores[team] += p.roundKills;
          totalKills[team] += p.kills;
          totalDeaths[team] += p.deaths;
        }
        const wiped = aliveCounts[0] === 0 || aliveCounts[1] === 0;
        if (wiped || timeUp) {
          let winner = -1;
          if (aliveCounts[0] !== aliveCounts[1]) winner = aliveCounts[0] > aliveCounts[1] ? 0 : 1;
          else if (aliveHp[0] !== aliveHp[1]) winner = aliveHp[0] > aliveHp[1] ? 0 : 1;
          else if (roundScores[0] !== roundScores[1]) winner = roundScores[0] > roundScores[1] ? 0 : 1;
          const roundWins = [room.roundWins0, room.roundWins1];
          if (winner === 0 || winner === 1) roundWins[winner] += 1;
          const reachedWins = winner >= 0 && roundWins[winner] >= mode.seriesWins;
          const matchEnds = reachedWins || room.roundNumber >= seriesRounds(mode);
          let matchWinner = winner;
          if (matchEnds && !reachedWins) {
            if (roundWins[0] !== roundWins[1]) matchWinner = roundWins[0] > roundWins[1] ? 0 : 1;
            else if (totalKills[0] !== totalKills[1]) matchWinner = totalKills[0] > totalKills[1] ? 0 : 1;
            else if (totalDeaths[0] !== totalDeaths[1]) matchWinner = totalDeaths[0] < totalDeaths[1] ? 0 : 1;
            else matchWinner = -1;
          }
          const transitionAtMs = wiped && lastKillChanged
            ? now + DEATH_CINEMATIC_SECONDS * 1000 + 350
            : Math.max(now, cinematicEndsAt);
          room.roundWins0 = roundWins[0];
          room.roundWins1 = roundWins[1];
          room.lastRoundWinner = matchEnds ? matchWinner : winner;
          if (transitionAtMs > now + 75) {
            room.transitionAt = transitionAtMs;
            room.transitionKind = matchEnds ? "finished" : "nextRound";
          } else if (matchEnds) {
            room.status = "finished";
          } else {
            const teamCounts = [0, 0];
            for (const p of players) {
              const team = normalizedTeam(mode, p.team) === 1 ? 1 : 0;
              const slot = teamCounts[team]++;
              Object.assign(p, { roundKills: 0, roundDeaths: 0 });
              resetPlayerForRound(p, map, mode, team, slot);
            }
            room.roundNumber += 1;
            room.startedAt = now + PREP_SECONDS * 1000;
          }
        }
      } else if (players.some((p) => p.kills >= room.targetKills) || timeUp) {
        const reachedTarget = players.some((p) => p.kills >= room.targetKills);
        const transitionAtMs = reachedTarget && lastKillChanged
          ? now + DEATH_CINEMATIC_SECONDS * 1000 + 350
          : Math.max(now, cinematicEndsAt);
        if (transitionAtMs > now + 75) {
          room.transitionAt = transitionAtMs;
          room.transitionKind = "finished";
        } else {
          room.status = "finished";
        }
      }
    }

    room.updatedAt = now;
    const state = roomState(code, playerId, "", false, room.hostId === playerId);
    // Compact sync payload: the caller already holds names/teams/colors
    // (proven by rosterHash), so send only volatile fields as tuples —
    // ~59% fewer bytes and far less JSON work on every phone at 8P.
    if (args.compact && inGame && state.ok &&
        typeof args.rosterHash === "string" && args.rosterHash !== "" &&
        args.rosterHash === rosterHashOf(sortedPlayers(room))) {
      return { ...state, players: [], compactPlayers: compactTuples(sortedPlayers(room)) };
    }
    return state;
  },

  bossBarrage(args) {
    // 狂暴模式特殊招：血量低於 500 的 Boss（或房主代 AI Boss）發射
    // 6–7 顆飛彈到地圖隨機位置，伺服器蓋章時間與種子同步全房間。
    const code = str(args.code, 8).toUpperCase();
    const playerId = str(args.playerId, 40);
    const room = rooms.get(code);
    if (!room) return roomState(code, playerId);
    if (!authCaller(room, playerId, str(args.token, 80))) return fail(code, playerId, "身分驗證失敗");
    const mode = modeById(room.modeId);
    const boss = room.players.find((p) => p.playerId === room.bossId);
    const now = Date.now();
    const live = room.status === "playing" && room.startedAt !== null &&
      now >= room.startedAt && room.transitionAt === null;
    const authorized = playerId === room.bossId ||
      (room.hostId === playerId && boss && boss.isBot === 1);
    // Enrage is HP-based (matches the client): a restored shield does
    // not switch it off, so barrage stays legal below 500 HP.
    if (live) maybeRestoreBossShield(room, now);
    const enraged = !!boss && boss.alive === 1 && boss.hp < BOSS_ENRAGE_HP;
    const cooledDown = room.bossBarrageAt == null ||
      now - room.bossBarrageAt >= 9000;
    if (!isBossMode(mode) || !live || !authorized || !enraged || !cooledDown) {
      // Not a legal barrage right now; hand back current state so the
      // caller resyncs its cooldown instead of erroring.
      return roomState(code, playerId);
    }
    room.bossBarrageAt = now;
    room.bossBarrageSeed = crypto.randomInt(2147483647);
    room.bossBarrageCount = BOSS_MISSILE_MIN +
      crypto.randomInt(BOSS_MISSILE_MAX - BOSS_MISSILE_MIN + 1);
    room.updatedAt = now;
    return roomState(code, playerId);
  },

  leaveRoom(args) {
    const code = str(args.code, 8).toUpperCase();
    const playerId = str(args.playerId, 40);
    const room = rooms.get(code);
    if (!room) return { ok: true };
    const caller = room.players.find((p) =>
      p.playerId === playerId && p.isBot === 0 && p.token !== "" &&
      p.token === str(args.token, 80));
    if (!caller) return { ok: true };
    room.players = room.players.filter((p) => p !== caller);
    if (room.hostId === playerId) {
      const nextHost = room.players.find((p) => p.isBot === 0);
      if (nextHost) room.hostId = nextHost.playerId;
      else rooms.delete(code);
    }
    return { ok: true };
  },
};

// 清掉閒置太久的房間，避免記憶體一直長大。
setInterval(() => {
  const cutoff = Date.now() - 2 * 60 * 60 * 1000;
  for (const [code, room] of rooms) {
    if (room.updatedAt < cutoff) rooms.delete(code);
  }
}, 10 * 60 * 1000).unref();

// ---- HTTP：靜態檔案 + POST /actions ----
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
};

function sendJson(req, res, status, body) {
  // Back-compat: some call sites pass (res, status, body).
  if (res && typeof res === "number") { body = status; status = res; res = req; req = null; }
  let buf = Buffer.from(JSON.stringify(body), "utf8");
  const headers = {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    vary: "accept-encoding",
  };
  // 8-player sync answers fly ~133x/s per room; gzip shrinks them a
  // lot on mobile links. Fetch/WebView decompress transparently.
  if (req && buf.length > 512 &&
      /\bgzip\b/i.test(String(req.headers["accept-encoding"] || ""))) {
    try {
      buf = zlib.gzipSync(buf, { level: 6 });
      headers["content-encoding"] = "gzip";
    } catch { /* fall through with plain body */ }
  }
  headers["content-length"] = buf.length;
  res.writeHead(status, headers);
  res.end(buf);
}

// The game bundle is ~1 MB of JS. Serving a cached gzip copy makes the
// opening screen appear much sooner on mobile connections; the cache is
// keyed by file path + mtime + size so an updated upload is never stale.
const gzipCache = new Map();
const GZIP_EXTS = new Set([".html", ".js", ".css", ".svg", ".json"]);
function sendStatic(req, res, filePath, ext, content, cacheControl) {
  const headers = {
    "content-type": MIME[ext] || "application/octet-stream",
    "cache-control": cacheControl,
    vary: "accept-encoding",
  };
  let body = content;
  const acceptsGzip = /\bgzip\b/i.test(String(req.headers["accept-encoding"] || ""));
  if (acceptsGzip && GZIP_EXTS.has(ext) && content.length > 1024) {
    try {
      const stat = fs.statSync(filePath);
      const key = `${filePath}:${stat.mtimeMs}:${stat.size}`;
      body = gzipCache.get(key);
      if (!body) {
        body = zlib.gzipSync(content, { level: 6 });
        gzipCache.clear();
        gzipCache.set(key, body);
      }
      headers["content-encoding"] = "gzip";
    } catch {
      body = content;
    }
  }
  headers["content-length"] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === "HEAD" ? undefined : body);
}

// Static files are cached in memory (keyed by path + mtime + size, so
// an updated upload is never served stale). Re-reading the ~1 MB game
// bundle from disk for every player opening the page only adds load
// spikes that show up as multiplayer stutter for everyone else.
const staticCache = new Map();

const server = http.createServer((req, res) => {
  // A phone switching networks mid-request must never take the whole
  // server (and every room in it) down with an unhandled socket error.
  req.on("error", () => {});
  res.on("error", () => {});
  let url;
  try {
    url = new URL(req.url || "/", "http://localhost");
  } catch {
    return sendJson(req, res, 400, { error: "請求格式錯誤" });
  }

  if (url.pathname === "/healthz") {
    return sendJson(req, res, 200, { ok: true, rooms: rooms.size });
  }

  if (url.pathname === "/actions" && req.method === "POST") {
    let size = 0;
    let tooLarge = false;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 256 * 1024) tooLarge = true;
      else chunks.push(chunk);
    });
    req.on("end", () => {
      if (tooLarge) return sendJson(req, res, 413, { error: "請求太大" });
      let payload;
      try {
        payload = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
        if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
          payload = {};
        }
      } catch {
        return sendJson(req, res, 400, { error: "請求格式錯誤" });
      }
      const handler = typeof payload.action === "string"
        ? actions[payload.action] : undefined;
      if (typeof handler !== "function") {
        return sendJson(req, res, 404, { error: `未知動作：${String(payload.action)}` });
      }
      try {
        const args = payload.args && typeof payload.args === "object" &&
          !Array.isArray(payload.args) ? payload.args : {};
        const data = handler(args);
        return sendJson(req, res, 200, { data });
      } catch (err) {
        console.error("action failed", payload.action, err);
        return sendJson(req, res, 500, { error: "伺服器發生錯誤，請稍後再試" });
      }
    });
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    return sendJson(req, res, 405, { error: "不支援的方法" });
  }

  // 靜態檔案；未知路徑一律回遊戲首頁（單頁應用）。
  // 依序嘗試 public/<路徑>、<路徑>、最外層同名檔案、public/ 同名檔案，
  // 同時支援正常資料夾佈局與手機上傳攤平後的佈局。
  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    return sendJson(req, res, 400, { error: "請求格式錯誤" });
  }
  if (pathname === "/") pathname = "/index.html";
  const baseName = path.posix.basename(pathname);
  const BLOCKED = new Set([
    "server.js", "package.json", "package-lock.json", "procfile",
    "render.yaml", "readme.md", ".gitignore", ".env",
  ]);
  if (BLOCKED.has(baseName.toLowerCase()) || baseName.startsWith(".")) {
    return sendJson(req, res, 403, { error: "禁止存取" });
  }
  const ext = path.extname(baseName).toLowerCase();
  const candidates = [];
  if (Object.prototype.hasOwnProperty.call(MIME, ext)) {
    for (const candidate of [
      path.join(PUBLIC_DIR, pathname),
      path.join(ROOT_DIR, pathname),
      path.join(ROOT_DIR, baseName),
      path.join(PUBLIC_DIR, baseName),
    ]) {
      const normalized = path.normalize(candidate);
      if ((normalized === ROOT_DIR || normalized.startsWith(ROOT_DIR + path.sep)) &&
          !candidates.includes(normalized)) {
        candidates.push(normalized);
      }
    }
  }
  const indexCandidates = [
    path.join(PUBLIC_DIR, "index.html"),
    path.join(ROOT_DIR, "index.html"),
  ];
  const tryRead = (files, index, onFound, onMissing) => {
    if (index >= files.length) return onMissing();
    const filePath = files[index];
    fs.stat(filePath, (statErr, stat) => {
      if (statErr || !stat.isFile()) return tryRead(files, index + 1, onFound, onMissing);
      const cached = staticCache.get(filePath);
      if (cached && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
        return onFound(cached.content, filePath);
      }
      fs.readFile(filePath, (err, content) => {
        if (err) return tryRead(files, index + 1, onFound, onMissing);
        if (staticCache.size > 16) staticCache.clear();
        staticCache.set(filePath, { mtimeMs: stat.mtimeMs, size: stat.size, content });
        return onFound(content, filePath);
      });
    });
  };
  tryRead(candidates, 0, (content, filePath) => {
    const immutable = pathname.startsWith("/assets/") ||
      /^index-[a-z0-9]+\.(js|css)$/i.test(baseName);
    sendStatic(req, res, filePath, ext, content,
      immutable ? "public, max-age=31536000, immutable" : "no-cache");
  }, () => {
    tryRead(indexCandidates, 0, (index, filePath) => {
      sendStatic(req, res, filePath, ".html", index, "no-cache");
    }, () => sendJson(req, res, 404, { error: "找不到檔案" }));
  });
});

// Multiplayer sync is many tiny request/response pairs: disable Nagle
// delay and keep connections alive so polls reuse the same socket
// instead of paying a fresh handshake (and its latency) every tick.
server.on("connection", (socket) => {
  socket.setNoDelay(true);
  socket.on("error", () => {});
});
server.on("clientError", (err, socket) => {
  if (socket.writable) {
    socket.end("HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n");
  } else {
    socket.destroy();
  }
});
server.keepAliveTimeout = 65_000;
server.headersTimeout = 66_000;
server.requestTimeout = 30_000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`裂空戰線 RIFTLINE 伺服器已啟動： http://localhost:${PORT}`);
});
