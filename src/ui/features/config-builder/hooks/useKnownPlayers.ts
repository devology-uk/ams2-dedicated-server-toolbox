import { useEffect, useMemo, useState } from 'react';
import type { PlayerSummary } from '../../../../shared/types/statsDb';
import { useDriverAliases } from '../../../hooks/useDriverAliases';
import { isSteamId } from '../utils/player-list';

export interface KnownPlayer {
  steamId: string;
  name: string;
}

async function loadPlayersFromAllServers(): Promise<PlayerSummary[]> {
  const servers = await window.electron.statsDb.getServers();
  const results = await Promise.all(
    (servers.data ?? []).map((server) => window.electron.statsDb.getPlayers(server.id)),
  );
  return results.flatMap((result) => result.data ?? []);
}

export function useKnownPlayers(): KnownPlayer[] {
  const [players, setPlayers] = useState<PlayerSummary[]>([]);
  const { resolveAlias, aliasVersion } = useDriverAliases();

  useEffect(() => {
    let cancelled = false;
    loadPlayersFromAllServers()
      .then((loaded) => {
        if (!cancelled) setPlayers(loaded);
      })
      .catch((error) => console.error('[KnownPlayers] Failed to load:', error));
    return () => {
      cancelled = true;
    };
  }, []);

  return useMemo(() => {
    const namesBySteamId = new Map(
      players
        .filter((player) => isSteamId(player.steamId))
        .map((player) => [player.steamId, resolveAlias(player.steamId, player.name)]),
    );
    return Array.from(namesBySteamId, ([steamId, name]) => ({ steamId, name }))
      .sort((first, second) => first.name.localeCompare(second.name));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [players, resolveAlias, aliasVersion]);
}
