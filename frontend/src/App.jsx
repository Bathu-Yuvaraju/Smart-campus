import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Broadcasts from './pages/Broadcasts';
import Canteen from './pages/Canteen';
import Grievances from './pages/Grievances';
import Suggestions from './pages/Suggestions';

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Navigate to="/dashboard" replace />} />
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="grievances" element={<Grievances />} />
                        <Route path="suggestions" element={<Suggestions />} />
                        <Route path="canteen" element={<Canteen />} />
                        <Route path="broadcasts" element={<Broadcasts />} />
                    </Route>
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
