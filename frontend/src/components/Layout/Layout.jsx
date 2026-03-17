import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 flex gap-6">
        {/* Main Content Area */}
        <div className="flex-1">
          {children}
        </div>
        
        {/* Right Sidebar for quick links / notifications could go here computationally */}
      </main>
    </div>
  );
};

export default Layout;
