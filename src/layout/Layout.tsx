import React from 'react';
import NavBar from './NavBar';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div>
            <NavBar />
            <main style={{ padding: '1rem' }}>{children}</main>
        </div>
    );
};

export default Layout;
