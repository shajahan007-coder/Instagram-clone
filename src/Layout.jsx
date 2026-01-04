import React from 'react';
import Sidebar from './sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="container-fluid p-0 d-flex">
      {/* Sidebar - Fixed Width */}
      <div style={{ width: '250px', borderRight: '1px solid #dbdbdb' }}>
        <Sidebar />
      </div>

      {/* Main Content Area - Dynamic */}
      <main className="flex-grow-1" style={{ minHeight: '100vh' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;