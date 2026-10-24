import { Route, Routes } from 'react-router-dom';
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

export function App() {
  return (
    <ProfileGate>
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
