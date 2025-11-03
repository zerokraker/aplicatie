"use client";

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { LogOut, User, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between mobile-header sticky top-0 z-40">
      <div>
        <h1 className="text-lg sm:text-xl font-semibold text-gray-900 truncate max-w-[200px] sm:max-w-none">{title}</h1>
        <p className="text-xs sm:text-sm text-gray-500 truncate max-w-[200px] sm:max-w-none">
          Bună ziua, {user?.nume} ({user?.rol})
        </p>
      </div>
      
      <div className="flex items-center gap-1 sm:gap-2">
        <Button variant="ghost" size="sm" className="touch-manipulation">
          <Bell size={18} />
        </Button>
        <Button variant="ghost" size="sm" className="touch-manipulation">
          <User size={18} />
        </Button>
        <Button variant="ghost" size="sm" onClick={logout} className="touch-manipulation">
          <LogOut size={18} />
        </Button>
      </div>
    </header>
  );
};

export default Header;
