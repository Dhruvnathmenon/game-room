import { useEffect } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import { Hub } from './pages/Hub';
import { PsychHome } from './pages/PsychHome';
import { DeckPicker } from './pages/DeckPicker';
import { RoomPage } from './pages/RoomPage';
import { ImpostorHome } from './pages/ImpostorHome';
import { ImpostorLocalPage } from './pages/ImpostorLocalPage';
import { ImpostorRoomPage } from './pages/ImpostorRoomPage';
import { RolecallHome } from './pages/RolecallHome';
import { RolecallRoomPage } from './pages/RolecallRoomPage';
import { ProfileGate } from './components/ProfileSheet';

/** On cold start, redirect to the last room the player was in (feature: rejoin) */
function RejoinRedirect() {
  const nav = useNavigate();
  useEffect(() => {
    try {
      const last = sessionStorage.getItem('lastRoom');
      if (last && last !== '/' && location.pathname === '/') {
        nav(last, { replace: true });
      }
    } catch {
      /* ignore private mode */
    }
  // Run once on mount only
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

export function App() {
  return (
    <ProfileGate>
      <RejoinRedirect />
      <Routes>
        <Route path="/" element={<Hub />} />
        <Route path="/psych" element={<PsychHome />} />
        <Route path="/psych/decks" element={<DeckPicker />} />
        <Route path="/psych/room/:code" element={<RoomPage />} />
        <Route path="/impostor" element={<ImpostorHome />} />
        <Route path="/impostor/local" element={<ImpostorLocalPage />} />
        <Route path="/impostor/room/:code" element={<ImpostorRoomPage />} />
        <Route path="/rolecall" element={<RolecallHome />} />
        <Route path="/rolecall/room/:code" element={<RolecallRoomPage />} />
        <Route path="*" element={<Hub />} />
      </Routes>
    </ProfileGate>
  );
}
