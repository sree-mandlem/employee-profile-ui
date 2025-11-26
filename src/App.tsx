import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './layout/Layout';
import LoginPage from './pages/LoginPage';
import MyProfilePage from './pages/MyProfilePage';
import MyAbsencesPage from './pages/MyAbsencesPage';
import ManagerTeamAbsencesPage from './pages/TeamAbsencesPage';
import EmployeesPage from './pages/EmployeesPage.tsx';
import EmployeeDetailsPage from './pages/EmployeeDetailsPage.tsx';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './auth/ProtectedRoute';
import './App.css';

const App: React.FC = () => {
    return (
        <Layout>
            <Routes>
                <Route path="/" element={<div>Welcome to Employee HR Portal</div>} />
                <Route path="/login" element={<LoginPage />} />
                <Route
                    path="/me/profile"
                    element={
                        <ProtectedRoute>
                            <MyProfilePage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/me/absences"
                    element={
                        <ProtectedRoute>
                            <MyAbsencesPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/manager/absences"
                    element={
                        <ProtectedRoute requiredRoles={['MANAGER', 'ADMIN']}>
                            <ManagerTeamAbsencesPage />
                        </ProtectedRoute>
                    }
                />

                <Route path="/employees" element={<EmployeesPage />} />
                <Route path="/employees/:employeeId" element={<EmployeeDetailsPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </Layout>
    );
};

export default App;
