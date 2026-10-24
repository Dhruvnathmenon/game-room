export type RolecallPhase =
  | 'lobby'
  | 'category_reveal'
  | 'matching'
  | 'reveal'
  | 'tie_breaker'
  | 'scores'
  | 'gameover';

export interface RoleItem {
  id: string;
  title: string;
  definition: string;
  emoji?: string;
}

export interface RolecallCategory {
  id: string;
  name: string;
  prompt: string;
  roles: RoleItem[];
  isFrankenstein?: boolean;
  is18Plus?: boolean;
}

export interface RolecallPlayer {
  id: string;
  name: string;
  avatar: string;
  color: string;
  score: number;
  connected?: boolean;
  wonRoles: { categoryName: string; role: RoleItem }[];
}

/** A player's full 1-to-1 match submission: roleId -> targetPlayerId */
export type PlayerMatchSubmission = Record<string, string>;

export interface RoleConsensus {
  role: RoleItem;
  winnerId: string;
  votes: Record<string, string[]>; // targetPlayerId -> voterIds[]
  isTie: boolean;
  tiedPlayerIds?: string[];
  isUnanimous: boolean;
  selfAwareIds: string[];
  pointsAwarded: Record<string, number>; // playerId -> points
}

export interface TieBreakerState {
  role: RoleItem;
  question: string;
  candidates: { id: string; name: string; avatar: string; color: string }[];
  votes: Record<string, string>; // voterId -> candidateId
  phaseEndsAt?: number;
}

export interface PublicRolecallState {
  code: string;
  hostId: string;
  mode: 'online' | 'local';
  phase: RolecallPhase;
  round: number;
  totalRounds: number;
  players: RolecallPlayer[];
  currentCategory?: {
    id: string;
    name: string;
    prompt: string;
    isFrankenstein?: boolean;
  };
  activeRoles?: RoleItem[];
  // Matching phase progress
  submittedPlayerIds: string[];
  phaseEndsAt?: number;
  serverNow: number;
  // Reveal phase
  currentRevealIndex?: number;
  roleConsensuses?: RoleConsensus[];
  // Tie-breaker phase
  tieBreaker?: TieBreakerState;
  // Final summary
  winnerId?: string;
  settings?: {
    is18Plus?: boolean;
  };
}
