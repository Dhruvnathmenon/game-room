import { ImpostorEngine } from '../src/games/impostor/engine';
import { RolecallEngine } from '../src/games/rolecall/engine';
import { ROLECALL_CATEGORIES, selectRolesForN } from '../src/games/rolecall/categories';
import type { PublicImpostorState } from '../src/games/impostor/types';
import type { PublicRolecallState, PlayerMatchSubmission } from '../src/games/rolecall/types';

function assert(condition: boolean, msg: string) {
  if (!condition) {
    console.error(`❌ ASSERTION FAILED: ${msg}`);
    process.exit(1);
  }
}

console.log('🧪 Starting End-to-End Validation for Game #2 (Impostor) and Game #3 (ROLECALL)...');

// =========================================================================
// TEST SUITE 1: IMPOSTOR / UNDERCOVER ENGINE & SECURITY VALIDATION
// =========================================================================
console.log('\n--- 1. Testing Impostor Engine ---');

const players = [
  { id: 'p1', name: 'Alice', avatar: '🐱', color: '#ff0000', role: 'civilian' as const, word: '', eliminated: false, connected: true },
  { id: 'p2', name: 'Bob', avatar: '🐶', color: '#00ff00', role: 'civilian' as const, word: '', eliminated: false, connected: true },
  { id: 'p3', name: 'Charlie', avatar: '🦊', color: '#0000ff', role: 'civilian' as const, word: '', eliminated: false, connected: true },
  { id: 'p4', name: 'Diana', avatar: '🐼', color: '#ffff00', role: 'civilian' as const, word: '', eliminated: false, connected: true }
];

let lastImpState: PublicImpostorState | null = null;
const impEngine = new ImpostorEngine('online', (s) => {
  lastImpState = s;
}, { impostorCount: 1 }, 'IMPO', 'p1');

// Test 1.1: Player joins
for (const p of players) {
  impEngine.join(p);
}
assert(lastImpState !== null, 'State updated on join');
assert(lastImpState!.players.length === 4, '4 players joined');

// Test 1.2: Security during lobby - no roles or words leaked
for (const p of lastImpState!.players) {
  assert(!('role' in p), 'Security: Player role must NOT exist in public snapshot');
  assert(!('word' in p), 'Security: Player word must NOT exist in public snapshot');
}
console.log('✓ Security Check: Public player snapshots omit role and word');

// Test 1.3: Start match
impEngine.startMatch();
assert(lastImpState!.phase === 'clues', 'Phase moved to clues in online mode');
assert(lastImpState!.round === 1, 'Round is 1');

// Verify private words assigned correctly
const pRoles = impEngine.getPlayers();
const civilians = pRoles.filter(p => p.role === 'civilian');
const impostors = pRoles.filter(p => p.role === 'impostor');
assert(civilians.length === 3, 'Exactly 3 civilians for 4 players with impostorCount=1');
assert(impostors.length === 1, 'Exactly 1 impostor');
assert(civilians[0].word !== impostors[0].word, 'Civilian word differs from impostor word');
assert(civilians.every(c => c.word === civilians[0].word), 'All civilians have the same word');

// Test 1.4: Security during play - still no roles or words leaked in snapshot
assert(lastImpState!.civilianWord === undefined, 'Security: civilianWord must NOT leak in public snapshot');
assert(lastImpState!.impostorWord === undefined, 'Security: impostorWord must NOT leak in public snapshot');
assert(lastImpState!.allRolesRevealed === undefined, 'Security: allRolesRevealed must NOT leak during play');
console.log('✓ Security Check: Secret words and roles remain hidden during active round');

// Test 1.5: Speaker turns (randomized start speaker)
const initialSpeaker = lastImpState!.activeSpeakerIndex;
assert(typeof initialSpeaker === 'number' && initialSpeaker >= 0 && initialSpeaker < 4, 'Active speaker is valid randomized index');
impEngine.nextSpeaker();
assert(lastImpState!.activeSpeakerIndex === (initialSpeaker + 1) % 4, 'Active speaker cycles properly to next player');
console.log('✓ Clue Speaker turns cycle properly');

// Test 1.6: Start voting
impEngine.startVoting();
assert(lastImpState!.phase === 'vote', 'Phase changed to vote');
assert(lastImpState!.voted?.length === 0, 'No votes cast yet');

// Vote for the impostor
const targetImpostor = impostors[0];
impEngine.submitVote('p1', targetImpostor.id);
assert(lastImpState!.voted?.includes('p1'), 'Voter p1 recorded in voted list');
impEngine.submitVote('p2', targetImpostor.id);
impEngine.submitVote('p3', targetImpostor.id);
impEngine.submitVote('p4', civilians[0].id);

// Since all 4 active players voted, votes automatically resolve!
// Since all impostors (the 1 impostor) are eliminated, civilians win!
assert(lastImpState!.phase === 'gameover', 'Civilians uncovered the only impostor => phase is gameover');
assert(lastImpState!.winner === 'civilians', 'Winner is civilians');
assert(lastImpState!.civilianWord !== undefined, 'Civilian word revealed on gameover');
assert(lastImpState!.impostorWord !== undefined, 'Impostor word revealed on gameover');
assert(lastImpState!.allRolesRevealed !== undefined, 'All roles revealed on gameover');
console.log('✓ Game Over: Winner correctly evaluated and words revealed at game end');

// Test 1.7: Multi-round game where a civilian is eliminated first
console.log('\n--- Testing Impostor Elimination Hiding (Secret word hidden on elimination) ---');
let lastImpState2: PublicImpostorState | null = null;
const impEngine2 = new ImpostorEngine('online', (s) => {
  lastImpState2 = s;
}, { impostorCount: 1 }, 'IMP2', 'p1');

for (const p of players) {
  impEngine2.join(p);
}
impEngine2.startMatch();
impEngine2.startVoting();

// Vote out a civilian instead of the impostor
const civTarget = impEngine2.getPlayers().find(p => p.role === 'civilian')!;
const impPlayer = impEngine2.getPlayers().find(p => p.role === 'impostor')!;

// 3 players vote for the civilian
for (const p of players) {
  impEngine2.submitVote(p.id, civTarget.id);
}

// Since 3 players remain (2 civilians, 1 impostor), game is NOT over yet (phase === 'elimination')
assert(lastImpState2!.phase === 'elimination', 'Phase is elimination (not gameover)');
assert(lastImpState2!.eliminatedPlayer !== undefined, 'Eliminated player is populated');
assert(lastImpState2!.eliminatedPlayer!.id === civTarget.id, 'Target civilian was eliminated');
assert(lastImpState2!.eliminatedPlayer!.role === 'civilian', 'Target role is civilian');
// CRITICAL USER REQUIREMENT CHECK:
assert(lastImpState2!.eliminatedPlayer!.word === undefined, 'CRITICAL: Secret word must NOT be revealed on mid-game elimination!');
assert(lastImpState2!.civilianWord === undefined, 'CRITICAL: civilianWord must NOT be revealed mid-game!');
assert(lastImpState2!.impostorWord === undefined, 'CRITICAL: impostorWord must NOT be revealed mid-game!');
console.log('✓ CRITICAL: Eliminated player word is strictly HIDDEN mid-game. Only role is shown.');

// Advance to round 2
impEngine2.nextRound();
assert(lastImpState2!.phase === 'clues', 'Next round advances to clues');
assert(lastImpState2!.round === 2, 'Round is now 2');
const remainingActive = impEngine2.getActivePlayers();
assert(remainingActive.length === 3, '3 players remaining (1 eliminated)');
assert(!remainingActive.some(p => p.id === civTarget.id), 'Eliminated player excluded from active players');
console.log('✓ Impostor Engine passed all end-to-end tests!');

// =========================================================================
// TEST SUITE 2: ROLECALL ENGINE & SCORING VALIDATION
// =========================================================================
console.log('\n--- 2. Testing ROLECALL Engine ---');

let lastRcState: PublicRolecallState | null = null;
const rcEngine = new RolecallEngine('online', 'RC01', 'p1', (s) => {
  lastRcState = s;
});

// Test 2.1: 4 Players Join
for (const p of players) {
  rcEngine.join(p);
}
assert(lastRcState!.players.length === 4, '4 players joined Rolecall');

// Test 2.2: Dynamic 1-to-1 N = N scaling
rcEngine.startMatch();
assert(lastRcState!.phase === 'matching', 'Rolecall phase is matching');
assert(lastRcState!.round === 1, 'Round 1');
assert(lastRcState!.activeRoles !== undefined, 'Active roles populated');
assert(lastRcState!.activeRoles!.length === 4, 'CRITICAL: Exactly 4 roles selected for 4 players (N = N)');
console.log(`✓ 1-to-1 Dynamic N=N: Generated exactly ${lastRcState!.activeRoles!.length} roles for 4 players`);

// Test 2.3: Security during matching - submissions do not leak
const roles = lastRcState!.activeRoles!;
const r0 = roles[0].id;
const r1 = roles[1].id;
const r2 = roles[2].id;
const r3 = roles[3].id;

// Attempt an INVALID submission (duplicate player assigned to 2 roles)
const invalidMatch: PlayerMatchSubmission = {
  [r0]: 'p1',
  [r1]: 'p1', // Duplicate!
  [r2]: 'p2',
  [r3]: 'p3'
};
const acceptedInvalid = rcEngine.submitMatches('p1', invalidMatch);
assert(!acceptedInvalid, 'Constraint enforced: Duplicate player assignments rejected');
assert(!lastRcState!.submittedPlayerIds.includes('p1'), 'p1 not marked submitted after invalid attempt');
console.log('✓ 1-to-1 Constraint enforced: Duplicate player assignments properly rejected');

// Valid submission for p1:
// Role 0 -> p1 (Self-vote!)
// Role 1 -> p2
// Role 2 -> p3
// Role 3 -> p4
const validP1: PlayerMatchSubmission = { [r0]: 'p1', [r1]: 'p2', [r2]: 'p3', [r3]: 'p4' };
const acceptedP1 = rcEngine.submitMatches('p1', validP1);
assert(acceptedP1, 'Valid submission accepted');
assert(lastRcState!.submittedPlayerIds.includes('p1'), 'p1 recorded as submitted');
// Verify snapshot does not contain matches mapping
assert(!('submissions' in (lastRcState! as any)), 'Security: Raw submissions map not leaked in public snapshot');
console.log('✓ Security Check: Matching phase hides secret assignments until all players submit');

// Test 2.4: Submissions from p2, p3, p4:
// Let's engineer consensus with valid 1-to-1 permutations:
// Role 0: All 4 players vote for p1! (Unanimous + Identity + Consensus + Self-Awareness)
// Role 1: p1 and p2 vote for p2; p3 and p4 vote for p3 (A tie between p2 and p3!)
// Role 2: p1 and p2 vote for p3; p3 and p4 vote for p2
// Role 3: everyone votes for p4
const matchP2: PlayerMatchSubmission = { [r0]: 'p1', [r1]: 'p2', [r2]: 'p3', [r3]: 'p4' };
const matchP3: PlayerMatchSubmission = { [r0]: 'p1', [r1]: 'p3', [r2]: 'p2', [r3]: 'p4' };
const matchP4: PlayerMatchSubmission = { [r0]: 'p1', [r1]: 'p3', [r2]: 'p2', [r3]: 'p4' };

assert(rcEngine.submitMatches('p2', matchP2), 'p2 submission accepted');
assert(rcEngine.submitMatches('p3', matchP3), 'p3 submission accepted');
assert(rcEngine.submitMatches('p4', matchP4), 'p4 submission accepted');

// All 4 players submitted => resolveMatching() ran!
// Let's inspect Role 0 consensus (currentRevealIndex === 0)
assert(lastRcState!.phase === 'reveal', 'Phase transitioned to reveal');
const consensuses = lastRcState!.roleConsensuses!;
assert(consensuses.length === 4, 'Consensus evaluated for all 4 roles');

const c0 = consensuses[0];
assert(c0.winnerId === 'p1', 'p1 won role 0');
assert(c0.isUnanimous === true, 'Role 0 was unanimous');
assert(c0.selfAwareIds.includes('p1'), 'p1 voted for themselves on role 0 (Self-Awareness)');

// Check Scoring rules:
// Identity Award: +150 to p1
// Unanimous Sweep: +300 to p1
// Self-Awareness: +50 to p1
// Consensus Point: +100 to p1, p2, p3, p4
assert(c0.pointsAwarded['p1'] === 150 + 300 + 50 + 100, `p1 points: expected 600, got ${c0.pointsAwarded['p1']}`);
assert(c0.pointsAwarded['p2'] === 100, `p2 consensus points: 100, got ${c0.pointsAwarded['p2']}`);
console.log('✓ Scoring: Identity Award (+150), Unanimous Sweep (+300), Self-Aware (+50), Consensus (+100) verified');

// Test 2.5: Role 1 was a tie between p2 and p3!
// Advancing reveal from Role 0 to Role 1 should trigger the rapid tie-breaker roast off!
rcEngine.nextReveal();
assert(lastRcState!.phase === 'tie_breaker', 'Tie on role 1 correctly launched tie_breaker phase');
assert(lastRcState!.tieBreaker !== undefined, 'Tie breaker state populated');
assert(lastRcState!.tieBreaker!.candidates.length === 2, '2 candidates tied (p2 and p3)');
console.log('✓ Tie-Breaker: Successfully triggered rapid roast-off for split consensus');

// Submit votes for tie breaker:
rcEngine.submitTieBreakerVote('p1', 'p2');
rcEngine.submitTieBreakerVote('p2', 'p2');
rcEngine.submitTieBreakerVote('p3', 'p3');
rcEngine.submitTieBreakerVote('p4', 'p2');

// Tie resolved: p2 got 3 votes, p3 got 1 vote
assert(lastRcState!.phase === 'reveal', 'Phase returned to reveal after tie resolved');
const resolvedC1 = lastRcState!.roleConsensuses![1];
assert(resolvedC1.winnerId === 'p2', 'p2 won tie-breaker');
assert(resolvedC1.pointsAwarded['p2'] === 150, 'Tie breaker winner awarded +150 pts');
console.log('✓ Tie-Breaker Resolution: Winner correctly determined and awarded points');

// Advance reveal through remaining roles:
rcEngine.nextReveal(); // Role 2
assert(lastRcState!.currentRevealIndex === 2, 'Reveal index 2');
rcEngine.nextReveal(); // Role 3
assert(lastRcState!.currentRevealIndex === 3, 'Reveal index 3');

// After last role, round 1 completes => phase should be 'scores' (intermediate leaderboard)
rcEngine.nextReveal();
assert(lastRcState!.phase === 'scores', 'Completed all roles in round 1 => phase is scores');
console.log('✓ Round leaderboard screen reached cleanly');

// Test 2.6: Advance to Round 2, then Round 3 (Frankenstein Mix & Match)
rcEngine.advanceToNextRound(); // Round 2
assert(lastRcState!.round === 2, 'Round 2 active');

// Submit dummy matches for round 2:
const dummyMatch: PlayerMatchSubmission = { [lastRcState!.activeRoles![0].id]: 'p1', [lastRcState!.activeRoles![1].id]: 'p2', [lastRcState!.activeRoles![2].id]: 'p3', [lastRcState!.activeRoles![3].id]: 'p4' };
for (const p of players) {
  rcEngine.submitMatches(p.id, dummyMatch);
}
// Skip through reveals of round 2
while (lastRcState!.phase === 'reveal') {
  rcEngine.nextReveal();
}
assert(lastRcState!.phase === 'scores', 'Round 2 scores reached');

// Advance to Round 3!
rcEngine.advanceToNextRound();
assert(lastRcState!.round === 3, 'Round 3 active');
assert(lastRcState!.currentCategory?.isFrankenstein === true, 'CRITICAL: Round 3 selects Frankenstein Mix & Match category!');
console.log(`✓ Frankenstein Round: Successfully triggered "${lastRcState!.currentCategory?.name}" in Round 3!`);

// Finish Round 3
const r3Roles = lastRcState!.activeRoles!;
const r3Match: PlayerMatchSubmission = { [r3Roles[0].id]: 'p1', [r3Roles[1].id]: 'p2', [r3Roles[2].id]: 'p3', [r3Roles[3].id]: 'p4' };
for (const p of players) {
  rcEngine.submitMatches(p.id, r3Match);
}
while (lastRcState!.phase === 'reveal') {
  rcEngine.nextReveal();
}

// Total rounds completed => Game Over!
assert(lastRcState!.phase === 'gameover', 'All 3 rounds finished => Game Over');
assert(lastRcState!.winnerId === 'p1', 'p1 is the overall winner with highest score');
const winPlayer = lastRcState!.players.find(p => p.id === 'p1')!;
assert(winPlayer.wonRoles.length > 0, 'Winner has wonRoles for persona card breakdown');
console.log(`✓ ROLECALL Game Over: Winner ${winPlayer.name} with ${winPlayer.score} points and ${winPlayer.wonRoles.length} persona badges!`);

// =========================================================================
// TEST SUITE 3: EXTENSIVE EDGE CASES & REALTIME SIMULATION
// =========================================================================
console.log('\n--- 3. Testing Dynamic N-Scaling (3 to 10 players) ---');

for (let n = 3; n <= 10; n++) {
  const cat = ROLECALL_CATEGORIES[0];
  const selectedRoles = selectRolesForN(cat, n);
  assert(selectedRoles.length === n, `N-Scaling failed for N=${n}: expected ${n}, got ${selectedRoles.length}`);
  const uniqueIds = new Set(selectedRoles.map(r => r.id));
  assert(uniqueIds.size === n, `N-Scaling duplicate roles detected for N=${n}`);
}
console.log('✓ Successfully validated 1-to-1 dynamic role scaling for 3, 4, 5, 6, 7, 8, 9, and 10 players');

console.log('\n--- 4. Testing Impostor Outnumber Win Condition & Unconstrained Impostors ---');
// 4 players with 2 impostors
let impOutState: PublicImpostorState | null = null;
const impEngineOut = new ImpostorEngine('online', (s) => {
  impOutState = s;
}, { impostorCount: 2 }, 'OUT4', 'p1');

for (const p of players) {
  impEngineOut.join(p);
}
impEngineOut.startMatch();
const p4Roles = impEngineOut.getPlayers();
const activeImps = p4Roles.filter(p => p.role === 'impostor');
const activeCivs = p4Roles.filter(p => p.role === 'civilian');
assert(activeImps.length === 2, '2 impostors created as configured (unconstrained)');
assert(activeCivs.length === 2, '2 civilians created');

// If 2 impostors vs 2 civilians, they already match! But the game starts at round 1 clues.
// If a civilian is voted out, 2 impostors vs 1 civilian => impostors win!
impEngineOut.startVoting();
for (const p of players) {
  impEngineOut.submitVote(p.id, activeCivs[0].id); // Eliminate 1 civilian
}

assert(impOutState!.phase === 'gameover', 'Impostors outnumber civilians => game over immediately');
assert(impOutState!.winner === 'impostors', 'Winner is impostors');
console.log('✓ Win Condition: Impostors win immediately when outnumbering/matching remaining civilians');

console.log('\n--- 5. Testing Mr. White Secret Guess Mechanics ---');
let mrWhiteState: PublicImpostorState | null = null;
const mrWhiteEngine = new ImpostorEngine('local', (s) => {
  mrWhiteState = s;
}, { impostorCount: 1, enableMrWhite: true }, 'MW01');

// Mr White requires at least 5 players
const fivePlayers = [
  ...players,
  { id: 'p5', name: 'Eve', avatar: '🦄', color: '#ff00ff', role: 'civilian' as const, word: '', eliminated: false, connected: true }
];
for (const p of fivePlayers) {
  mrWhiteEngine.join(p);
}
mrWhiteEngine.startMatch();
const mwPlayers = mrWhiteEngine.getPlayers();
const mrWhitePlayer = mwPlayers.find(p => p.role === 'mrWhite');
assert(mrWhitePlayer !== undefined, 'Mr. White role assigned when enabled with 5 players');
assert(mrWhitePlayer!.word === '???', 'Mr. White sees "???" instead of a real word');

// Pass & play through reveals
while (mrWhiteState!.phase === 'pass_reveal') {
  mrWhiteEngine.nextReveal();
}
assert(mrWhiteState!.phase === 'clues', 'Pass reveal completed to clues');

// Vote out Mr. White
mrWhiteEngine.startVoting();
for (const p of fivePlayers) {
  mrWhiteEngine.submitVote(p.id, mrWhitePlayer!.id);
}
assert(mrWhiteState!.phase === 'mr_white_guess', 'Voting out Mr. White triggers mr_white_guess phase');

// Test wrong guess first
mrWhiteEngine.handleMrWhiteGuess('completely wrong guess');
assert(mrWhiteState!.phase === 'elimination', 'Wrong guess eliminates Mr. White; game continues');
console.log('✓ Mr. White Mechanics: Correctly triggers secret guess phase and validates civilian word');

console.log('\n--- 6. Testing 18+ Adult Mode Across Games ---');
// Test 6.1: Impostor 18+ Toggle
let imp18State: PublicImpostorState | null = null;
const imp18Engine = new ImpostorEngine('online', (s) => {
  imp18State = s;
}, { impostorCount: 1, is18Plus: false }, 'IMP18', 'p1');

for (const p of players) {
  imp18Engine.join(p);
}
assert(imp18State!.settings.is18Plus === false, 'Impostor 18+ defaults to false');
imp18Engine.updateSettings({ is18Plus: true });
assert(imp18State!.settings.is18Plus === true, 'Impostor 18+ toggles to true via updateSettings');

// Test 6.2: Rolecall 18+ Toggle
let rc18State: PublicRolecallState | null = null;
const rc18Engine = new RolecallEngine('online', 'RC18', 'p1', (s) => {
  rc18State = s;
});
for (const p of players) {
  rc18Engine.join(p);
}
assert(rc18State!.settings?.is18Plus === false, 'Rolecall 18+ defaults to false');
rc18Engine.updateSettings({ is18Plus: true });
assert(rc18State!.settings?.is18Plus === true, 'Rolecall 18+ updates to true in public state');

// Verify 18+ categories exist in ROLECALL_CATEGORIES
const spicyCategories = ROLECALL_CATEGORIES.filter((c) => c.is18Plus);
assert(spicyCategories.length >= 4, `Expected at least 4 spicy categories, found ${spicyCategories.length}`);
for (const sc of spicyCategories) {
  assert(sc.roles.length === 10, `Spicy category ${sc.name} must have 10 roles`);
}
console.log(`✓ 18+ Mode: Successfully verified across Impostor and Rolecall (${spicyCategories.length} adult categories with 10 roles each)`);

console.log('\n🎉 ALL EXTENDED END-TO-END VALIDATION TESTS PASSED 100%!');

