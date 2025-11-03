"use client";

import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Plus,
  Receipt,
  CreditCard,
  Wallet,
  UtensilsCrossed,
  Trash2,
} from 'lucide-react';

interface Tranzactie {
  id: number;
  tip: 'venit' | 'cheltuiala';
  suma: number;
  descriere: string;
  categorie: string;
  metodaPlata: 'numerar' | 'card' | 'transfer';
  data: string; // YYYY-MM-DD
  ora: string;
  utilizator: string;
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

  const today = new Date().toISOString().split('T')[0];

  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);
  const [isAddTableIncomeOpen, setIsAddTableIncomeOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(today);
  const [filterType, setFilterType] = useState<'toate' | 'venit' | 'cheltuiala'>('toate');
  const [showTableIncome, setShowTableIncome] = useState(false);
  const [loading, setLoading] = useState(true);

  const [newTransaction, setNewTransaction] = useState({
    tip: 'venit',
    suma: '',
    descriere: '',
    categorie: '',
    metodaPlata: 'numerar',
  });

  const [newTableIncome, setNewTableIncome] = useState({
    numarMasa: '',
    suma: '',
    metodaPlata: 'numerar',
    comanda: '',
  });

  const [tranzactii, setTranzactii] = useState<Tranzactie[]>([]);
  const [incasariMese, setIncasariMese] = useState<IncasareMasa[]>([]);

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
      case 'numerar':
        return <Wallet size={16} />;
      case 'card':
        return <CreditCard size={16} />;
      case 'transfer':
        return <DollarSign size={16} />;
      default:
        return null;
    }
  };

  // 🔄 Încarcă tranzacțiile din DB
  useEffect(() => {
    const loadRegistru = async () => {
      try {
        const res = await fetch('/api/registru');
        if (!res.ok) {
          console.error('Eroare la încărcarea registrului');
          return;
        }
        const data = await res.json();
        const mapped: Tranzactie[] = data.map((entry: any) => ({
          id: entry.id,
          tip: entry.tip === 'cheltuiala' ? 'cheltuiala' : 'venit',
          suma: entry.suma,
          descriere: entry.descriere ?? '',
          categorie: entry.categorie ?? '',
          metodaPlata:
            (entry.metodaPlata as Tranzactie['metodaPlata']) ?? 'numerar',
          data: entry.data, // deja în format YYYY-MM-DD
          ora: entry.createdAt
            ? new Date(entry.createdAt).toLocaleTimeString('ro-RO', {
                hour: '2-digit',
                minute: '2-digit',
              })
            : '',
          utilizator: entry.operator ?? 'Nespecificat',
        }));

        setTranzactii(mapped);
      } catch (err) {
        console.error('Eroare la încărcarea registrului', err);
      } finally {
        setLoading(false);
      }
    };

    loadRegistru();
  }, []);

  const handleAddTransaction = async () => {
    if (!newTransaction.suma || !newTransaction.descriere || !newTransaction.categorie) {
      alert('Vă rugăm să completați toate câmpurile obligatorii');
      return;
    }

    const sumaNum = parseFloat(newTransaction.suma.replace(',', '.'));
    if (isNaN(sumaNum) || sumaNum <= 0) {
      alert('Suma trebuie să fie un număr pozitiv');
      return;
    }

    try {
      const res = await fetch('/api/registru', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: selectedDate,
          tip: newTransaction.tip,
          categorie: newTransaction.categorie,
          descriere: newTransaction.descriere,
          suma: newTransaction.suma,
          metodaPlata: newTransaction.metodaPlata,
          operator: user?.nume || 'Utilizator',
        }),
      });

      if (!res.ok) {
        alert('Eroare la salvarea în registru');
        return;
      }

      const saved = await res.json();
      const tranzactieNoua: Tranzactie = {
        id: saved.id,
        tip: saved.tip === 'cheltuiala' ? 'cheltuiala' : 'venit',
        suma: saved.suma,
        descriere: saved.descriere ?? '',
        categorie: saved.categorie ?? '',
        metodaPlata:
          (saved.metodaPlata as Tranzactie['metodaPlata']) ?? 'numerar',
        data: saved.data,
        ora: saved.createdAt
          ? new Date(saved.createdAt).toLocaleTimeString('ro-RO', {
              hour: '2-digit',
              minute: '2-digit',
            })
          : '',
        utilizator: saved.operator ?? 'Nespecificat',
      };

      setTranzactii((prev) => [tranzactieNoua, ...prev]);
      setNewTransaction({
        tip: 'venit',
        suma: '',
        descriere: '',
        categorie: '',
        metodaPlata: 'numerar',
      });
      setIsAddTransactionOpen(false);
    } catch (err) {
      console.error('Eroare la salvare', err);
      alert('Eroare la salvarea în registru');
    }
  };

  const handleDeleteTransaction = async (id: number) => {
    if (!confirm('Sigur vrei să ștergi această înregistrare din registru?')) return;

    try {
      const res = await fetch(`/api/registru?id=${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        alert('Nu am putut șterge înregistrarea');
        return;
      }

      setTranzactii((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error('Eroare la ștergere', err);
      alert('Nu am putut șterge înregistrarea');
    }
  };

  const handleAddTableIncome = () => {
    if (!newTableIncome.numarMasa || !newTableIncome.suma || !newTableIncome.comanda) {
      alert('Vă rugăm să completați toate câmpurile obligatorii');
      return;
    }

    const sumaNum = parseFloat(newTableIncome.suma.replace(',', '.'));
    if (isNaN(sumaNum) || sumaNum <= 0) {
      alert('Suma trebuie să fie un număr pozitiv');
      return;
    }

    const incasare: IncasareMasa = {
      id: Math.max(...incasariMese.map((i) => i.id), 0) + 1,
      numarMasa: parseInt(newTableIncome.numarMasa),
      suma: sumaNum,
      metodaPlata: newTableIncome.metodaPlata as IncasareMasa['metodaPlata'],
      data: selectedDate,
      ora: new Date().toLocaleTimeString('ro-RO', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      utilizator: user?.nume || 'Utilizator',
      comanda: parseInt(newTableIncome.comanda),
    };

    setIncasariMese((prev) => [incasare, ...prev]);
    setNewTableIncome({
      numarMasa: '',
      suma: '',
      metodaPlata: 'numerar',
      comanda: '',
    });
    setIsAddTableIncomeOpen(false);
  };

  const filteredTransactions = tranzactii.filter((tranzactie) => {
    const matchesDate = tranzactie.data === selectedDate;
    const matchesType =
      filterType === 'toate' || tranzactie.tip === filterType;
    return matchesDate && matchesType;
  });

  const filteredTableIncome = incasariMese.filter(
    (incasare) => incasare.data === selectedDate
  );

  const totalVenituri = filteredTransactions
    .filter((t) => t.tip === 'venit')
    .reduce((sum, t) => sum + t.suma, 0);

  const totalIncasariMese = filteredTableIncome.reduce(
    (sum, i) => sum + i.suma,
    0
  );

  const totalCheltuieli = filteredTransactions
    .filter((t) => t.tip === 'cheltuiala')
    .reduce((sum, t) => sum + t.suma, 0);

  const balanta =
    totalVenituri + (showTableIncome ? totalIncasariMese : 0) - totalCheltuieli;

  const formatCurrency = (value: number) =>
    value.toLocaleString('ro-RO', {
      style: 'currency',
      currency: 'RON',
      minimumFractionDigits: 2,
    });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 pb-20">
      <Header title="Registru de Casă" />

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* Statistici top */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm text-green-700">
                <TrendingUp className="text-green-500" size={18} />
                Venituri (tranzacții)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(totalVenituri)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm text-red-700">
                <TrendingDown className="text-red-500" size={18} />
                Cheltuieli
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {formatCurrency(totalCheltuieli)}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 text-sm">
                <Receipt size={18} />
                Balanță {showTableIncome ? '+ mese' : ''}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${
                  balanta >= 0 ? 'text-emerald-600' : 'text-red-600'
                }`}
              >
                {formatCurrency(balanta)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filtre + butoane */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <div>
              <Label htmlFor="data">Data</Label>
              <Input
                id="data"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>

            <div>
              <Label>Tip tranzacție</Label>
              <Select
                value={filterType}
                onValueChange={(value) =>
                  setFilterType(value as 'toate' | 'venit' | 'cheltuiala')
                }
              >
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Tip" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="toate">Toate</SelectItem>
                  <SelectItem value="venit">Venituri</SelectItem>
                  <SelectItem value="cheltuiala">Cheltuieli</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>&nbsp;</Label>
              <Button
                variant={showTableIncome ? 'default' : 'outline'}
                className="w-full flex items-center gap-2"
                onClick={() => setShowTableIncome((prev) => !prev)}
              >
                <UtensilsCrossed size={16} />
                {showTableIncome ? 'Ascunde mese' : 'Include mese în balanță'}
              </Button>
            </div>
          </div>

          <div className="flex gap-2">
            <Dialog
              open={isAddTableIncomeOpen}
              onOpenChange={setIsAddTableIncomeOpen}
            >
              <DialogTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                  <UtensilsCrossed size={16} />
                  Încasare masă
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Adaugă încasare masă</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="numarMasa">Număr masă</Label>
                      <Input
                        id="numarMasa"
                        value={newTableIncome.numarMasa}
                        onChange={(e) =>
                          setNewTableIncome((prev) => ({
                            ...prev,
                            numarMasa: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="comanda">Nr. comandă</Label>
                      <Input
                        id="comanda"
                        value={newTableIncome.comanda}
                        onChange={(e) =>
                          setNewTableIncome((prev) => ({
                            ...prev,
                            comanda: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="sumaMasa">Sumă (RON)</Label>
                      <Input
                        id="sumaMasa"
                        value={newTableIncome.suma}
                        onChange={(e) =>
                          setNewTableIncome((prev) => ({
                            ...prev,
                            suma: e.target.value,
                          }))
                        }
                      />
                    </div>
                    <div>
                      <Label>Metodă plată</Label>
                      <Select
                        value={newTableIncome.metodaPlata}
                        onValueChange={(value) =>
                          setNewTableIncome((prev) => ({
                            ...prev,
                            metodaPlata: value,
                          }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Metodă" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="numerar">Numerar</SelectItem>
                          <SelectItem value="card">Card</SelectItem>
                          <SelectItem value="transfer">Transfer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setIsAddTableIncomeOpen(false)}
                    >
                      Anulează
                    </Button>
                    <Button onClick={handleAddTableIncome}>Salvează</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog
              open={isAddTransactionOpen}
              onOpenChange={setIsAddTransactionOpen}
            >
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus size={16} />
                  Adaugă tranzacție
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Adaugă tranzacție în registru</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Tip</Label>
                      <Select
                        value={newTransaction.tip}
                        onValueChange={(value) =>
                          setNewTransaction((prev) => ({
                            ...prev,
                            tip: value,
                          }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Tip" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="venit">Venit</SelectItem>
                          <SelectItem value="cheltuiala">Cheltuială</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="suma">Sumă (RON)</Label>
                      <Input
                        id="suma"
                        value={newTransaction.suma}
                        onChange={(e) =>
                          setNewTransaction((prev) => ({
                            ...prev,
                            suma: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label>Categorie</Label>
                      <Select
                        value={newTransaction.categorie}
                        onValueChange={(value) =>
                          setNewTransaction((prev) => ({
                            ...prev,
                            categorie: value,
                          }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Categorie" />
                        </SelectTrigger>
                        <SelectContent>
                          {(newTransaction.tip === 'venit'
                            ? categoriiVenit
                            : categoriiCheltuiala
                          ).map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Metodă plată</Label>
                      <Select
                        value={newTransaction.metodaPlata}
                        onValueChange={(value) =>
                          setNewTransaction((prev) => ({
                            ...prev,
                            metodaPlata: value,
                          }))
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Metodă" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="numerar">Numerar</SelectItem>
                          <SelectItem value="card">Card</SelectItem>
                          <SelectItem value="transfer">Transfer</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="descriere">Descriere</Label>
                    <Input
                      id="descriere"
                      value={newTransaction.descriere}
                      onChange={(e) =>
                        setNewTransaction((prev) => ({
                          ...prev,
                          descriere: e.target.value,
                        }))
                      }
                      placeholder="Ex: Comanda #1234 - Masa 3"
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setIsAddTransactionOpen(false)}
                    >
                      Anulează
                    </Button>
                    <Button onClick={handleAddTransaction}>Salvează</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Lista tranzacții */}
        <Card>
          <CardHeader>
            <CardTitle>
              Tranzacții pentru data {selectedDate}
              {filterType !== 'toate' && ` (${filterType})`}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-sm text-gray-500">Se încarcă...</p>
            ) : filteredTransactions.length === 0 ? (
              <p className="text-sm text-gray-500">
                Nu există tranzacții pentru criteriile selectate.
              </p>
            ) : (
              <div className="space-y-3">
                {filteredTransactions.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b pb-3 last:border-b-0"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <Badge className={getTipColor(t.tip)}>
                          {getTipIcon(t.tip)}
                          <span className="ml-1 capitalize">{t.tip}</span>
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {t.categorie}
                        </Badge>
                      </div>
                      <div className="text-sm font-medium flex items-center gap-2">
                        {getMetodaIcon(t.metodaPlata)}
                        <span>{t.descriere}</span>
                      </div>
                      <div className="text-xs text-gray-500 flex flex-wrap gap-3">
                        <span>
                          Data: {t.data} {t.ora && `ora ${t.ora}`}
                        </span>
                        <span>Metodă: {t.metodaPlata}</span>
                        <span>Utilizator: {t.utilizator}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div
                        className={`text-lg font-semibold ${
                          t.tip === 'venit' ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {formatCurrency(t.suma)}
                      </div>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleDeleteTransaction(t.id)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Încasări pe mese */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UtensilsCrossed size={18} />
              Încasări pe mese pentru {selectedDate}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {filteredTableIncome.length === 0 ? (
              <p className="text-sm text-gray-500">
                Nu există încasări pe mese pentru această dată.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm border border-slate-200">
                  <thead className="bg-slate-100">
                    <tr>
                      <th className="px-3 py-2 border-b text-left">Masă</th>
                      <th className="px-3 py-2 border-b text-left">
                        Nr. comandă
                      </th>
                      <th className="px-3 py-2 border-b text-left">Metodă</th>
                      <th className="px-3 py-2 border-b text-left">
                        Utilizator
                      </th>
                      <th className="px-3 py-2 border-b text-left">Ora</th>
                      <th className="px-3 py-2 border-b text-right">Sumă</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTableIncome.map((i) => (
                      <tr key={i.id} className="hover:bg-slate-50">
                        <td className="px-3 py-2 border-b">{i.numarMasa}</td>
                        <td className="px-3 py-2 border-b">{i.comanda}</td>
                        <td className="px-3 py-2 border-b">
                          {i.metodaPlata}
                        </td>
                        <td className="px-3 py-2 border-b">
                          {i.utilizator}
                        </td>
                        <td className="px-3 py-2 border-b">{i.ora}</td>
                        <td className="px-3 py-2 border-b text-right">
                          {formatCurrency(i.suma)}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-slate-50 font-semibold">
                      <td
                        className="px-3 py-2 border-b text-right"
                        colSpan={5}
                      >
                        Total
                      </td>
                      <td className="px-3 py-2 border-b text-right">
                        {formatCurrency(totalIncasariMese)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegistruPage;
