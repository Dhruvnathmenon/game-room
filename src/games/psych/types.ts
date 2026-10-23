export type Phase = 'lobby' | 'write' | 'vote' | 'reveal' | 'scores' | 'final';

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  color: string;
}

export interface Player extends Profile {
  connected: boolean;
  score: number;
}

export interface Settings {
  rounds: number;
  writeSecs: number;
  voteSecs: number;
  revealSecs: number;
  pointsCorrect: number;
  pointsFool: number;
}

export interface Question {
  id: string;
  prompt: string;
  answer: string;
  category?: string;
}

export interface DeckInfo {
  id: string;
  name: string;
  blurb: string;
  color: string;
  emoji: string;
}

export interface RevealOption {
  id: string;
  text: string;
  isReal: boolean;
  authors: string[];
  voters: string[];
}

export interface PublicState {
  code: string;
  hostId: string;
  deck: DeckInfo;
  phase: Phase;
  locking: boolean;
  round: number;
  totalRounds: number;
  settings: Settings;
  players: Player[];
  prompt?: string;
  category?: string;
  phaseEndsAt?: number;
  serverNow: number;
  submitted: string[];
  voted: string[];
  options?: { id: string; text: string }[];
  reveal?: RevealOption[];
  roundDelta?: Record<string, number>;
  closed?: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  rounds: 8,
  writeSecs: 45,
  voteSecs: 25,
  revealSecs: 10,
  pointsCorrect: 2,
  pointsFool: 1
};
