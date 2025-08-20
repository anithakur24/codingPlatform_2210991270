import React from 'react';

interface SidebarProps {
  children: React.ReactNode;
}

export const Sidebar: React.FC<SidebarProps> = ({ children }) => {
  return (
    <div className="w-80 bg-gray-800 border-r border-gray-700 flex flex-col">
      {children}
    </div>
  );
};