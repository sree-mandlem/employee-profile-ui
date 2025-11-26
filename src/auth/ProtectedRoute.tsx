import React from 'react';
import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import type { Role } from '../types/apiTypes';

interface Props {
    children: ReactNode;
    requiredRoles?: Role[];
}

const ProtectedRoute: React.FC<Props> = ({ children, requiredRoles }) => {
    const { isAuthenticated, roles } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRoles && !requiredRoles.some((r) => roles.includes(r))) {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
