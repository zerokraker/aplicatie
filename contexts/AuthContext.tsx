"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'manager' | 'angajat' | 'contabil' | 'superadmin';

export interface UserPermissions {
  dashboard: boolean;
  mese: boolean;
  comenzi: boolean;
  taskuri: boolean;
  inventar: boolean;
  pontaj: boolean;
  registru: boolean;
  admin: boolean;
  // Permisiuni specifice
  canAddTables: boolean;
  canEditInventory: boolean;
  canViewFinancials: boolean;
  canManageUsers: boolean;
  canAddTransactions: boolean;
  canViewAllTasks: boolean;
}

export interface User {
  id: string;
  email: string;
  nume: string;
  rol: UserRole;
  permissions: UserPermissions;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Permisiuni predefinite pentru fiecare rol
  const getPermissionsForRole = (rol: UserRole): UserPermissions => {
    switch (rol) {
      case 'superadmin':
        return {
          dashboard: true,
          mese: true,
          comenzi: true,
          taskuri: true,
          inventar: true,
          pontaj: true,
          registru: true,
          admin: true,
          canAddTables: true,
          canEditInventory: true,
          canViewFinancials: true,
          canManageUsers: true,
          canAddTransactions: true,
          canViewAllTasks: true
        };
      case 'manager':
        return {
          dashboard: true,
          mese: true,
          comenzi: true,
          taskuri: true,
          inventar: true,
          pontaj: true,
          registru: true,
          admin: false,
          canAddTables: true,
          canEditInventory: true,
          canViewFinancials: true,
          canManageUsers: true,
          canAddTransactions: true,
          canViewAllTasks: true
        };
      case 'contabil':
        return {
          dashboard: true,
          mese: false,
          comenzi: false,
          taskuri: false,
          inventar: false,
          pontaj: true,
          registru: true,
          admin: false,
          canAddTables: false,
          canEditInventory: false,
          canViewFinancials: true,
          canManageUsers: false,
          canAddTransactions: true,
          canViewAllTasks: false
        };
      case 'angajat':
        return {
          dashboard: true,
          mese: true,
          comenzi: true,
          taskuri: true,
          inventar: true,
          pontaj: true,
          registru: false,
          admin: false,
          canAddTables: false,
          canEditInventory: false,
          canViewFinancials: false,
          canManageUsers: false,
          canAddTransactions: false,
          canViewAllTasks: false
        };
      default:
        return {
          dashboard: false,
          mese: false,
          comenzi: false,
          taskuri: false,
          inventar: false,
          pontaj: false,
          registru: false,
          admin: false,
          canAddTables: false,
          canEditInventory: false,
          canViewFinancials: false,
          canManageUsers: false,
          canAddTransactions: false,
          canViewAllTasks: false
        };
    }
  };

  // Baza de date cu utilizatori - AICI MODIFICI UTILIZATORII
  const utilizatori = [
    {
      id: '1',
      email: 'manager@restaurant.com',
      password: 'manager123',
      nume: 'Alexandru Popescu',
      rol: 'manager' as UserRole,
      // Permisiuni personalizate - suprascriu cele din rol
      customPermissions: {}
    },
    {
      id: '2',
      email: 'contabil@restaurant.com', 
      password: 'contabil123',
      nume: 'Maria Ionescu',
      rol: 'contabil' as UserRole,
      customPermissions: {}
    },
    {
      id: '3',
      email: 'angajat@restaurant.com',
      password: 'angajat123', 
      nume: 'Ion Marinescu',
      rol: 'angajat' as UserRole,
      customPermissions: {}
    },
    {
      id: '4',
      email: 'chef@restaurant.com',
      password: 'chef123',
      nume: 'Ana Georgescu',
      rol: 'angajat' as UserRole,
      // Chef are acces doar la inventar și taskuri
      customPermissions: {
        mese: false,
        comenzi: false,
        pontaj: false
      }
    },
    {
      id: '5',
      email: 'ospatar@restaurant.com',
      password: 'ospatar123',
      nume: 'Mihai Radu',
      rol: 'angajat' as UserRole,
      // Ospătarul nu vede inventarul
      customPermissions: {
        inventar: false
      }
    },
    {
      id: '6',
      email: 'admin@restaurant.com',
      password: 'admin123',
      nume: 'Cristina Admin',
      rol: 'manager' as UserRole,
      customPermissions: {}
    },
    {
      id: '7',
      email: 'superadmin@restaurant.com',
      password: 'superadmin123',
      nume: 'Super Administrator',
      rol: 'superadmin' as UserRole,
      customPermissions: {}
    },
    // EXEMPLU: Angajat cu permisiuni foarte limitate
    {
      id: '8',
      email: 'stagiar@restaurant.com',
      password: 'stagiar123',
      nume: 'Andrei Stagiar',
      rol: 'angajat' as UserRole,
      customPermissions: {
        // Stagiar vede doar dashboard și taskuri
        mese: false,
        comenzi: false,
        inventar: false,
        pontaj: false,
        registru: false
      }
    }
  ];

  useEffect(() => {
    // Simulare verificare sesiune existentă
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        // Asigură-te că permissions există și este complet
        if (parsedUser && parsedUser.rol) {
          const reconstructedUser: User = {
            ...parsedUser,
            permissions: {
              ...getPermissionsForRole(parsedUser.rol),
              ...(parsedUser.permissions || {})
            }
          };
          setUser(reconstructedUser);
        }
      } catch (error) {
        // Dacă datele din localStorage sunt corupte, șterge-le
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Verificare credențiale în baza de utilizatori
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Caută utilizatorul în lista de utilizatori
      const utilizatorGasit = utilizatori.find(u => 
        u.email === email && u.password === password
      );
      
      if (!utilizatorGasit) {
        throw new Error('Email sau parolă incorectă');
      }
      
      const user: User = {
        id: utilizatori.indexOf(utilizatorGasit).toString(),
        email: utilizatorGasit.email,
        nume: utilizatorGasit.nume,
        rol: utilizatorGasit.rol,
        permissions: {
          ...getPermissionsForRole(utilizatorGasit.rol),
          ...utilizatorGasit.customPermissions
        }
      };
      
      setUser(user);
      localStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
