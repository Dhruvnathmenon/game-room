import { useState } from 'react';
import type { RoleItem, RolecallPlayer } from '../games/rolecall/types';
import { Avatar } from './Avatar';
import { sound } from '../lib/sound';

export function DragMatchBoard({
  roles,
  players,
  onSubmit,
  disabled = false
}: {
  roles: RoleItem[];
  players: RolecallPlayer[];
  onSubmit: (matches: Record<string, string>) => void;
  disabled?: boolean;
}) {
  // matches: roleId -> targetPlayerId
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);

  // Reverse mapping for display: playerId -> roleId
  const playerToRoleMap: Record<string, string> = {};
  for (const [rId, pId] of Object.entries(matches)) {
    playerToRoleMap[pId] = rId;
  }

  const roleMap = new Map(roles.map((r) => [r.id, r]));

  const assign = (roleId: string, playerId: string) => {
    sound.select();
    setMatches((prev) => {
      const next = { ...prev };
      // Remove any existing assignment for this player
      for (const [rId, pId] of Object.entries(next)) {
        if (pId === playerId) delete next[rId];
      }
      next[roleId] = playerId;
      return next;
    });
    setSelectedRoleId(null);
  };

  const unassignRole = (roleId: string) => {
    sound.tap();
    setMatches((prev) => {
      const next = { ...prev };
      delete next[roleId];
      return next;
    });
  };

  const handleRoleClick = (roleId: string) => {
    if (disabled) return;
    sound.tap();
    if (selectedRoleId === roleId) {
      setSelectedRoleId(null);
    } else {
      setSelectedRoleId(roleId);
    }
  };

  const handlePlayerClick = (playerId: string) => {
    if (disabled) return;
    if (selectedRoleId) {
      assign(selectedRoleId, playerId);
    } else {
      // If player already has a role assigned, unassign it on tap
      const existingRoleId = playerToRoleMap[playerId];
      if (existingRoleId) {
        unassignRole(existingRoleId);
      }
    }
  };

  const matchedCount = Object.keys(matches).length;
  const isComplete = matchedCount === players.length && players.length > 0;

  return (
    <div className="stack" style={{ gap: 16 }}>
      {/* Instructions header */}
      <div
        className="prompt-card compact pop"
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          border: '2px solid rgba(168, 85, 247, 0.4)',
          color: '#fff',
          padding: '12px 16px'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: '#d8b4fe' }}>
            {selectedRoleId ? '👉 Now tap a player below to assign!' : 'Tap a Role, then tap a Player to match!'}
          </span>
          <span className="chip" style={{ fontSize: 12 }}>
            {matchedCount} / {players.length} Matched
          </span>
        </div>
      </div>

      {/* Top Half: Roles */}
      <div className="stack" style={{ gap: 8 }}>
        <h3 className="muted" style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Available Roles ({roles.length}):
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 8 }}>
          {roles.map((r) => {
            const isSelected = selectedRoleId === r.id;
            const assignedPlayerId = matches[r.id];
            const assignedPlayer = assignedPlayerId ? players.find((p) => p.id === assignedPlayerId) : null;

            return (
              <div
                key={r.id}
                className={`role-match-card ${isSelected ? 'selected' : ''} ${assignedPlayer ? 'matched' : ''}`}
                onClick={() => handleRoleClick(r.id)}
                draggable={!disabled}
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', r.id);
                  sound.tap();
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <strong style={{ fontSize: 16, color: '#fff' }}>
                    {r.emoji} {r.title}
                  </strong>
                  {assignedPlayer && (
                    <span
                      style={{
                        fontSize: 11,
                        background: 'rgba(16, 185, 129, 0.3)',
                        color: '#6ee7b7',
                        padding: '2px 8px',
                        borderRadius: 999,
                        fontWeight: 900
                      }}
                    >
                      ✓ {assignedPlayer.name}
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.35, margin: 0 }}>
                  {r.definition}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Half: Players */}
      <div className="stack" style={{ gap: 8 }}>
        <h3 className="muted" style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Assign to Friends ({players.length}):
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 8 }}>
          {players.map((p) => {
            const assignedRoleId = playerToRoleMap[p.id];
            const assignedRole = assignedRoleId ? roleMap.get(assignedRoleId) : null;

            return (
              <div
                key={p.id}
                className={`player-target-card ${selectedRoleId ? 'highlight' : ''} ${assignedRole ? 'assigned' : ''}`}
                onClick={() => handlePlayerClick(p.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const rId = e.dataTransfer.getData('text/plain');
                  if (rId) assign(rId, p.id);
                }}
              >
                <Avatar p={p} size={42} />
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <strong style={{ fontSize: 16, display: 'block' }}>{p.name}</strong>
                  {assignedRole ? (
                    <span style={{ fontSize: 13, color: '#38bdf8', fontWeight: 800 }}>
                      {assignedRole.emoji} {assignedRole.title}
                    </span>
                  ) : (
                    <span className="muted" style={{ fontSize: 13 }}>
                      {selectedRoleId ? 'Tap to assign role' : 'Empty drop zone'}
                    </span>
                  )}
                </div>
                {assignedRole && (
                  <button
                    type="button"
                    className="icon-btn"
                    style={{ width: 28, height: 28, fontSize: 14, background: 'rgba(255,255,255,0.1)' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      unassignRole(assignedRole.id);
                    }}
                    title="Unassign"
                  >
                    ✕
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Submit Button */}
      <div className="stack bottom" style={{ marginTop: 12 }}>
        <button
          type="button"
          className="btn primary"
          disabled={!isComplete || disabled}
          onClick={() => {
            sound.submit();
            onSubmit(matches);
          }}
        >
          {isComplete ? 'Lock In Role Call ✓' : `Match all players (${matchedCount}/${players.length})`}
        </button>
      </div>
    </div>
  );
}
