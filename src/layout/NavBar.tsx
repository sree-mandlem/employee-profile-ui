import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import './NavBar.css'

const NavBar: React.FC = () => {
    const { isAuthenticated, username, roles, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <Link className="nav-link" to="/">Home</Link>

                {isAuthenticated && (
                    <>
                        <Link className="nav-link" to="/me/profile">My Profile</Link>
                        <Link className="nav-link" to="/me/absences">My Absences</Link>
                        <Link className="nav-link" to="/employees">Employees</Link>

                        {roles.includes('MANAGER') && (
                            <Link className="nav-link" to="/manager/absences">Team Absences</Link>
                        )}
                    </>
                )}
            </div>

            <div className="navbar-right">
                {isAuthenticated ? (
                    <>
                        <span className="navbar-username">{username}</span>
                        <button className="btn-nav" onClick={logout}>Logout</button>
                    </>
                ) : (
                    <Link className="nav-link" to="/login">Login</Link>
                )}
            </div>
        </nav>
    );
};

export default NavBar;
