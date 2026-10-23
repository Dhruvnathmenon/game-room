import { Route, Routes } from 'react-router-dom';
import { Hub } from './pages/Hub';
import { PsychHome } from './pages/PsychHome';
import { DeckPicker } from './pages/DeckPicker';
import { RoomPage } from './pages/RoomPage';
import { ProfileGate } from './components/ProfileSheet';

export function App() {
  return (
    <ProfileGate>
      <Routes>
        <Route path="/" element={<Hub />} />
        <Route path="/psych" element={<PsychHome />} />
        <Route path="/psych/decks" element={<DeckPicker />} />
        <Route path="/psych/room/:code" element={<RoomPage />} />
        <Route path="*" element={<Hub />} />
      </Routes>
    </ProfileGate>
  );
}
