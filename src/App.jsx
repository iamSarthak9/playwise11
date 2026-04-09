import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import MatchDetail from './pages/MatchDetail';
import MyTeams from './pages/MyTeams';
import ContestHub from './pages/ContestHub';
import ContestCreate from './pages/ContestCreate';
import ContestJoin from './pages/ContestJoin';
import ContestRoom from './pages/ContestRoom';
import ContestHistory from './pages/ContestHistory';
import Profile from './pages/Profile';

function ProtectedRoute({ children }) {
    const user = localStorage.getItem('fxi_current_user');
    if (!user) return <Navigate to="/login" replace />;
    return children;
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Auth Routes (no layout) */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Protected Routes (with layout) */}
                <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/match/:id" element={<MatchDetail />} />
                    <Route path="/my-teams" element={<MyTeams />} />
                    <Route path="/contest" element={<ContestHub />} />
                    <Route path="/contest/create" element={<ContestCreate />} />
                    <Route path="/contest/join" element={<ContestJoin />} />
                    <Route path="/contest/room/:id" element={<ContestRoom />} />
                    <Route path="/contest/history" element={<ContestHistory />} />
                    <Route path="/profile" element={<Profile />} />
                </Route>

                {/* Catch-all */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
