import './apiConfig';
import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Center, Loader } from '@mantine/core';

// Eager load critical path components
import { Login } from './pages/Login/Login';
import { AppLayout } from './layouts/AppLayout';
import { RequireAuth } from './components/RequireAuth';

// Lazy load all other pages for code-splitting
const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard').then(m => ({ default: m.Dashboard })));
const ConferenceList = lazy(() => import('./pages/Conferences/ConferenceList').then(m => ({ default: m.ConferenceList })));
const EditConference = lazy(() => import('./pages/Conferences/EditConference').then(m => ({ default: m.EditConference })));
const ConferenceDetail = lazy(() => import('./pages/Conferences/ConferenceDetail').then(m => ({ default: m.ConferenceDetail })));
const RoomList = lazy(() => import('./pages/Rooms/RoomList').then(m => ({ default: m.RoomList })));
const TalkList = lazy(() => import('./pages/Talks/TalkList').then(m => ({ default: m.TalkList })));
const TalkDetail = lazy(() => import('./pages/Talks/TalkDetail').then(m => ({ default: m.TalkDetail })));
const SubmitTalk = lazy(() => import('./pages/Talks/SubmitTalk').then(m => ({ default: m.SubmitTalk })));
const Profile = lazy(() => import('./pages/Profile/Profile').then(m => ({ default: m.Profile })));
const CreateProfile = lazy(() => import('./pages/Profile/CreateProfile').then(m => ({ default: m.CreateProfile })));
const Settings = lazy(() => import('./pages/Settings/Settings').then(m => ({ default: m.Settings })));

// Loading fallback component
const PageLoader = () => (
  <Center h="50vh">
    <Loader size="lg" />
  </Center>
);

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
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
      </Suspense>
    </BrowserRouter>
  );
}

export default App
