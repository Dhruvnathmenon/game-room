import type {
  PlayerMatchSubmission,
  PublicRolecallState,
  RolecallCategory,
  RolecallPhase,
  RolecallPlayer,
  RoleConsensus,
  RoleItem,
  TieBreakerState
} from './types';
import type { Profile } from '../psych/types';
import { ROLECALL_CATEGORIES, selectRolesForN } from './categories';

export class RolecallEngine {
  private mode: 'online' | 'local';
  private code: string;
  private hostId: string;
  private phase: RolecallPhase = 'lobby';
  private round = 1;
  private totalRounds = 3;
  private players: RolecallPlayer[] = [];
  private currentCategory?: RolecallCategory;
  private activeRoles: RoleItem[] = [];
  private usedCategoryIds: string[] = [];

  // Match submissions: voterId -> { roleId: targetPlayerId }
  private submissions = new Map<string, PlayerMatchSubmission>();

  // Reveal state
  private roleConsensuses: RoleConsensus[] = [];
  private currentRevealIndex = 0;
  private tieBreaker?: TieBreakerState;
  private phaseEndsAt?: number;
  private is18Plus = false;

  private onStateChange: (state: PublicRolecallState) => void;

  constructor(
    mode: 'online' | 'local',
    code: string,
    hostId: string,
    onStateChange: (state: PublicRolecallState) => void
  ) {
    this.mode = mode;
    this.code = code;
    this.hostId = hostId;
    this.onStateChange = onStateChange;
  }

  public getPlayers(): RolecallPlayer[] {
    return this.players;
  }

  public setPlayers(players: RolecallPlayer[]) {
    this.players = players;
    this.push();
  }

  public updateSettings(partial: { is18Plus?: boolean }) {
    if (partial.is18Plus !== undefined) {
      this.is18Plus = partial.is18Plus;
    }
    this.push();
  }

  public join(profile: Profile) {
    const existing = this.players.find((p) => p.id === profile.id);
    if (existing) {
      existing.name = profile.name;
      existing.avatar = profile.avatar;
      existing.color = profile.color;
      existing.connected = true;
    } else if (this.phase === 'lobby') {
      const takenAvatars = new Set(this.players.map((p) => p.avatar));
      let resolvedAvatar = profile.avatar;
      if (takenAvatars.has(resolvedAvatar)) {
        const ALL = ['😎','🦊','🐸','🐙','🦄','🐼','🐯','🦖','👾','🤖','🧙','🥷','🍕','🌵','🔥','🚀','🎸','🦋','🌊','🎭'];
        resolvedAvatar = ALL.find((a) => !takenAvatars.has(a)) ?? profile.avatar;
      }
      this.players.push({
        id: profile.id,
        name: profile.name,
        avatar: resolvedAvatar,
        color: profile.color,
        score: 0,
        connected: true,
        wonRoles: []
      });
    }
    this.push();
  }

  public leave(id: string) {
    if (this.phase === 'lobby') {
      this.players = this.players.filter((p) => p.id !== id);
    } else {
      const p = this.players.find((x) => x.id === id);
      if (p) p.connected = false;
    }
    this.push();
  }

  public setConnected(connectedIds: Set<string>) {
    let changed = false;
    for (const p of this.players) {
      const isConn = connectedIds.has(p.id);
      if (p.connected !== isConn) {
        p.connected = isConn;
        changed = true;
      }
    }
    if (changed) this.push();
  }

  // --- Match Flow ---

  public startMatch() {
    const active = this.getActivePlayers();
    if (active.length < 3) return;

    this.round = 1;
    this.usedCategoryIds = [];
    this.players.forEach((p) => {
      p.score = 0;
      p.wonRoles = [];
    });

    this.startRound();
  }

  public startRound() {
    const active = this.getActivePlayers();
    const n = active.length;

    // Pick category: in Round 3 (or later rounds), prioritize Frankenstein hybrids!
    const isRound3 = this.round >= 3;
    let pool = ROLECALL_CATEGORIES.filter((c) => !this.usedCategoryIds.includes(c.id));
    
    // Filter by 18+ mode
    if (!this.is18Plus) {
      pool = pool.filter((c) => !c.is18Plus);
    } else {
      // If 18+ is on, prioritize spicy categories
      const adultPool = pool.filter((c) => c.is18Plus);
      if (adultPool.length > 0 && Math.random() < 0.7) {
        pool = adultPool;
      }
    }

    if (isRound3) {
      const franks = pool.filter((c) => c.isFrankenstein);
      if (franks.length > 0) pool = franks;
    }
    if (pool.length === 0) pool = this.is18Plus ? ROLECALL_CATEGORIES : ROLECALL_CATEGORIES.filter((c) => !c.is18Plus);

    const cat = pool[Math.floor(Math.random() * pool.length)];
    this.currentCategory = cat;
    this.usedCategoryIds.push(cat.id);

    // Exact 1-to-1 N Roles selection
    this.activeRoles = selectRolesForN(cat, n);

    this.submissions.clear();
    this.roleConsensuses = [];
    this.currentRevealIndex = 0;
    this.tieBreaker = undefined;

    // 60-second matching timer
    this.phaseEndsAt = undefined;
    this.phase = 'matching';
    this.push();
  }

  /** Submits a player's full 1-to-1 assignment: roleId -> targetPlayerId */
  public submitMatches(voterId: string, matches: PlayerMatchSubmission): boolean {
    const active = this.getActivePlayers();
    const assignedTargets = new Set(Object.values(matches));

    // Validate 1-to-1 constraint: exactly one role per player
    if (assignedTargets.size !== active.length || Object.keys(matches).length !== this.activeRoles.length) {
      return false;
    }

    this.submissions.set(voterId, matches);
    this.push();

    // If all active players have submitted, resolve the voting!
    if (this.submissions.size >= active.length) {
      this.resolveMatching();
    }
    return true;
  }

  public resolveMatching() {
    const active = this.getActivePlayers();
    const n = active.length;
    const consensuses: RoleConsensus[] = [];

    for (const role of this.activeRoles) {
      const tally: Record<string, string[]> = {}; // targetPlayerId -> voterIds[]
      active.forEach((p) => {
        tally[p.id] = [];
      });

      for (const [voterId, matches] of this.submissions.entries()) {
        const targetId = matches[role.id];
        if (targetId && tally[targetId]) {
          tally[targetId].push(voterId);
        }
      }

      // Find player(s) with highest vote count
      let maxVotes = -1;
      let tiedIds: string[] = [];
      for (const [targetId, voters] of Object.entries(tally)) {
        if (voters.length > maxVotes) {
          maxVotes = voters.length;
          tiedIds = [targetId];
        } else if (voters.length === maxVotes) {
          tiedIds.push(targetId);
        }
      }

      const isTie = tiedIds.length > 1;
      const winnerId = tiedIds[0];
      const isUnanimous = maxVotes === n;
      const selfAwareIds: string[] = [];
      const points: Record<string, number> = {};

      if (!isTie) {
        // Tally scoring:
        // 1. Identity Award: +150 to winner
        points[winnerId] = (points[winnerId] ?? 0) + 150;

        // 2. Consensus Point: +100 to voters who voted for the winner
        for (const voterId of tally[winnerId] ?? []) {
          points[voterId] = (points[voterId] ?? 0) + 100;
        }

        // 3. Self-Awareness Bonus: +50 if winner voted for themselves
        if (tally[winnerId]?.includes(winnerId)) {
          selfAwareIds.push(winnerId);
          points[winnerId] = (points[winnerId] ?? 0) + 50;
        }

        // 4. Unanimous Sweep Bonus: +300 if 100% agreed
        if (isUnanimous) {
          points[winnerId] = (points[winnerId] ?? 0) + 300;
        }

        // Record won role on player
        const winPlayer = this.players.find((p) => p.id === winnerId);
        if (winPlayer && this.currentCategory) {
          winPlayer.wonRoles.push({
            categoryName: this.currentCategory.name,
            role
          });
        }

        // Apply scores
        for (const [pId, pts] of Object.entries(points)) {
          const pl = this.players.find((p) => p.id === pId);
          if (pl) pl.score += pts;
        }
      }

      consensuses.push({
        role,
        winnerId,
        votes: tally,
        isTie,
        tiedPlayerIds: isTie ? tiedIds : undefined,
        isUnanimous,
        selfAwareIds,
        pointsAwarded: points
      });
    }

    this.roleConsensuses = consensuses;
    this.currentRevealIndex = 0;
    this.checkCurrentRevealOrTie();
  }

  private checkCurrentRevealOrTie() {
    const cur = this.roleConsensuses[this.currentRevealIndex];
    if (!cur) {
      // Done with all roles in this category!
      this.finishRevealRound();
      return;
    }

    if (cur.isTie && cur.tiedPlayerIds && cur.tiedPlayerIds.length > 1) {
      // Launch Tie-Breaker
      const candidates = cur.tiedPlayerIds
        .map((id) => this.players.find((p) => p.id === id))
        .filter((p): p is RolecallPlayer => Boolean(p));

      this.tieBreaker = {
        role: cur.role,
        question: `Tie-breaker! Who fits "${cur.role.title}" best?`,
        candidates,
        votes: {},
        phaseEndsAt: undefined
      };
      this.phase = 'tie_breaker';
      this.push();
    } else {
      this.phase = 'reveal';
      this.push();
    }
  }

  /** Vote on rapid tie breaker */
  public submitTieBreakerVote(voterId: string, candidateId: string) {
    if (!this.tieBreaker) return;
    this.tieBreaker.votes[voterId] = candidateId;
    this.push();

    // If all players (except candidates, or all connected) voted, resolve
    const active = this.getActivePlayers();
    if (Object.keys(this.tieBreaker.votes).length >= active.length) {
      this.resolveTieBreaker();
    }
  }

  public resolveTieBreaker() {
    if (!this.tieBreaker) return;
    const cur = this.roleConsensuses[this.currentRevealIndex];
    if (!cur) return;

    // Tally tie votes
    const counts: Record<string, number> = {};
    for (const cId of Object.values(this.tieBreaker.votes)) {
      counts[cId] = (counts[cId] ?? 0) + 1;
    }

    let topId = this.tieBreaker.candidates[0].id;
    let max = -1;
    for (const [cId, cnt] of Object.entries(counts)) {
      if (cnt > max) {
        max = cnt;
        topId = cId;
      }
    }

    // Award winner
    cur.winnerId = topId;
    cur.isTie = false;
    cur.pointsAwarded[topId] = (cur.pointsAwarded[topId] ?? 0) + 150;

    const winner = this.players.find((p) => p.id === topId);
    if (winner && this.currentCategory) {
      winner.score += 150;
      winner.wonRoles.push({
        categoryName: this.currentCategory.name,
        role: cur.role
      });
    }

    this.tieBreaker = undefined;
    this.phase = 'reveal';
    this.push();
  }

  public nextReveal() {
    if (this.currentRevealIndex + 1 < this.roleConsensuses.length) {
      this.currentRevealIndex += 1;
      this.checkCurrentRevealOrTie();
    } else {
      this.finishRevealRound();
    }
  }

  private finishRevealRound() {
    if (this.round < this.totalRounds) {
      this.phase = 'scores';
      this.push();
    } else {
      // Game Over! Determine overall winner
      this.phase = 'gameover';
      this.push();
    }
  }

  public advanceToNextRound() {
    this.round += 1;
    this.startRound();
  }

  public getActivePlayers(): RolecallPlayer[] {
    return this.players.filter((p) => this.mode === 'local' || p.connected !== false);
  }

  // --- Public Snapshot ---

  public snapshot(): PublicRolecallState {
    const sorted = [...this.players].sort((a, b) => b.score - a.score);
    return {
      code: this.code,
      hostId: this.hostId,
      mode: this.mode,
      phase: this.phase,
      round: this.round,
      totalRounds: this.totalRounds,
      players: this.players,
      currentCategory: this.currentCategory
        ? {
            id: this.currentCategory.id,
            name: this.currentCategory.name,
            prompt: this.currentCategory.prompt,
            isFrankenstein: this.currentCategory.isFrankenstein
          }
        : undefined,
      activeRoles: this.activeRoles,
      submittedPlayerIds: [...this.submissions.keys()],
      phaseEndsAt: this.phaseEndsAt,
      serverNow: Date.now(),
      currentRevealIndex: this.currentRevealIndex,
      roleConsensuses: this.roleConsensuses,
      tieBreaker: this.tieBreaker,
      winnerId: this.phase === 'gameover' ? sorted[0]?.id : undefined,
      settings: {
        is18Plus: this.is18Plus
      }
    };
  }

  private push() {
    this.onStateChange(this.snapshot());
  }
}
