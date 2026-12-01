import { GameDifficulty, RankEntry } from '../types/game';

const RANK_STORAGE_KEY = 'weevil_game_leaderboard_3star_v1';
const LAST_PLAYER_NAME_KEY = 'weevil_last_player_name_v1';
const MAX_RANK_ENTRIES = 60;

export function sortRankEntries(entries: RankEntry[]): RankEntry[] {
  return [...entries].sort((a, b) => {
    // 1. Highest stars (3 -> 1)
    if (b.stars !== a.stars) return b.stars - a.stars;
    // 2. Fastest clear time (lower is better)
    if (a.elapsedTime !== b.elapsedTime) return a.elapsedTime - b.elapsedTime;
    // 3. Highest accuracy
    if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
    // 4. Highest combo
    if (b.maxCombo !== a.maxCombo) return b.maxCombo - a.maxCombo;
    // 5. Earlier record wins ties
    return a.createdAt - b.createdAt;
  });
}

export function loadRankEntries(): RankEntry[] {
  try {
    const raw = localStorage.getItem(RANK_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = (parsed as Partial<RankEntry>[]).filter(
      (item): item is RankEntry =>
        typeof item?.id === 'string' &&
        typeof item?.name === 'string' &&
        typeof item?.elapsedTime === 'number' &&
        typeof item?.stars === 'number' &&
        typeof item?.difficulty === 'string'
    );
    return sortRankEntries(valid);
  } catch {
    return [];
  }
}

export function saveRankEntry(entry: Omit<RankEntry, 'id' | 'createdAt'>): {
  entries: RankEntry[];
  savedEntry: RankEntry;
  rankInDifficulty: number;
} {
  const trimmedName = entry.name.trim().slice(0, 24) || 'Player';
  const existing = loadRankEntries();
  const now = Date.now();

  const savedEntry: RankEntry = {
    ...entry,
    name: trimmedName,
    stars: Math.max(1, Math.min(3, Math.round(entry.stars))),
    id: `rk_${now}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: now,
  };

  const sorted = sortRankEntries([...existing, savedEntry]).slice(0, MAX_RANK_ENTRIES);

  try {
    localStorage.setItem(RANK_STORAGE_KEY, JSON.stringify(sorted));
    localStorage.setItem(LAST_PLAYER_NAME_KEY, trimmedName);
  } catch {
    // ignore storage quota errors
  }

  const sameDiffEntries = sorted.filter((item) => item.difficulty === savedEntry.difficulty);
  const pos = sameDiffEntries.findIndex((item) => item.id === savedEntry.id);

  return {
    entries: sorted,
    savedEntry,
    rankInDifficulty: pos >= 0 ? pos + 1 : sameDiffEntries.length,
  };
}

export function clearAllRankEntries(): void {
  try {
    localStorage.removeItem(RANK_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export function getLastPlayerName(): string {
  try {
    return localStorage.getItem(LAST_PLAYER_NAME_KEY) || '';
  } catch {
    return '';
  }
}

export function filterRankEntriesByDifficulty(
  entries: RankEntry[],
  filter: 'all' | GameDifficulty
): RankEntry[] {
  if (filter === 'all') return sortRankEntries(entries);
  return sortRankEntries(entries.filter((e) => e.difficulty === filter));
}
