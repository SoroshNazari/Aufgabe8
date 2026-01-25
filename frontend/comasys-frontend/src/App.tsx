import './apiConfig';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login/Login';
import { Dashboard } from './pages/Dashboard/Dashboard';
import { ConferenceList } from './pages/Conferences/ConferenceList';
import { EditConference } from './pages/Conferences/EditConference';
import { ConferenceDetail } from './pages/Conferences/ConferenceDetail';
import { RoomList } from './pages/Rooms/RoomList';
import { TalkList } from './pages/Talks/TalkList';
import { TalkDetail } from './pages/Talks/TalkDetail';
import { SubmitTalk } from './pages/Talks/SubmitTalk';
import { Profile } from './pages/Profile/Profile';
import { CreateProfile } from './pages/Profile/CreateProfile';
import { Settings } from './pages/Settings/Settings';
import { AppLayout } from './layouts/AppLayout';

import { RequireAuth } from './components/RequireAuth';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/profile/create" element={<CreateProfile />} />

        {/* Protected Routes */}
        <Route element={<RequireAuth />}>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />

            {/* Conference Routes */}
            <Route path="conferences" element={<ConferenceList />} />
            <Route path="conferences/new" element={<EditConference />} />
            <Route path="conferences/:id" element={<ConferenceDetail />} />
            <Route path="conferences/:id/edit" element={<EditConference />} />
            <Route path="conferences/:conferenceId/submit-talk" element={<SubmitTalk />} />

            {/* Talk Routes */}
            <Route path="talks" element={<TalkList />} />
            <Route path="talks/:id" element={<TalkDetail />} />

            {/* Room Routes */}
            <Route path="rooms" element={<RoomList />} />

            {/* Profile & Settings Routes */}
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App
