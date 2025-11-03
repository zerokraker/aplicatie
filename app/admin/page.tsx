"use client";

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { 
  Users, 
  Plus,
  Edit,
  Trash2,
  Shield,
  Eye,
  EyeOff,
  Crown,
  UserCheck,
  Settings
} from 'lucide-react';

interface AppUser {
  id: string;
  email: string;
  password: string;
  nume: string;
  rol: 'manager' | 'angajat' | 'contabil' | 'superadmin';
  customPermissions: any;
  active: boolean;
}

const AdminPage = () => {
  const { user } = useAuth();
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [isEditUserOpen, setIsEditUserOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<AppUser | null>(null);
  const [showPasswords, setShowPasswords] = useState(false);
  
  const [newUser, setNewUser] = useState({
    email: '',
    password: '',
    nume: '',
    rol: 'angajat'
  });

  const [editUser, setEditUser] = useState({
    id: '',
    email: '',
    password: '',
    nume: '',
    rol: 'angajat',
    permissions: {
      dashboard: true,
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
    }
  });
  
  // Simulare bază de date utilizatori
  const [users, setUsers] = useState<AppUser[]>([
    {
      id: '1',
      email: 'manager@restaurant.com',
      password: 'manager123',
      nume: 'Alexandru Popescu',
      rol: 'manager',
      customPermissions: {},
      active: true
    },
    {
      id: '2',
      email: 'contabil@restaurant.com',
      password: 'contabil123',
      nume: 'Maria Ionescu',
      rol: 'contabil',
      customPermissions: {},
      active: true
    },
    {
      id: '3',
      email: 'angajat@restaurant.com',
      password: 'angajat123',
      nume: 'Ion Marinescu',
      rol: 'angajat',
      customPermissions: {},
      active: true
    },
    {
      id: '4',
      email: 'chef@restaurant.com',
      password: 'chef123',
      nume: 'Ana Georgescu',
      rol: 'angajat',
      customPermissions: {
        mese: false,
        comenzi: false,
        pontaj: false
      },
      active: true
    },
    {
      id: '5',
      email: 'ospatar@restaurant.com',
      password: 'ospatar123',
      nume: 'Mihai Radu',
      rol: 'angajat',
      customPermissions: {
        inventar: false
      },
      active: true
    },
    {
      id: '7',
      email: 'superadmin@restaurant.com',
      password: 'superadmin123',
      nume: 'Super Administrator',
      rol: 'superadmin',
      customPermissions: {},
      active: true
    }
  ]);

  const getRoleColor = (rol: string) => {
    switch (rol) {
      case 'superadmin': return 'bg-purple-100 text-purple-800';
      case 'manager': return 'bg-blue-100 text-blue-800';
      case 'contabil': return 'bg-green-100 text-green-800';
      case 'angajat': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleIcon = (rol: string) => {
    switch (rol) {
      case 'superadmin': return <Crown size={16} />;
      case 'manager': return <Shield size={16} />;
      case 'contabil': return <UserCheck size={16} />;
      case 'angajat': return <Users size={16} />;
      default: return <Users size={16} />;
    }
  };

  const getRoleText = (rol: string) => {
    switch (rol) {
      case 'superadmin': return 'Super Admin';
      case 'manager': return 'Manager';
      case 'contabil': return 'Contabil';
      case 'angajat': return 'Angajat';
      default: return rol;
    }
  };

  const handleAddUser = () => {
    if (!newUser.email || !newUser.password || !newUser.nume) {
      alert('Vă rugăm să completați toate câmpurile obligatorii');
      return;
    }

    if (users.some(u => u.email === newUser.email)) {
      alert('Există deja un utilizator cu acest email');
      return;
    }

    const user: AppUser = {
      id: (Math.max(...users.map(u => parseInt(u.id))) + 1).toString(),
      email: newUser.email,
      password: newUser.password,
      nume: newUser.nume,
      rol: newUser.rol as AppUser['rol'],
      customPermissions: {},
      active: true
    };

    setUsers(prev => [...prev, user]);
    setNewUser({ email: '', password: '', nume: '', rol: 'angajat' });
    setIsAddUserOpen(false);
  };

  const handleEditUser = (user: AppUser) => {
    setSelectedUser(user);
    setEditUser({
      id: user.id,
      email: user.email,
      password: user.password,
      nume: user.nume,
      rol: user.rol,
      permissions: {
        dashboard: true,
        mese: user.customPermissions.mese !== false,
        comenzi: user.customPermissions.comenzi !== false,
        taskuri: user.customPermissions.taskuri !== false,
        inventar: user.customPermissions.inventar !== false,
        pontaj: user.customPermissions.pontaj !== false,
        registru: user.customPermissions.registru !== false,
        admin: user.customPermissions.admin === true,
        canAddTables: user.customPermissions.canAddTables === true,
        canEditInventory: user.customPermissions.canEditInventory === true,
        canViewFinancials: user.customPermissions.canViewFinancials === true,
        canManageUsers: user.customPermissions.canManageUsers === true,
        canAddTransactions: user.customPermissions.canAddTransactions === true,
        canViewAllTasks: user.customPermissions.canViewAllTasks === true
      }
    });
    setIsEditUserOpen(true);
  };

  const handleSaveEditUser = () => {
    if (!editUser.email || !editUser.password || !editUser.nume) {
      alert('Vă rugăm să completați toate câmpurile obligatorii');
      return;
    }

    const customPermissions: any = {};
    
    // Doar adaugă permisiunile care diferă de cele default pentru rol
    if (!editUser.permissions.mese) customPermissions.mese = false;
    if (!editUser.permissions.comenzi) customPermissions.comenzi = false;
    if (!editUser.permissions.taskuri) customPermissions.taskuri = false;
    if (!editUser.permissions.inventar) customPermissions.inventar = false;
    if (!editUser.permissions.pontaj) customPermissions.pontaj = false;
    if (!editUser.permissions.registru) customPermissions.registru = false;
    if (editUser.permissions.admin) customPermissions.admin = true;
    if (editUser.permissions.canAddTables) customPermissions.canAddTables = true;
    if (editUser.permissions.canEditInventory) customPermissions.canEditInventory = true;
    if (editUser.permissions.canViewFinancials) customPermissions.canViewFinancials = true;
    if (editUser.permissions.canManageUsers) customPermissions.canManageUsers = true;
    if (editUser.permissions.canAddTransactions) customPermissions.canAddTransactions = true;
    if (editUser.permissions.canViewAllTasks) customPermissions.canViewAllTasks = true;

    setUsers(prev => prev.map(u => 
      u.id === editUser.id 
        ? {
            ...u,
            email: editUser.email,
            password: editUser.password,
            nume: editUser.nume,
            rol: editUser.rol as AppUser['rol'],
            customPermissions
          }
        : u
    ));

    setIsEditUserOpen(false);
    setSelectedUser(null);
  };

  const handleDeleteUser = (userId: string) => {
    if (userId === user?.id) {
      alert('Nu vă puteți șterge propriul cont!');
      return;
    }

    if (confirm('Sunteți sigur că doriți să ștergeți acest utilizator?')) {
      setUsers(prev => prev.filter(u => u.id !== userId));
    }
  };

  const toggleUserActive = (userId: string) => {
    if (userId === user?.id) {
      alert('Nu vă puteți dezactiva propriul cont!');
      return;
    }

    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, active: !u.active } : u
    ));
  };

  const activeUsers = users.filter(u => u.active).length;
  const inactiveUsers = users.filter(u => !u.active).length;
  const adminUsers = users.filter(u => u.rol === 'superadmin' || u.rol === 'manager').length;

  // Verifică dacă utilizatorul curent este super admin
  if (user?.rol !== 'superadmin') {
    return (
      <div className="pb-20">
        <Header title="Acces Interzis" />
        <div className="p-4">
          <Card>
            <CardContent className="p-8 text-center">
              <Shield className="mx-auto mb-4 text-red-400" size={48} />
              <h2 className="text-xl font-semibold mb-2">Acces Interzis</h2>
              <p className="text-gray-600">Nu aveți permisiunea să accesați această pagină.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      <Header title="Administrare Utilizatori" />
      
      <div className="p-4">
        {/* Statistici */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{activeUsers}</div>
              <div className="text-sm text-gray-600">Activi</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{inactiveUsers}</div>
              <div className="text-sm text-gray-600">Inactivi</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{adminUsers}</div>
              <div className="text-sm text-gray-600">Administratori</div>
            </CardContent>
          </Card>
        </div>

        {/* Controale */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Button
              variant={showPasswords ? "default" : "outline"}
              onClick={() => setShowPasswords(!showPasswords)}
              size="sm"
            >
              {showPasswords ? <EyeOff size={16} /> : <Eye size={16} />}
              <span className="ml-1">{showPasswords ? 'Ascunde' : 'Arată'} parole</span>
            </Button>
          </div>
          
          <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus size={16} className="mr-1" />
                Adaugă utilizator
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[95vw] max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Adaugă Utilizator Nou</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="user@restaurant.com"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Parolă *</Label>
                  <Input
                    id="password"
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser(prev => ({ ...prev, password: e.target.value }))}
                    placeholder="••••••••"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="nume">Nume complet *</Label>
                  <Input
                    id="nume"
                    value={newUser.nume}
                    onChange={(e) => setNewUser(prev => ({ ...prev, nume: e.target.value }))}
                    placeholder="Ex: Maria Popescu"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="rol">Rol</Label>
                  <Select
                    value={newUser.rol}
                    onValueChange={(value) => setNewUser(prev => ({ ...prev, rol: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selectează rolul" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="angajat">Angajat</SelectItem>
                      <SelectItem value="manager">Manager</SelectItem>
                      <SelectItem value="contabil">Contabil</SelectItem>
                      <SelectItem value="superadmin">Super Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>
                  Anulează
                </Button>
                <Button onClick={handleAddUser}>
                  Adaugă Utilizator
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Lista utilizatori */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">Toți utilizatorii</h2>

          <div className="grid gap-4">
            {users.map((appUser) => (
              <Card key={appUser.id} className={`overflow-hidden ${!appUser.active ? 'opacity-60' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        {getRoleIcon(appUser.rol)}
                      </div>
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          {appUser.nume}
                          {appUser.id === user?.id && (
                            <Badge variant="outline" className="text-xs">Tu</Badge>
                          )}
                          {!appUser.active && (
                            <Badge variant="destructive" className="text-xs">Inactiv</Badge>
                          )}
                        </div>
                        <div className="text-sm text-gray-500">{appUser.email}</div>
                      </div>
                    </div>
                    <Badge className={getRoleColor(appUser.rol)}>
                      {getRoleIcon(appUser.rol)}
                      <span className="ml-1">{getRoleText(appUser.rol)}</span>
                    </Badge>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">ID:</span>
                        <div className="font-medium">{appUser.id}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Parolă:</span>
                        <div className="font-medium">
                          {showPasswords ? appUser.password : '••••••••'}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <span className="text-gray-500">Permisiuni personalizate:</span>
                        <div className="font-medium">
                          {Object.keys(appUser.customPermissions).length > 0 
                            ? Object.keys(appUser.customPermissions).join(', ')
                            : 'Permisiuni standard pentru rol'
                          }
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleEditUser(appUser)}
                      className="flex-1"
                    >
                      <Edit size={14} className="mr-1" />
                      Editează
                    </Button>
                    
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => toggleUserActive(appUser.id)}
                      disabled={appUser.id === user?.id}
                    >
                      {appUser.active ? 'Dezactivează' : 'Activează'}
                    </Button>
                    
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDeleteUser(appUser.id)}
                      disabled={appUser.id === user?.id}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Dialog editare utilizator */}
        <Dialog open={isEditUserOpen} onOpenChange={setIsEditUserOpen}>
          <DialogContent className="w-[95vw] max-w-[600px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Editează Utilizator: {selectedUser?.nume}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="editEmail">Email *</Label>
                <Input
                  id="editEmail"
                  type="email"
                  value={editUser.email}
                  onChange={(e) => setEditUser(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="editPassword">Parolă *</Label>
                <Input
                  id="editPassword"
                  type="password"
                  value={editUser.password}
                  onChange={(e) => setEditUser(prev => ({ ...prev, password: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="editNume">Nume complet *</Label>
                <Input
                  id="editNume"
                  value={editUser.nume}
                  onChange={(e) => setEditUser(prev => ({ ...prev, nume: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="editRol">Rol</Label>
                <Select
                  value={editUser.rol}
                  onValueChange={(value) => setEditUser(prev => ({ ...prev, rol: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="angajat">Angajat</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="contabil">Contabil</SelectItem>
                    <SelectItem value="superadmin">Super Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-medium mb-3">Permisiuni Personalizate</h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(editUser.permissions).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between">
                      <Label htmlFor={key} className="text-sm capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </Label>
                      <Switch
                        id={key}
                        checked={value}
                        onCheckedChange={(checked) => 
                          setEditUser(prev => ({
                            ...prev,
                            permissions: { ...prev.permissions, [key]: checked }
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row justify-end gap-2">
              <Button variant="outline" onClick={() => setIsEditUserOpen(false)}>
                Anulează
              </Button>
              <Button onClick={handleSaveEditUser}>
                Salvează Modificările
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminPage;
