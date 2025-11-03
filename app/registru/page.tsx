"use client";

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/layout/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign,
  Plus,
  Receipt,
  CreditCard,
  Wallet,
  UtensilsCrossed
} from 'lucide-react';

interface Tranzactie {
  id: number;
  tip: 'venit' | 'cheltuiala';
  suma: number;
  descriere: string;
  categorie: string;
  metodaPlata: 'numerar' | 'card' | 'transfer';
  data: string;
  ora: string;
  utilizator: string;
  poza?: string;
  necesitaPoza?: boolean;
}

interface IncasareMasa {
  id: number;
  numarMasa: number;
  suma: number;
  metodaPlata: 'numerar' | 'card' | 'transfer';
  data: string;
  ora: string;
  utilizator: string;
  comanda: number;
}

const RegistruPage = () => {
  const { user } = useAuth();
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);
  const [isAddTableIncomeOpen, setIsAddTableIncomeOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterType, setFilterType] = useState('toate');
  const [showTableIncome, setShowTableIncome] = useState(false);
  
  const [newTransaction, setNewTransaction] = useState({
    tip: 'venit',
    suma: '',
    descriere: '',
    categorie: '',
    metodaPlata: 'numerar',
    necesitaPoza: false,
    poza: ''
  });

  const [newTableIncome, setNewTableIncome] = useState({
    numarMasa: '',
    suma: '',
    metodaPlata: 'numerar',
    comanda: ''
  });
  
  const [tranzactii, setTranzactii] = useState<Tranzactie[]>([
    {
      id: 1,
      tip: 'venit',
      suma: 125.50,
      descriere: 'Comanda #1234 - Masa 3',
      categorie: 'vanzari',
      metodaPlata: 'card',
      data: new Date().toISOString().split('T')[0],
      ora: '14:30',
      utilizator: 'Maria Popescu'
    },
    {
      id: 2,
      tip: 'venit',
      suma: 89.00,
      descriere: 'Comanda #1235 - Masa 1',
      categorie: 'vanzari',
      metodaPlata: 'numerar',
      data: new Date().toISOString().split('T')[0],
      ora: '15:15',
      utilizator: 'Ion Marinescu'
    },
    {
      id: 3,
      tip: 'cheltuiala',
      suma: 45.00,
      descriere: 'Aprovizionare legume',
      categorie: 'aprovizionare',
      metodaPlata: 'transfer',
      data: new Date().toISOString().split('T')[0],
      ora: '10:00',
      utilizator: 'Manager'
    },
    {
      id: 4,
      tip: 'venit',
      suma: 67.25,
      descriere: 'Comanda #1236 - Masa 5',
      categorie: 'vanzari',
      metodaPlata: 'card',
      data: new Date().toISOString().split('T')[0],
      ora: '16:45',
      utilizator: 'Ana Ionescu'
    }
  ]);

  const [incasariMese, setIncasariMese] = useState<IncasareMasa[]>([
    {
      id: 1,
      numarMasa: 3,
      suma: 125.50,
      metodaPlata: 'card',
      data: new Date().toISOString().split('T')[0],
      ora: '14:30',
      utilizator: 'Maria Popescu',
      comanda: 1234
    },
    {
      id: 2,
      numarMasa: 1,
      suma: 89.00,
      metodaPlata: 'numerar',
      data: new Date().toISOString().split('T')[0],
      ora: '15:15',
      utilizator: 'Ion Marinescu',
      comanda: 1235
    }
  ]);

  const categoriiVenit = ['vanzari', 'tips', 'diverse'];
  const categoriiCheltuiala = ['aprovizionare', 'utilitati', 'salarii', 'reparatii', 'diverse'];

  const getTipColor = (tip: Tranzactie['tip']) => {
    return tip === 'venit' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getTipIcon = (tip: Tranzactie['tip']) => {
    return tip === 'venit' ? <TrendingUp size={16} /> : <TrendingDown size={16} />;
  };

  const getMetodaIcon = (metoda: Tranzactie['metodaPlata']) => {
    switch (metoda) {
      case 'numerar': return <Wallet size={16} />;
      case 'card': return <CreditCard size={16} />;
      case 'transfer': return <DollarSign size={16} />;
      default: return null;
    }
  };

  const handleAddTransaction = () => {
    if (!newTransaction.suma || !newTransaction.descriere || !newTransaction.categorie) {
      alert('Vă rugăm să completați toate câmpurile obligatorii');
      return;
    }

    const suma = parseFloat(newTransaction.suma);
    if (isNaN(suma) || suma <= 0) {
      alert('Suma trebuie să fie un număr pozitiv');
      return;
    }

    const tranzactie: Tranzactie = {
      id: Math.max(...tranzactii.map(t => t.id), 0) + 1,
      tip: newTransaction.tip as Tranzactie['tip'],
      suma,
      descriere: newTransaction.descriere,
      categorie: newTransaction.categorie,
      metodaPlata: newTransaction.metodaPlata as Tranzactie['metodaPlata'],
      data: selectedDate,
      ora: new Date().toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' }),
      utilizator: user?.nume || 'Utilizator',
      necesitaPoza: newTransaction.necesitaPoza,
      poza: newTransaction.poza || undefined
    };

    setTranzactii(prev => [tranzactie, ...prev]);
    setNewTransaction({ tip: 'venit', suma: '', descriere: '', categorie: '', metodaPlata: 'numerar', necesitaPoza: false, poza: '' });
    setIsAddTransactionOpen(false);
  };

  const handleAddTableIncome = () => {
    if (!newTableIncome.numarMasa || !newTableIncome.suma || !newTableIncome.comanda) {
      alert('Vă rugăm să completați toate câmpurile obligatorii');
      return;
    }

    const suma = parseFloat(newTableIncome.suma);
    if (isNaN(suma) || suma <= 0) {
      alert('Suma trebuie să fie un număr pozitiv');
      return;
    }

    const incasare: IncasareMasa = {
      id: Math.max(...incasariMese.map(i => i.id), 0) + 1,
      numarMasa: parseInt(newTableIncome.numarMasa),
      suma,
      metodaPlata: newTableIncome.metodaPlata as IncasareMasa['metodaPlata'],
      data: selectedDate,
      ora: new Date().toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' }),
      utilizator: user?.nume || 'Utilizator',
      comanda: parseInt(newTableIncome.comanda)
    };

    setIncasariMese(prev => [incasare, ...prev]);
    setNewTableIncome({ numarMasa: '', suma: '', metodaPlata: 'numerar', comanda: '' });
    setIsAddTableIncomeOpen(false);
  };

  const filteredTransactions = tranzactii.filter(tranzactie => {
    const matchesDate = tranzactie.data === selectedDate;
    const matchesType = filterType === 'toate' || tranzactie.tip === filterType;
    return matchesDate && matchesType;
  });

  const filteredTableIncome = incasariMese.filter(incasare => incasare.data === selectedDate);

  const totalVenituri = filteredTransactions
    .filter(t => t.tip === 'venit')
    .reduce((sum, t) => sum + t.suma, 0);

  const totalIncasariMese = filteredTableIncome.reduce((sum, i) => sum + i.suma, 0);

  const totalCheltuieli = filteredTransactions
    .filter(t => t.tip === 'cheltuiala')
    .reduce((sum, t) => sum + t.suma, 0);

  const balanta = totalVenituri + (showTableIncome ? totalIncasariMese : 0) - totalCheltuieli;

  return (
    <div className="pb-20">
      <Header title="Registru de Casă" />
      {/* … restul fișierului tău rămâne neschimbat … */}
    </div>
  );
};

export default RegistruPage;
