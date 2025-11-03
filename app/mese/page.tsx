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
import { 
  Users, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Plus,
  Edit,
  Eye
} from 'lucide-react';

interface Mesa {
  id: number;
  numar: number;
  capacitate: number;
  status: 'libera' | 'ocupata' | 'rezervata' | 'curatenie';
  client?: string;
  oraRezervare?: string;
  oraOcupare?: string;
  comanda?: number;
}

const MesePage = () => {
  const { user } = useAuth();
  const [isAddTableOpen, setIsAddTableOpen] = useState(false);
  const [newTable, setNewTable] = useState({
    numar: '',
    capacitate: ''
  });
  
  const [mese, setMese] = useState<Mesa[]>([
    {
      id: 1,
      numar: 1,
      capacitate: 4,
      status: 'ocupata',
      client: 'Popescu Ion',
      oraOcupare: '19:30',
      comanda: 1234
    },
    {
      id: 2,
      numar: 2,
      capacitate: 2,
      status: 'libera'
    },
    {
      id: 3,
      numar: 3,
      capacitate: 6,
      status: 'rezervata',
      client: 'Ionescu Maria',
      oraRezervare: '20:00'
    },
    {
      id: 4,
      numar: 4,
      capacitate: 4,
      status: 'curatenie'
    },
    {
      id: 5,
      numar: 5,
      capacitate: 2,
      status: 'ocupata',
      client: 'Marinescu Ana',
      oraOcupare: '19:45',
      comanda: 1235
    },
    {
      id: 6,
      numar: 6,
      capacitate: 8,
      status: 'libera'
    }
  ]);

  const getStatusColor = (status: Mesa['status']) => {
    switch (status) {
      case 'libera': return 'bg-green-100 text-green-800';
      case 'ocupata': return 'bg-red-100 text-red-800';
      case 'rezervata': return 'bg-blue-100 text-blue-800';
      case 'curatenie': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Mesa['status']) => {
    switch (status) {
      case 'libera': return <CheckCircle size={16} />;
      case 'ocupata': return <Users size={16} />;
      case 'rezervata': return <Clock size={16} />;
      case 'curatenie': return <AlertCircle size={16} />;
      default: return null;
    }
  };

  const getStatusText = (status: Mesa['status']) => {
    switch (status) {
      case 'libera': return 'Liberă';
      case 'ocupata': return 'Ocupată';
      case 'rezervata': return 'Rezervată';
      case 'curatenie': return 'Curățenie';
      default: return status;
    }
  };

  const handleStatusChange = (mesaId: number, newStatus: Mesa['status']) => {
    setMese(prev => prev.map(mesa => 
      mesa.id === mesaId 
        ? { ...mesa, status: newStatus, ...(newStatus === 'libera' ? { client: undefined, oraOcupare: undefined, oraRezervare: undefined, comanda: undefined } : {}) }
        : mesa
    ));
  };

  const handleAddTable = () => {
    if (!newTable.numar || !newTable.capacitate) {
      alert('Vă rugăm să completați toate câmpurile');
      return;
    }

    const numarMasa = parseInt(newTable.numar);
    const capacitateMesa = parseInt(newTable.capacitate);

    // Verifică dacă numărul mesei există deja
    if (mese.some(mesa => mesa.numar === numarMasa)) {
      alert('Există deja o masă cu acest număr');
      return;
    }

    const mesa: Mesa = {
      id: Math.max(...mese.map(m => m.id)) + 1,
      numar: numarMasa,
      capacitate: capacitateMesa,
      status: 'libera'
    };

    setMese(prev => [...prev, mesa].sort((a, b) => a.numar - b.numar));
    setNewTable({ numar: '', capacitate: '' });
    setIsAddTableOpen(false);
  };

  const meseLibere = mese.filter(m => m.status === 'libera').length;
  const meseOcupate = mese.filter(m => m.status === 'ocupata').length;
  const meseRezervate = mese.filter(m => m.status === 'rezervata').length;

  return (
    <div className="pb-20 mobile-safe-area">
      <Header title="Mese Restaurant" />
      
      <div className="p-4">
        {/* Statistici */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-6">
          <Card>
            <CardContent className="p-3 sm:p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{meseLibere}</div>
              <div className="text-xs sm:text-sm text-gray-600">Libere</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 sm:p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{meseOcupate}</div>
              <div className="text-xs sm:text-sm text-gray-600">Ocupate</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-3 sm:p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{meseRezervate}</div>
              <div className="text-xs sm:text-sm text-gray-600">Rezervate</div>
            </CardContent>
          </Card>
        </div>

        {/* Lista mese */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-base sm:text-lg font-semibold">Toate mesele</h2>
            {user?.rol === 'manager' && (
              <Dialog open={isAddTableOpen} onOpenChange={setIsAddTableOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="touch-manipulation">
                    <Plus size={16} className="mr-1" />
                    <span className="hidden sm:inline">Adaugă masă</span>
                    <span className="sm:hidden">Adaugă</span>
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[95vw] max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Adaugă Masă Nouă</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="numar">Numărul mesei *</Label>
                      <Input
                        id="numar"
                        type="number"
                        value={newTable.numar}
                        onChange={(e) => setNewTable(prev => ({ ...prev, numar: e.target.value }))}
                        placeholder="Ex: 7"
                        className="text-base prevent-zoom"
                        min="1"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="capacitate">Capacitate *</Label>
                      <Select
                        value={newTable.capacitate}
                        onValueChange={(value) => setNewTable(prev => ({ ...prev, capacitate: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selectează capacitatea" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2">2 persoane</SelectItem>
                          <SelectItem value="4">4 persoane</SelectItem>
                          <SelectItem value="6">6 persoane</SelectItem>
                          <SelectItem value="8">8 persoane</SelectItem>
                          <SelectItem value="10">10 persoane</SelectItem>
                          <SelectItem value="12">12 persoane</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddTableOpen(false)}>
                      Anulează
                    </Button>
                    <Button onClick={handleAddTable}>
                      Adaugă Masă
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>

          <div className="grid gap-4">
            {mese.map((mesa) => (
              <Card key={mesa.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="font-semibold text-blue-600">{mesa.numar}</span>
                      </div>
                      <div>
                        <div className="font-medium">Masa {mesa.numar}</div>
                        <div className="text-sm text-gray-500">{mesa.capacitate} persoane</div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(mesa.status)}>
                      {getStatusIcon(mesa.status)}
                      <span className="ml-1">{getStatusText(mesa.status)}</span>
                    </Badge>
                  </div>

                  {mesa.client && (
                    <div className="bg-gray-50 rounded-lg p-3 mb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-medium text-sm">{mesa.client}</div>
                          {mesa.oraOcupare && (
                            <div className="text-xs text-gray-500">Ocupată de la {mesa.oraOcupare}</div>
                          )}
                          {mesa.oraRezervare && (
                            <div className="text-xs text-gray-500">Rezervată pentru {mesa.oraRezervare}</div>
                          )}
                        </div>
                        {mesa.comanda && (
                          <Badge variant="outline" className="text-xs">
                            Comanda #{mesa.comanda}
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    {mesa.status === 'libera' && (
                      <>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleStatusChange(mesa.id, 'ocupata')}
                          className="flex-1"
                        >
                          <Users size={14} className="mr-1" />
                          Ocupă
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleStatusChange(mesa.id, 'rezervata')}
                          className="flex-1"
                        >
                          <Clock size={14} className="mr-1" />
                          Rezervă
                        </Button>
                      </>
                    )}
                    
                    {mesa.status === 'ocupata' && (
                      <>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="flex-1"
                        >
                          <Eye size={14} className="mr-1" />
                          Vezi comanda
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleStatusChange(mesa.id, 'libera')}
                          className="flex-1"
                        >
                          <CheckCircle size={14} className="mr-1" />
                          Eliberează
                        </Button>
                      </>
                    )}
                    
                    {mesa.status === 'rezervata' && (
                      <>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleStatusChange(mesa.id, 'ocupata')}
                          className="flex-1"
                        >
                          <Users size={14} className="mr-1" />
                          Confirmă
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleStatusChange(mesa.id, 'libera')}
                          className="flex-1"
                        >
                          Anulează
                        </Button>
                      </>
                    )}
                    
                    {mesa.status === 'curatenie' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleStatusChange(mesa.id, 'libera')}
                        className="flex-1"
                      >
                        <CheckCircle size={14} className="mr-1" />
                        Finalizează curățenie
                      </Button>
                    )}
                    
                    {user?.rol === 'manager' && (
                      <Button size="sm" variant="ghost">
                        <Edit size={14} />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MesePage;
