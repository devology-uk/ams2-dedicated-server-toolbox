import { Message } from 'primereact/message';
import { Panel } from 'primereact/panel';
import type { ServerConfig } from '../../../../shared/types/config';
import { useKnownPlayers } from '../hooks/useKnownPlayers';
import { isBlacklistIgnored } from '../utils/config-validation';
import { PlayerListEditor } from './PlayerListEditor';

interface PlayerAccessPanelProps {
  config: ServerConfig;
  onChange: <K extends keyof ServerConfig>(key: K, value: ServerConfig[K]) => void;
}

export function PlayerAccessPanel({ config, onChange }: PlayerAccessPanelProps) {
  const knownPlayers = useKnownPlayers();

  return (
    <Panel header="Player Access" toggleable className="mb-3">
      {isBlacklistIgnored(config) && (
        <Message
          severity="warn"
          className="w-full mb-3"
          text="The server ignores the blacklist while anyone is on the whitelist."
        />
      )}
      <div className="grid">
        <div className="col-12 lg:col-6">
          <PlayerListEditor
            id="whitelist"
            title="Whitelist"
            description="Only these players can join. Remember to add yourself."
            emptyMessage="Empty: anyone can join"
            list={config.whiteList}
            knownPlayers={knownPlayers}
            onChange={(list) => onChange('whiteList', list)}
          />
        </div>
        <div className="col-12 lg:col-6">
          <PlayerListEditor
            id="blacklist"
            title="Blacklist"
            description="These players can't join."
            emptyMessage="Empty: nobody is blocked"
            list={config.blackList}
            knownPlayers={knownPlayers}
            onChange={(list) => onChange('blackList', list)}
          />
        </div>
      </div>
    </Panel>
  );
}
