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
  Clock, 
  CheckCircle, 
  AlertCircle,
  Plus,
  Calendar,
  User,
  Timer
} from 'lucide-react';

interface PontajEntry {
  id: number;
  angajatId: string;
  numeAngajat: string;
  data: string;
  oraIntrare: string;
  oraIesire?: string;
  oreLucrate?: number;
  status: 'activ' | 'finalizat' | 'absent';
  observatii?: string;
}

const PontajPage = () => {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isAddEntryOpen, setIsAddEntryOpen] = useState(false);
  
  const [newEntry, setNewEntry] = useState({
    angajatId: '',
    numeAngajat: '',
    oraIntrare: '',
    oraIesire: '',
    observatii: ''
  });
  
  const [pontajEntries, setPontajEntries] = useState<PontajEntry[]>([
    {
      id: 1,
      angajatId: '1',
      numeAngajat: 'Maria Popescu',
      data: new Date().toISOString().split('T')[0],
      oraIntrare: '08:00',
      oraIesire: '16:00',
      oreLucrate: 8,
      status: 'finalizat'
    },
    {
      id: 2,
      angajatId: '2',
      numeAngajat: 'Ion Marinescu',
      data: new Date().toISOString().split('T')[0],
      oraIntrare: '09:00',
      status: 'activ'
    },
    {
      id: 3,
      angajatId: '3',
      numeAngajat: 'Ana Ionescu',
      data: new Date().toISOString().split('T')[0],
      oraIntrare: '08:30',
      oraIesire: '17:00',
      oreLucrate: 8.5,
      status: 'finalizat'
    }
  ]);

  const getStatusColor = (status: PontajEntry['status']) => {
    switch (status) {
      case 'activ': return 'bg-green-100 text-green-800';
      case 'finalizat': return 'bg-blue-100 text-blue-800';
      case 'absent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: PontajEntry['status']) => {
    switch (status) {
      case 'activ': return <Timer size={16} />;
      case 'finalizat': return <CheckCircle size={16} />;
      case 'absent': return <AlertCircle size={16} />;
      default: return null;
    }
  };

  const getStatusText = (status: PontajEntry['status']) => {
    switch (status) {
      case 'activ': return 'Activ';
      case 'finalizat': return 'Finalizat';
      case 'absent': return 'Absent';
      default: return status;
    }
  };

  const handleAddEntry = () => {
    if (!newEntry.angajatId || !newEntry.numeAngajat || !newEntry.oraIntrare) {
      alert('Vă rugăm să completați toate câmpurile obligatorii');
      return;
    }

    let oreLucrate = undefined;
    let status: PontajEntry['status'] = 'activ';

    if (newEntry.oraIesire) {
      const intrare = new Date(`2000-01-01T${newEntry.oraIntrare}`);
      const iesire = new Date(`2000-01-01T${newEntry.oraIesire}`);
      oreLucrate = (iesire.getTime() - intrare.getTime()) / (1000 * 60 * 60);
      status = 'finalizat';
    }

    const entry: PontajEntry = {
      id: Math.max(...pontajEntries.map(p => p.id)) + 1,
      angajatId: newEntry.angajatId,
      numeAngajat: newEntry.numeAngajat,
      data: selectedDate,
      oraIntrare: newEntry.oraIntrare,
      oraIesire: newEntry.oraIesire || undefined,
      oreLucrate,
      status,
      observatii: newEntry.observatii || undefined
    };

    setPontajEntries(prev => [...prev, entry]);
    setNewEntry({ angajatId: '', numeAngajat: '', oraIntrare: '', oraIesire: '', observatii: '' });
    setIsAddEntryOpen(false);
  };

  const markExit = (entryId: number) => {
    const currentTime = new Date().toLocaleTimeString('ro-RO', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });

    setPontajEntries(prev => prev.map(entry => {
      if (entry.id === entryId && entry.status === 'activ') {
        const intrare = new Date(`2000-01-01T${entry.oraIntrare}`);
        const iesire = new Date(`2000-01-01T${currentTime}`);
        const oreLucrate = (iesire.getTime() - intrare.getTime()) / (1000 * 60 * 60);

        return {
          ...entry,
          oraIesire: currentTime,
          oreLucrate: Math.round(oreLucrate * 100) / 100,
          status: 'finalizat' as const
        };
      }
      return entry;
    }));
  };

  const filteredEntries = pontajEntries.filter(entry => entry.data === selectedDate);
  const angajatiActivi = filteredEntries.filter(e => e.status === 'activ').length;
  const angajatiFinalizati = filteredEntries.filter(e => e.status === 'finalizat').length;
  const totalOreLucrate = filteredEntries
    .filter(e => e.oreLucrate)
    .reduce((sum, e) => sum + (e.oreLucrate || 0), 0);

  return (
    <div className="pb-20">
      <Header title="Pontaj" />
      
      <div className="p-4">
        {/* Selector dată */}
        <div className="mb-6">
          <Label htmlFor="selectedDate">Selectează data</Label>
          <Input
            id="selectedDate"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="mt-1"
          />
        </div>

        {/* Statistici */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{angajatiActivi}</div>
              <div className="text-sm text-gray-600">Activi</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-600">{angajatiFinalizati}</div>
              <div className="text-sm text-gray-600">Finalizați</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{totalOreLucrate.toFixed(1)}h</div>
              <div className="text-sm text-gray-600">Total ore</div>
            </CardContent>
          </Card>
        </div>

        {/* Lista pontaj */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">
              Pontaj pentru {new Date(selectedDate).toLocaleDateString('ro-RO')}
            </h2>
            {user?.rol === 'manager' && user?.permissions.canViewAllTasks && (
              <Dialog open={isAddEntryOpen} onOpenChange={setIsAddEntryOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus size={16} className="mr-1" />
                    Adaugă intrare
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[95vw] max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Adaugă Intrare Pontaj</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="angajatId">ID Angajat *</Label>
                      <Input
                        id="angajatId"
                        value={newEntry.angajatId}
                        onChange={(e) => setNewEntry(prev => ({ ...prev, angajatId: e.target.value }))}
                        placeholder="Ex: 001"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="numeAngajat">Numele angajatului *</Label>
                      <Input
                        id="numeAngajat"
                        value={newEntry.numeAngajat}
                        onChange={(e) => setNewEntry(prev => ({ ...prev, numeAngajat: e.target.value }))}
                        placeholder="Ex: Maria Popescu"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="grid gap-2">
                        <Label htmlFor="oraIntrare">Ora intrare *</Label>
                        <Input
                          id="oraIntrare"
                          type="time"
                          value={newEntry.oraIntrare}
                          onChange={(e) => setNewEntry(prev => ({ ...prev, oraIntrare: e.target.value }))}
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="oraIesire">Ora ieșire</Label>
                        <Input
                          id="oraIesire"
                          type="time"
                          value={newEntry.oraIesire}
                          onChange={(e) => setNewEntry(prev => ({ ...prev, oraIesire: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="observatii">Observații</Label>
                      <Input
                        id="observatii"
                        value={newEntry.observatii}
                        onChange={(e) => setNewEntry(prev => ({ ...prev, observatii: e.target.value }))}
                        placeholder="Observații opționale"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddEntryOpen(false)}>
                      Anulează
                    </Button>
                    <Button onClick={handleAddEntry}>
                      Adaugă Intrare
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>

          <div className="grid gap-4">
            {filteredEntries.map((entry) => (
              <Card key={entry.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <User className="text-blue-600" size={20} />
                      </div>
                      <div>
                        <div className="font-medium">{entry.numeAngajat}</div>
                        <div className="text-sm text-gray-500">ID: {entry.angajatId}</div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(entry.status)}>
                      {getStatusIcon(entry.status)}
                      <span className="ml-1">{getStatusText(entry.status)}</span>
                    </Badge>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Intrare:</span>
                        <div className="font-medium">{entry.oraIntrare}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Ieșire:</span>
                        <div className="font-medium">{entry.oraIesire || '-'}</div>
                      </div>
                      {entry.oreLucrate && (
                        <div className="col-span-2">
                          <span className="text-gray-500">Ore lucrate:</span>
                          <div className="font-medium">{entry.oreLucrate}h</div>
                        </div>
                      )}
                      {entry.observatii && (
                        <div className="col-span-2">
                          <span className="text-gray-500">Observații:</span>
                          <div className="font-medium">{entry.observatii}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {entry.status === 'activ' && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => markExit(entry.id)}
                        className="flex-1"
                      >
                        <Clock size={14} className="mr-1" />
                        Marchează ieșirea
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredEntries.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <Calendar className="mx-auto mb-4 text-gray-400" size={48} />
                <p className="text-gray-500">Nu există intrări pentru această dată</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default PontajPage;
