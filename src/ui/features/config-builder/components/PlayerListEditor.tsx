import { useState } from 'react';
import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dropdown } from 'primereact/dropdown';
import { InputText } from 'primereact/inputtext';
import type { PlayerList } from '../../../../shared/types/config';
import type { KnownPlayer } from '../hooks/useKnownPlayers';
import {
  extractSteamId,
  isPlayerId,
  isSteamId,
  toPlayerList,
  toPlayerListEntries,
  upsertPlayer,
  type PlayerListEntry,
} from '../utils/player-list';

interface PlayerListEditorProps {
  id: string;
  title: string;
  description: string;
  emptyMessage: string;
  list: PlayerList | undefined;
  knownPlayers: KnownPlayer[];
  onChange: (list: PlayerList | undefined) => void;
}

export function PlayerListEditor({
  id,
  title,
  description,
  emptyMessage,
  list,
  knownPlayers,
  onChange,
}: PlayerListEditorProps) {
  const [steamIdInput, setSteamIdInput] = useState('');
  const [nameInput, setNameInput] = useState('');

  const entries = toPlayerListEntries(list);
  const steamId = extractSteamId(steamIdInput);
  const canSave = isSteamId(steamId);
  const isInvalid = steamId !== '' && !canSave;
  const isListed = entries.some((entry) => entry.value === steamId);
  const availablePlayers = knownPlayers.filter(
    (player) => !entries.some((entry) => entry.value === player.steamId),
  );

  const fillFrom = (player: KnownPlayer) => {
    setSteamIdInput(player.steamId);
    setNameInput(player.name);
  };

  const savePlayer = () => {
    if (!canSave) return;
    onChange(toPlayerList(upsertPlayer(entries, { name: nameInput.trim(), value: steamId })));
    setSteamIdInput('');
    setNameInput('');
  };

  const removeEntry = (index: number) => {
    onChange(toPlayerList(entries.filter((_entry, position) => position !== index)));
  };

  const renderValue = (entry: PlayerListEntry) =>
    isPlayerId(entry.value) ? entry.value : <span><i className="pi pi-file mr-2" />{entry.value}</span>;

  return (
    <div>
      <h4 className="mt-0 mb-2">{title}</h4>
      <p className="text-color-secondary text-sm mt-0">{description}</p>

      {knownPlayers.length > 0 && (
        <Dropdown
          value={null}
          options={availablePlayers}
          optionLabel="name"
          itemTemplate={(player: KnownPlayer) => `${player.name} (${player.steamId})`}
          onChange={(e) => fillFrom(e.value)}
          filter
          filterBy="name,steamId"
          placeholder="Choose from your stats..."
          emptyMessage="Everyone in your stats is on this list"
          aria-label={`${title}: choose a player from your stats`}
          className="w-full mb-2"
        />
      )}

      <form
        className="flex gap-2 mb-1"
        onSubmit={(e) => {
          e.preventDefault();
          savePlayer();
        }}
      >
        <InputText
          id={`${id}-steam-id`}
          value={steamIdInput}
          onChange={(e) => setSteamIdInput(e.target.value)}
          placeholder="Steam ID or profile link"
          aria-label={`${title}: Steam ID`}
          invalid={isInvalid}
          className="flex-1 min-w-0"
        />
        <InputText
          id={`${id}-name`}
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          placeholder="Name or note (optional)"
          aria-label={`${title}: name or note`}
          className="flex-1 min-w-0"
        />
        <Button
          type="submit"
          label={isListed ? 'Update' : 'Add'}
          icon={isListed ? 'pi pi-check' : 'pi pi-plus'}
          disabled={!canSave}
        />
      </form>
      {isInvalid && (
        <small className="p-error">Enter a 17-digit Steam ID starting with 7656119.</small>
      )}

      <DataTable value={entries} size="small" emptyMessage={emptyMessage} className="mt-2">
        <Column header="Name or note" field="name" />
        <Column header="Steam ID" body={renderValue} />
        <Column
          style={{ width: '4rem' }}
          body={(entry: PlayerListEntry, { rowIndex }) => (
            <Button
              type="button"
              icon="pi pi-trash"
              text
              severity="danger"
              aria-label={`Remove ${entry.name || entry.value}`}
              onClick={() => removeEntry(rowIndex)}
            />
          )}
        />
      </DataTable>
    </div>
  );
}
