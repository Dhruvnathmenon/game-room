export type Role = 'civilian' | 'impostor' | 'mrWhite';

export type GamePhase =
  | 'lobby'
  | 'pass_reveal'
  | 'clues'
  | 'vote'
  | 'elimination'
  | 'mr_white_guess'
  | 'gameover';

export interface ImpostorPlayer {
  id: string;
  name: string;
  avatar: string;
  color: string;
  role: Role;
  word: string;
  eliminated: boolean;
  connected?: boolean;
}

export interface ImpostorSettings {
  impostorCount: number;
  enableMrWhite: boolean;
  discussionSecs: number;
  category?: string;
  is18Plus?: boolean;
}

export interface WordPair {
  id: string;
  category: string;
  wordA: string;
  wordB: string;
}

export interface EliminationResult {
  player: ImpostorPlayer;
  votesReceived: number;
  wasTie?: boolean;
}

export interface PublicImpostorState {
  code?: string;
  hostId?: string;
  mode: 'local' | 'online';
  phase: GamePhase;
  round: number;
  players: Omit<ImpostorPlayer, 'role' | 'word'>[];
  category: string;
  settings: ImpostorSettings;
  // Voting & Clues progress
  voted?: string[];
  currentRevealIndex?: number;
  currentVoteIndex?: number;
  activeSpeakerIndex?: number;
  // Outcome
  eliminatedPlayer?: {
    id: string;
    name: string;
    avatar: string;
    color: string;
    role: Role;
    word?: string;
    votes: number;
  };
  winner?: 'civilians' | 'impostors';
  winReason?: string;
  allRolesRevealed?: ImpostorPlayer[];
  civilianWord?: string;
  impostorWord?: string;
  serverNow?: number;
}
