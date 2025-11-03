"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, 
  ClipboardList, 
  UtensilsCrossed, 
  Receipt, 
  ShoppingCart, 
  Package, 
  Clock,
  Users,
  Settings
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  icon: React.ReactNode;
  label: string;
  permission: keyof import('@/contexts/AuthContext').UserPermissions;
}

const BottomNavigation: React.FC = () => {
  const pathname = usePathname();
  const { user } = useAuth();

  if (!user) return null;

  const navItems: NavItem[] = [
    {
      href: '/dashboard',
      icon: <Home size={20} />,
      label: 'Dashboard',
      permission: 'dashboard'
    },
    {
      href: '/taskuri',
      icon: <ClipboardList size={20} />,
      label: 'Taskuri',
      permission: 'taskuri'
    },
    {
      href: '/mese',
      icon: <UtensilsCrossed size={20} />,
      label: 'Mese',
      permission: 'mese'
    },
    {
      href: '/comenzi',
      icon: <Receipt size={20} />,
      label: 'Comenzi',
      permission: 'comenzi'
    },
    {
      href: '/registru',
      icon: <ShoppingCart size={20} />,
      label: 'Registru',
      permission: 'registru'
    },
    {
      href: '/inventar',
      icon: <Package size={20} />,
      label: 'Inventar',
      permission: 'inventar'
    },
    {
      href: '/pontaj',
      icon: <Clock size={20} />,
      label: 'Pontaj',
      permission: 'pontaj'
    },
    {
      href: '/admin',
      icon: <Settings size={20} />,
      label: 'Admin',
      permission: 'admin'
    }
  ];

  const visibleNavItems = navItems.filter(item => 
    user && user.permissions[item.permission]
  );

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 z-50 mobile-safe-area">
      <div className="flex justify-around items-center max-w-md mx-auto overflow-x-auto">
        {visibleNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center p-2 rounded-lg transition-colors min-w-0 flex-1 touch-manipulation min-h-[60px]",
              pathname === item.href
                ? "text-blue-600 bg-blue-50"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            )}
          >
            {item.icon}
            <span className="text-xs mt-1 truncate max-w-[50px] text-center">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;
