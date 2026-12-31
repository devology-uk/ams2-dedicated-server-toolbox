import type { PlayerList } from '../../../../shared/types/config';

export interface PlayerListEntry {
  name: string;
  value: string;
}

// The server skips keys it treats as comments, which would silently drop the player.
const CommentKeys = ['//', 'rem', '#'];

export function isPlayerId(value: string): boolean {
  return /^\d+$/.test(value);
}

export function isSteamId(value: string): boolean {
  return /^7656119\d{10}$/.test(value);
}

export function extractSteamId(input: string): string {
  const trimmed = input.trim();
  const profileLink = trimmed.match(/steamcommunity\.com\/profiles\/(\d+)/i);
  return profileLink ? profileLink[1] : trimmed;
}

export function toPlayerListEntries(list: PlayerList | undefined | null): PlayerListEntry[] {
  if (list === undefined || list === null) return [];
  if (typeof list !== 'object') return [{ name: '', value: String(list) }];
  if (Array.isArray(list)) return list.map((value) => ({ name: '', value: String(value) }));
  return Object.entries(list).map(([key, value]) => ({
    name: key === String(value) ? '' : key,
    value: String(value),
  }));
}

export function toPlayerList(entries: PlayerListEntry[]): PlayerList | undefined {
  if (entries.length === 0) return undefined;
  if (entries.every((entry) => !entry.name)) return entries.map((entry) => entry.value);

  const named = new Map<string, string>();
  for (const entry of entries) {
    named.set(uniqueKey(entry, named), entry.value);
  }
  return Object.fromEntries(named);
}

export function upsertPlayer(entries: PlayerListEntry[], player: PlayerListEntry): PlayerListEntry[] {
  const alreadyListed = entries.some((entry) => entry.value === player.value);
  return alreadyListed
    ? entries.map((entry) => (entry.value === player.value ? player : entry))
    : [...entries, player];
}

function uniqueKey(entry: PlayerListEntry, taken: Map<string, string>): string {
  const name = toSafeKey(entry.name);
  if (!name) return entry.value;
  return taken.has(name) || CommentKeys.includes(name) ? `${name} (${entry.value})` : name;
}

function toSafeKey(name: string): string {
  return name.replace(/"/g, "'").replace(/\\/g, '/').replace(/\s+/g, ' ').trim();
}
