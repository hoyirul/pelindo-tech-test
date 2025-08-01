import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/Dashboard'; // for admin
import UserDashboard from './pages/UserDashboard';
import BiodataForm from './pages/BiodataForm';

import ProtectedRoute from './components/ProtectedRoute';
import GuestRoute from './components/GuestRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Guest only */}
        <Route path="/login" element={
          <GuestRoute><Login /></GuestRoute>
        } />
        <Route path="/register" element={
          <GuestRoute><Register /></GuestRoute>
        } />

        {/* Protected for logged-in users */}
        <Route path="/dashboard" element={
          <ProtectedRoute><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/user" element={
          <ProtectedRoute><UserDashboard /></ProtectedRoute>
        } />
        <Route path="/biodata-form" element={
          <ProtectedRoute><BiodataForm /></ProtectedRoute>
        } />

        {/* Default fallback */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
