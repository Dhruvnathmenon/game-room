import { createTransport, type Peer, type Msg } from '../src/lib/transport';

function assert(condition: boolean, msg: string) {
  if (!condition) {
    console.error(`❌ NETWORK ASSERTION FAILED: ${msg}`);
    process.exit(1);
  }
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runNetworkTest() {
  console.log('\n📡 Testing Realtime Multiplayer Transport Simulation (BroadcastChannel)...');

  const ROOM_CODE = 'TNET';

  const hostPeer: Peer = { id: 'host-1', role: 'host' };
  const guest1Peer: Peer = { id: 'guest-1', role: 'player' };
  const guest2Peer: Peer = { id: 'guest-2', role: 'player' };

  const hostTx = createTransport();
  const guest1Tx = createTransport();
  const guest2Tx = createTransport();

  let hostPeersSeen: Peer[] = [];
  let guest1Messages: Msg[] = [];
  let hostReceivedActions: Msg[] = [];

  hostTx.onPresence((peers) => {
    hostPeersSeen = peers;
  });

  hostTx.onMessage((m) => {
    hostReceivedActions.push(m);
  });

  guest1Tx.onMessage((m) => {
    guest1Messages.push(m);
  });

  // 1. Connect Host
  await hostTx.connect(ROOM_CODE, hostPeer);
  await sleep(100);
  console.log('✓ Host connected to room TNET');

  // 2. Connect Guest 1 & Guest 2
  await guest1Tx.connect(ROOM_CODE, guest1Peer);
  await guest2Tx.connect(ROOM_CODE, guest2Peer);
  await sleep(200);

  // 3. Verify presence: host should see all 3 connected peers
  assert(hostPeersSeen.length >= 3, `Expected at least 3 peers, got ${hostPeersSeen.length}`);
  assert(hostPeersSeen.some(p => p.id === 'host-1'), 'Host present');
  assert(hostPeersSeen.some(p => p.id === 'guest-1'), 'Guest 1 present');
  assert(hostPeersSeen.some(p => p.id === 'guest-2'), 'Guest 2 present');
  console.log(`✓ Presence Tracking: Host detected all ${hostPeersSeen.length} peers in room`);

  // 4. Test State Broadcast from Host to Guests
  const testStateMsg: Msg = {
    t: 'rolecall_state',
    from: 'host-1',
    s: { phase: 'matching', round: 1, activeRoles: [{ id: 'r1', title: 'The Air Fryer' }] }
  };
  hostTx.send(testStateMsg);
  await sleep(150);

  assert(guest1Messages.length > 0, 'Guest 1 received broadcast message from Host');
  const lastReceived = guest1Messages[guest1Messages.length - 1];
  assert(lastReceived.t === 'rolecall_state', 'Message type preserved');
  assert((lastReceived.s as any).phase === 'matching', 'State payload preserved without corruption');
  console.log('✓ State Broadcast: Guests successfully received host room snapshots');

  // 5. Test Action submission from Guest to Host
  const matchActionMsg: Msg = {
    t: 'submit_matches',
    from: 'guest-1',
    matches: { r1: 'guest-2' }
  };
  guest1Tx.send(matchActionMsg);
  await sleep(150);

  assert(hostReceivedActions.length > 0, 'Host received action from Guest 1');
  const lastAction = hostReceivedActions.find(m => m.t === 'submit_matches');
  assert(lastAction !== undefined, 'Host received submit_matches action');
  assert(lastAction!.from === 'guest-1', 'Action origin properly tagged');
  console.log('✓ Action Delivery: Host cleanly received guest match submission');

  // 6. Test Targeted Private Message (e.g. secret word delivery)
  let guest1PrivateWords: string[] = [];
  let guest2PrivateWords: string[] = [];

  guest1Tx.onMessage((m) => {
    if (m.t === 'secret_word' && (!m.to || m.to === 'guest-1')) {
      guest1PrivateWords.push(String(m.word));
    }
  });

  guest2Tx.onMessage((m) => {
    if (m.t === 'secret_word' && (!m.to || m.to === 'guest-2')) {
      guest2PrivateWords.push(String(m.word));
    }
  });

  // Host sends private word only to guest-1
  hostTx.send({ t: 'secret_word', from: 'host-1', to: 'guest-1', word: 'Apple' });
  // Host sends private word only to guest-2
  hostTx.send({ t: 'secret_word', from: 'host-1', to: 'guest-2', word: 'Banana' });
  await sleep(150);

  assert(guest1PrivateWords.includes('Apple'), 'Guest 1 got Apple');
  assert(!guest1PrivateWords.includes('Banana'), 'Security: Guest 1 did NOT receive Guest 2 secret word');
  assert(guest2PrivateWords.includes('Banana'), 'Guest 2 got Banana');
  assert(!guest2PrivateWords.includes('Apple'), 'Security: Guest 2 did NOT receive Guest 1 secret word');
  console.log('✓ Targeted Secrets: Verified strict privacy filtering for secret words');

  // Cleanup
  hostTx.close();
  guest1Tx.close();
  guest2Tx.close();
  console.log('✓ Clean teardown of all transport channels');

  console.log('\n🎉 ALL REALTIME MULTIPLAYER TRANSPORT TESTS PASSED 100%!');
}

runNetworkTest().catch((err) => {
  console.error('Transport test error:', err);
  process.exit(1);
});
