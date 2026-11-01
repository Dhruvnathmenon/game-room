import type { DeckInfo, Phase, Player, Profile, PublicState, Question, RevealOption, Settings } from './types';

const LOCK_MS = 1200;
const SCORES_SECS = 6;

export const norm = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

interface Opt {
  id: string;
  text: string;
  isReal: boolean;
  authors: string[];
}

export type SubmitResult = { ok: true } | { ok: false; reason: string };

/**
 * Host-authoritative game state machine. Runs only on the host's device; every
 * other player sends actions here and receives public snapshots back. The real
 * answer and who wrote what never leave this class before the reveal phase.
 */
export class PsychEngine {
  private phase: Phase = 'lobby';
  private locking = false;
  private round = 0;
  private players: Player[] = [];
  private answers = new Map<string, string>();
  private votes = new Map<string, string>();
  private options: Opt[] = [];
  private reveal?: RevealOption[];
  private roundDelta?: Record<string, number>;
  private phaseEndsAt?: number;
  private timer?: ReturnType<typeof setTimeout>;
  private questions: Question[] = [];
  private closed = false;

  constructor(
    private code: string,
    private hostId: string,
    private deck: DeckInfo,
    private settings: Settings,
    private loadQuestions: (n: number, deckId: string) => Promise<Question[]>,
    private emit: (s: PublicState) => void
  ) {}

  snapshot(): PublicState {
    const inVote = this.phase === 'vote';
    const inReveal = this.phase === 'reveal' || this.phase === 'scores';
    const q = this.questions[this.round - 1];
    return {
      code: this.code,
      hostId: this.hostId,
      deck: this.deck,
      phase: this.phase,
      locking: this.locking,
      round: this.round,
      totalRounds: this.questions.length || this.settings.rounds,
      settings: this.settings,
      players: this.players,
      prompt: this.phase === 'lobby' || this.phase === 'final' ? undefined : q?.prompt,
      category: q?.category,
      phaseEndsAt: this.phaseEndsAt,
      serverNow: Date.now(),
      submitted: [...this.answers.keys()],
      voted: [...this.votes.keys()],
      options: inVote ? this.options.map(({ id, text }) => ({ id, text })) : undefined,
      reveal: inReveal ? this.reveal : undefined,
      roundDelta: inReveal ? this.roundDelta : undefined,
      closed: this.closed
    };
  }

  private push() {
    this.emit(this.snapshot());
  }

  // ---- roster ----
  join(profile: Profile) {
    const existing = this.players.find((p) => p.id === profile.id);
    if (existing) {
      Object.assign(existing, profile, { connected: true });
    } else if (this.phase === 'lobby') {
      const takenAvatars = new Set(this.players.map((p) => p.avatar));
      let resolvedAvatar = profile.avatar;
      if (takenAvatars.has(resolvedAvatar)) {
        const ALL = ['😎','🦊','🐸','🐙','🦄','🐼','🐯','🦖','👾','🤖','🧙','🥷','🍕','🌵','🔥','🚀','🎸','🦋','🌊','🎭'];
        resolvedAvatar = ALL.find((a) => !takenAvatars.has(a)) ?? profile.avatar;
      }
      this.players = [...this.players, { ...profile, avatar: resolvedAvatar, connected: true, score: 0 }];
    } else {
      // Late joiners can watch but not play mid-game; they join the next game.
      return;
    }
    this.players = [...this.players];
    this.push();
    this.maybeAdvance();
  }

  setConnected(connectedIds: Set<string>) {
    let changed = false;
    this.players = this.players.map((p) => {
      const c = connectedIds.has(p.id);
      if (c !== p.connected) changed = true;
      return c === p.connected ? p : { ...p, connected: c };
    });
    if (changed) {
      this.push();
      this.maybeAdvance();
    }
  }

  leave(id: string) {
    if (this.phase === 'lobby') this.players = this.players.filter((p) => p.id !== id);
    else this.players = this.players.map((p) => (p.id === id ? { ...p, connected: false } : p));
    this.push();
    this.maybeAdvance();
  }

  updateSettings(patch: Partial<Settings>, deck?: DeckInfo) {
    if (this.phase !== 'lobby') return;
    this.settings = { ...this.settings, ...patch };
    if (deck) this.deck = deck;
    this.push();
  }

  // ---- flow ----
  async start() {
    if (this.phase !== 'lobby') return;
    const active = this.players.filter((p) => p.connected);
    if (active.length < 2) return;
    this.questions = await this.loadQuestions(this.settings.rounds, this.deck.id);
    this.players = this.players.map((p) => ({ ...p, score: 0 }));
    this.round = 0;
    this.nextRound();
  }

  playAgain() {
    if (this.phase !== 'final') return;
    this.phase = 'lobby';
    this.round = 0;
    this.questions = [];
    this.reveal = undefined;
    this.roundDelta = undefined;
    this.players = this.players.filter((p) => p.connected).map((p) => ({ ...p, score: 0 }));
    this.push();
  }

  skip() {
    if (this.phase === 'reveal') this.toScores();
    else if (this.phase === 'scores') this.nextRound();
  }

  close() {
    clearTimeout(this.timer);
    this.closed = true;
    this.push();
  }

  private enter(phase: Phase, secs?: number) {
    clearTimeout(this.timer);
    this.phase = phase;
    this.locking = false;
    this.phaseEndsAt = secs ? Date.now() + secs * 1000 : undefined;
    if (secs) this.timer = setTimeout(() => this.onTimeout(), secs * 1000);
    this.push();
  }

  private onTimeout() {
    if (this.phase === 'write') this.lockThen(() => this.toVote());
    else if (this.phase === 'vote') this.lockThen(() => this.toReveal());
    else if (this.phase === 'reveal') this.toScores();
    else if (this.phase === 'scores') this.nextRound();
  }

  /** Short "time's up" freeze so late taps cannot slip in and everyone sees the lock. */
  private lockThen(fn: () => void) {
    if (this.locking) return;
    clearTimeout(this.timer);
    this.locking = true;
    this.push();
    this.timer = setTimeout(() => {
      this.locking = false;
      fn();
    }, LOCK_MS);
  }

  private nextRound() {
    this.round += 1;
    if (this.round > this.questions.length) {
      this.enter('final');
      return;
    }
    this.answers = new Map();
    this.votes = new Map();
    this.options = [];
    this.reveal = undefined;
    this.roundDelta = undefined;
    this.enter('write', this.settings.writeSecs);
  }

  private activeIds() {
    return this.players.filter((p) => p.connected).map((p) => p.id);
  }

  private maybeAdvance() {
    if (this.locking) return;
    const active = this.activeIds();
    if (this.phase === 'write' && active.length && active.every((id) => this.answers.has(id))) {
      this.lockThen(() => this.toVote());
    } else if (
      this.phase === 'vote' &&
      active.length &&
      active.every((id) => this.votes.has(id) || !this.canVote(id))
    ) {
      this.lockThen(() => this.toReveal());
    }
  }

  private canVote(id: string) {
    return this.options.some((o) => !o.authors.includes(id));
  }

  submit(id: string, text: string): SubmitResult {
    if (this.phase !== 'write' || this.locking) return { ok: false, reason: 'Too late, answers are locked.' };
    const clean = text.trim().replace(/\s+/g, ' ').slice(0, 80);
    if (!clean) return { ok: false, reason: 'Write something first.' };
    const q = this.questions[this.round - 1];
    if (norm(clean) === norm(q.answer)) return { ok: false, reason: "That's the real answer! Try a fake one." };
    this.answers.set(id, clean);
    this.push();
    this.maybeAdvance();
    return { ok: true };
  }

  private toVote() {
    const q = this.questions[this.round - 1];
    const byNorm = new Map<string, Opt>();
    byNorm.set(norm(q.answer), { id: 'real', text: q.answer, isReal: true, authors: [] });
    let n = 0;
    for (const [pid, text] of this.answers) {
      const key = norm(text);
      const found = byNorm.get(key);
      if (found) found.authors.push(pid);
      else byNorm.set(key, { id: `f${n++}`, text, isReal: false, authors: [pid] });
    }
    this.options = shuffle([...byNorm.values()]);
    if (this.options.length < 2) {
      this.toReveal();
      return;
    }
    this.enter('vote', this.settings.voteSecs);
    this.maybeAdvance();
  }

  vote(id: string, optionId: string): SubmitResult {
    if (this.phase !== 'vote' || this.locking) return { ok: false, reason: 'Voting is locked.' };
    const opt = this.options.find((o) => o.id === optionId);
    if (!opt) return { ok: false, reason: 'Unknown option.' };
    if (opt.authors.includes(id)) return { ok: false, reason: "You can't pick your own answer." };
    this.votes.set(id, optionId);
    this.push();
    this.maybeAdvance();
    return { ok: true };
  }

  private toReveal() {
    const delta: Record<string, number> = {};
    const add = (id: string, n: number) => (delta[id] = (delta[id] ?? 0) + n);
    const reveal: RevealOption[] = this.options.map((o) => ({
      id: o.id,
      text: o.text,
      isReal: o.isReal,
      authors: o.authors,
      voters: [...this.votes].filter(([, oid]) => oid === o.id).map(([pid]) => pid)
    }));
    if (!reveal.some((r) => r.isReal)) {
      const q = this.questions[this.round - 1];
      reveal.push({ id: 'real', text: q.answer, isReal: true, authors: [], voters: [] });
    }
    for (const r of reveal) {
      if (r.isReal) r.voters.forEach((v) => add(v, this.settings.pointsCorrect));
      else r.authors.forEach((a) => add(a, this.settings.pointsFool * r.voters.length));
    }
    this.players = this.players.map((p) => ({ ...p, score: p.score + (delta[p.id] ?? 0) }));
    this.reveal = reveal;
    this.roundDelta = delta;
    this.enter('reveal', this.settings.revealSecs);
  }

  private toScores() {
    this.enter('scores', SCORES_SECS);
  }
}
