import type {
  GamePhase,
  ImpostorPlayer,
  ImpostorSettings,
  PublicImpostorState,
  Role,
  WordPair
} from './types';
import { getRandomWordPair } from './words';

const shuffle = <T>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export class ImpostorEngine {
  private mode: 'local' | 'online';
  private phase: GamePhase = 'lobby';
  private round = 1;
  private players: ImpostorPlayer[] = [];
  private settings: ImpostorSettings = {
    impostorCount: 1,
    enableMrWhite: false,
    discussionSecs: 60
  };
  private currentPair?: WordPair;
  private civilianWord = '';
  private impostorWord = '';
  private usedPairIds: string[] = [];

  // Pass-and-play indices
  private revealIndex = 0;
  private voteIndex = 0;
  private activeSpeakerIndex = 0;

  // Votes
  private votes = new Map<string, string>(); // voterId -> targetId
  private eliminatedPlayer?: ImpostorPlayer;
  private winner?: 'civilians' | 'impostors';
  private winReason?: string;

  private onStateChange: (state: PublicImpostorState) => void;

  constructor(
    mode: 'local' | 'online',
    onStateChange: (state: PublicImpostorState) => void,
    initialSettings?: Partial<ImpostorSettings>
  ) {
    this.mode = mode;
    this.onStateChange = onStateChange;
    if (initialSettings) {
      this.settings = { ...this.settings, ...initialSettings };
    }
  }

  public getPlayers(): ImpostorPlayer[] {
    return this.players;
  }

  public setPlayers(players: ImpostorPlayer[]) {
    this.players = players;
    this.autoAdjustImpostors();
    this.push();
  }

  public updateSettings(partial: Partial<ImpostorSettings>) {
    this.settings = { ...this.settings, ...partial };
    this.autoAdjustImpostors();
    this.push();
  }

  private autoAdjustImpostors() {
    const total = this.players.length;
    if (total <= 0) return;
    // Cap impostors at max 30% of total players (minimum 1)
    const maxAllowed = Math.max(1, Math.floor(total * 0.3));
    if (this.settings.impostorCount > maxAllowed) {
      this.settings.impostorCount = maxAllowed;
    }
    if (this.settings.impostorCount < 1) {
      this.settings.impostorCount = 1;
    }
  }

  // --- Game Lifecycle ---

  public startMatch() {
    if (this.players.length < 3) return;

    this.round = 1;
    this.winner = undefined;
    this.winReason = undefined;
    this.eliminatedPlayer = undefined;
    this.votes.clear();

    // Reset all players as active
    this.players.forEach((p) => {
      p.eliminated = false;
    });

    // Pick Word Pair
    this.currentPair = getRandomWordPair(this.settings.category, this.usedPairIds);
    this.usedPairIds.push(this.currentPair.id);
    if (this.usedPairIds.length > 20) this.usedPairIds.shift();

    // 50% chance wordA is civilian, 50% chance wordB is civilian
    const aIsCivilian = Math.random() < 0.5;
    this.civilianWord = aIsCivilian ? this.currentPair.wordA : this.currentPair.wordB;
    this.impostorWord = aIsCivilian ? this.currentPair.wordB : this.currentPair.wordA;

    // Assign roles
    const total = this.players.length;
    const roles: Role[] = [];
    const impCount = Math.min(this.settings.impostorCount, Math.max(1, Math.floor(total * 0.3)));

    for (let i = 0; i < impCount; i++) {
      roles.push('impostor');
    }
    if (this.settings.enableMrWhite && total >= 5) {
      roles.push('mrWhite');
    }
    while (roles.length < total) {
      roles.push('civilian');
    }

    const shuffledRoles = shuffle(roles);
    this.players = this.players.map((p, idx) => {
      const role = shuffledRoles[idx];
      let word = this.civilianWord;
      if (role === 'impostor') word = this.impostorWord;
      if (role === 'mrWhite') word = '???';
      return {
        ...p,
        role,
        word,
        eliminated: false
      };
    });

    this.revealIndex = 0;
    this.activeSpeakerIndex = 0;
    this.phase = this.mode === 'local' ? 'pass_reveal' : 'clues';
    this.push();
  }

  /** Pass and play: moves to next player's reveal */
  public nextReveal(): boolean {
    if (this.revealIndex + 1 < this.players.length) {
      this.revealIndex += 1;
      this.push();
      return false; // Still more players to reveal
    } else {
      // All players have seen their secret word! Move to Clues & Discussion.
      this.phase = 'clues';
      this.activeSpeakerIndex = 0;
      this.push();
      return true; // Done revealing
    }
  }

  /** Get player by index (for local mode reveal) */
  public getRevealPlayer(index: number = this.revealIndex): ImpostorPlayer | undefined {
    return this.players[index];
  }

  // --- Clues Phase ---

  public nextSpeaker() {
    const active = this.getActivePlayers();
    if (active.length === 0) return;
    this.activeSpeakerIndex = (this.activeSpeakerIndex + 1) % active.length;
    this.push();
  }

  public startVoting() {
    this.phase = 'vote';
    this.votes.clear();
    this.voteIndex = 0;
    this.push();
  }

  // --- Voting Phase ---

  public submitVote(voterId: string, targetId: string) {
    this.votes.set(voterId, targetId);
    const active = this.getActivePlayers();

    if (this.mode === 'local') {
      if (this.voteIndex + 1 < active.length) {
        this.voteIndex += 1;
        this.push();
      } else {
        this.resolveVotes();
      }
    } else {
      // In online mode, resolve when all active players have voted
      if (this.votes.size >= active.length) {
        this.resolveVotes();
      } else {
        this.push();
      }
    }
  }

  /** Direct eliminate by group discussion / consensus in local mode */
  public directEliminate(targetId: string) {
    const target = this.players.find((p) => p.id === targetId);
    if (!target) return;
    this.eliminateTarget(target, 0);
  }

  public resolveVotes() {
    const tally = new Map<string, number>();
    for (const targetId of this.votes.values()) {
      tally.set(targetId, (tally.get(targetId) ?? 0) + 1);
    }

    let highestId: string | null = null;
    let highestCount = -1;
    let isTie = false;

    for (const [id, count] of tally.entries()) {
      if (count > highestCount) {
        highestCount = count;
        highestId = id;
        isTie = false;
      } else if (count === highestCount) {
        isTie = true;
      }
    }

    // In case of a tie, the player who got voted by the majority or random tiebreaker
    if (!highestId) {
      const active = this.getActivePlayers();
      highestId = active[0]?.id;
      highestCount = 1;
    }

    const target = this.players.find((p) => p.id === highestId);
    if (target) {
      this.eliminateTarget(target, highestCount, isTie);
    }
  }

  private eliminateTarget(target: ImpostorPlayer, votesCount: number, wasTie: boolean = false) {
    target.eliminated = true;
    this.eliminatedPlayer = { ...target };

    // Check if Mr. White got eliminated and has a guess
    if (target.role === 'mrWhite') {
      this.phase = 'mr_white_guess';
      this.push();
      return;
    }

    this.checkWinOrContinue(votesCount, wasTie);
  }

  public handleMrWhiteGuess(guess: string) {
    const norm = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]/g, '');
    const correct = norm(guess) === norm(this.civilianWord);

    if (correct) {
      this.winner = 'impostors';
      this.winReason = `Mr. White correctly guessed the civilian word: "${this.civilianWord}"!`;
      this.phase = 'gameover';
    } else {
      this.checkWinOrContinue(0, false, 'Mr. White guessed wrong!');
    }
    this.push();
  }

  private checkWinOrContinue(_votesCount: number, _wasTie: boolean, note?: string) {
    const active = this.getActivePlayers();
    const activeImpostors = active.filter((p) => p.role === 'impostor' || p.role === 'mrWhite');
    const activeCivilians = active.filter((p) => p.role === 'civilian');

    if (activeImpostors.length === 0) {
      this.winner = 'civilians';
      this.winReason = 'All impostors have been uncovered!';
      this.phase = 'gameover';
    } else if (activeImpostors.length >= activeCivilians.length) {
      this.winner = 'impostors';
      this.winReason = 'Impostors outnumber or match the remaining civilians!';
      this.phase = 'gameover';
    } else {
      this.phase = 'elimination';
      if (note) this.winReason = note;
    }
    this.push();
  }

  public nextRound() {
    this.round += 1;
    this.votes.clear();
    this.voteIndex = 0;
    this.activeSpeakerIndex = 0;
    this.eliminatedPlayer = undefined;
    this.phase = 'clues';
    this.push();
  }

  public getActivePlayers(): ImpostorPlayer[] {
    return this.players.filter((p) => !p.eliminated);
  }

  // --- Snapshot Generation ---

  public snapshot(): PublicImpostorState {
    return {
      mode: this.mode,
      phase: this.phase,
      round: this.round,
      players: this.players.map((p) => ({
        id: p.id,
        name: p.name,
        avatar: p.avatar,
        color: p.color,
        eliminated: p.eliminated,
        connected: p.connected
      })),
      category: this.currentPair?.category ?? 'General',
      settings: this.settings,
      currentRevealIndex: this.revealIndex,
      currentVoteIndex: this.voteIndex,
      activeSpeakerIndex: this.activeSpeakerIndex,
      eliminatedPlayer: this.eliminatedPlayer
        ? {
            id: this.eliminatedPlayer.id,
            name: this.eliminatedPlayer.name,
            avatar: this.eliminatedPlayer.avatar,
            color: this.eliminatedPlayer.color,
            role: this.eliminatedPlayer.role,
            word: this.eliminatedPlayer.word,
            votes: this.votes.get(this.eliminatedPlayer.id) ? 1 : 0
          }
        : undefined,
      winner: this.winner,
      winReason: this.winReason,
      allRolesRevealed: this.phase === 'gameover' ? this.players : undefined,
      civilianWord: this.phase === 'gameover' ? this.civilianWord : undefined,
      impostorWord: this.phase === 'gameover' ? this.impostorWord : undefined
    };
  }

  private push() {
    this.onStateChange(this.snapshot());
  }
}
