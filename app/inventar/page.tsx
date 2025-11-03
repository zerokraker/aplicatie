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
  Package, 
  AlertTriangle, 
  CheckCircle,
  Plus,
  Search,
  Archive,
  Edit
} from 'lucide-react';

interface Produs {
  id: number;
  nume: string;
  categorie: string;
  cantitate: number;
  unitateMasura: string;
  pretUnitar: number;
  status: 'disponibil' | 'scazut' | 'epuizat';
  dataExpirare?: string;
  arhivat: boolean;
  imagine?: string;
}

const InventarPage = () => {
  const { user } = useAuth();
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [showArchived, setShowArchived] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('toate');
  
  const [newProduct, setNewProduct] = useState({
    nume: '',
    categorie: '',
    cantitate: '',
    unitateMasura: '',
    pretUnitar: '',
    dataExpirare: '',
    imagine: ''
  });
  
  const [produse, setProduse] = useState<Produs[]>([
    {
      id: 1,
      nume: 'Coca Cola 0.5L',
      categorie: 'bauturi',
      cantitate: 24,
      unitateMasura: 'bucati',
      pretUnitar: 3.5,
      status: 'disponibil',
      arhivat: false,
      imagine: 'https://images.pexels.com/photos/50593/coca-cola-cold-drink-soft-drink-coke-50593.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: 2,
      nume: 'Cartofi',
      categorie: 'legume',
      cantitate: 5,
      unitateMasura: 'kg',
      pretUnitar: 2.0,
      status: 'scazut',
      arhivat: false,
      imagine: 'https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: 3,
      nume: 'Pâine',
      categorie: 'panificatie',
      cantitate: 0,
      unitateMasura: 'bucati',
      pretUnitar: 2.5,
      status: 'epuizat',
      dataExpirare: '2024-01-15',
      arhivat: false,
      imagine: 'https://images.pexels.com/photos/209206/pexels-photo-209206.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: 4,
      nume: 'Lapte',
      categorie: 'lactate',
      cantitate: 12,
      unitateMasura: 'litri',
      pretUnitar: 4.2,
      status: 'disponibil',
      dataExpirare: '2024-01-20',
      arhivat: false,
      imagine: 'https://images.pexels.com/photos/236010/pexels-photo-236010.jpeg?auto=compress&cs=tinysrgb&w=200'
    },
    {
      id: 5,
      nume: 'Produse arhivate',
      categorie: 'diverse',
      cantitate: 0,
      unitateMasura: 'bucati',
      pretUnitar: 0,
      status: 'epuizat',
      arhivat: true,
      imagine: undefined
    }
  ]);

  const categorii = ['toate', 'bauturi', 'legume', 'panificatie', 'lactate', 'carne', 'diverse'];

  const getStatusColor = (status: Produs['status']) => {
    switch (status) {
      case 'disponibil': return 'bg-green-100 text-green-800';
      case 'scazut': return 'bg-orange-100 text-orange-800';
      case 'epuizat': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: Produs['status']) => {
    switch (status) {
      case 'disponibil': return <CheckCircle size={16} />;
      case 'scazut': return <AlertTriangle size={16} />;
      case 'epuizat': return <AlertTriangle size={16} />;
      default: return null;
    }
  };

  const getStatusText = (status: Produs['status']) => {
    switch (status) {
      case 'disponibil': return 'Disponibil';
      case 'scazut': return 'Stoc scăzut';
      case 'epuizat': return 'Epuizat';
      default: return status;
    }
  };

  const handleAddProduct = () => {
    if (!newProduct.nume || !newProduct.categorie || !newProduct.cantitate || !newProduct.unitateMasura || !newProduct.pretUnitar) {
      alert('Vă rugăm să completați toate câmpurile obligatorii');
      return;
    }

    const cantitate = parseInt(newProduct.cantitate);
    const pretUnitar = parseFloat(newProduct.pretUnitar);

    const status: Produs['status'] = 
      cantitate === 0 ? 'epuizat' : 
      cantitate < 10 ? 'scazut' : 'disponibil';

    const produs: Produs = {
      id: Math.max(...produse.map(p => p.id)) + 1,
      nume: newProduct.nume,
      categorie: newProduct.categorie,
      cantitate,
      unitateMasura: newProduct.unitateMasura,
      pretUnitar,
      status,
      dataExpirare: newProduct.dataExpirare || undefined,
      arhivat: false,
      imagine: newProduct.imagine || undefined
    };

    setProduse(prev => [...prev, produs]);
    setNewProduct({ nume: '', categorie: '', cantitate: '', unitateMasura: '', pretUnitar: '', dataExpirare: '', imagine: '' });
    setIsAddProductOpen(false);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setNewProduct(prev => ({ ...prev, imagine: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleArchive = (productId: number) => {
    setProduse(prev => prev.map(produs => 
      produs.id === productId 
        ? { ...produs, arhivat: !produs.arhivat }
        : produs
    ));
  };

  const filteredProducts = produse.filter(produs => {
    const matchesArchive = showArchived ? produs.arhivat : !produs.arhivat;
    const matchesSearch = produs.nume.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'toate' || produs.categorie === selectedCategory;
    
    return matchesArchive && matchesSearch && matchesCategory;
  });

  const produseDisponibile = produse.filter(p => !p.arhivat && p.status === 'disponibil').length;
  const produseScazute = produse.filter(p => !p.arhivat && p.status === 'scazut').length;
  const produseEpuizate = produse.filter(p => !p.arhivat && p.status === 'epuizat').length;

  return (
    <div className="pb-20">
      <Header title="Inventar" />
      
      <div className="p-4">
        {/* Statistici */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-green-600">{produseDisponibile}</div>
              <div className="text-sm text-gray-600">Disponibile</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-orange-600">{produseScazute}</div>
              <div className="text-sm text-gray-600">Stoc scăzut</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-red-600">{produseEpuizate}</div>
              <div className="text-sm text-gray-600">Epuizate</div>
            </CardContent>
          </Card>
        </div>

        {/* Filtre și căutare */}
        <div className="space-y-4 mb-6">
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                placeholder="Caută produse..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Button
              variant={showArchived ? "default" : "outline"}
              onClick={() => setShowArchived(!showArchived)}
              size="sm"
            >
              <Archive size={16} className="mr-1" />
              {showArchived ? 'Activ' : 'Arhivă'}
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Toate categoriile" />
              </SelectTrigger>
              <SelectContent>
                {categorii.map((categorie) => (
                  <SelectItem key={categorie} value={categorie}>
                    {categorie.charAt(0).toUpperCase() + categorie.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Lista produse */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">
              {showArchived ? 'Produse arhivate' : 'Inventar activ'}
            </h2>
            {user?.permissions?.canEditInventory && !showArchived && (
              <Dialog open={isAddProductOpen} onOpenChange={setIsAddProductOpen}>
                <DialogTrigger asChild>
                  <Button size="sm">
                    <Plus size={16} className="mr-1" />
                    Adaugă produs
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[95vw] max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Adaugă Produs Nou</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="nume">Numele produsului *</Label>
                      <Input
                        id="nume"
                        value={newProduct.nume}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, nume: e.target.value }))}
                        placeholder="Ex: Coca Cola 0.5L"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="categorie">Categoria *</Label>
                      <Select
                        value={newProduct.categorie}
                        onValueChange={(value) => setNewProduct(prev => ({ ...prev, categorie: value }))}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selectează categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          {categorii.slice(1).map((categorie) => (
                            <SelectItem key={categorie} value={categorie}>
                              {categorie.charAt(0).toUpperCase() + categorie.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="grid gap-2">
                        <Label htmlFor="cantitate">Cantitate *</Label>
                        <Input
                          id="cantitate"
                          type="number"
                          value={newProduct.cantitate}
                          onChange={(e) => setNewProduct(prev => ({ ...prev, cantitate: e.target.value }))}
                          placeholder="0"
                          min="0"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="unitateMasura">Unitate *</Label>
                        <Select
                          value={newProduct.unitateMasura}
                          onValueChange={(value) => setNewProduct(prev => ({ ...prev, unitateMasura: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Unitate" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="bucati">Bucăți</SelectItem>
                            <SelectItem value="kg">Kg</SelectItem>
                            <SelectItem value="litri">Litri</SelectItem>
                            <SelectItem value="grame">Grame</SelectItem>
                            <SelectItem value="ml">ML</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="pretUnitar">Preț unitar (RON) *</Label>
                      <Input
                        id="pretUnitar"
                        type="number"
                        step="0.01"
                        value={newProduct.pretUnitar}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, pretUnitar: e.target.value }))}
                        placeholder="0.00"
                        min="0"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="dataExpirare">Data expirării (opțional)</Label>
                      <Input
                        id="dataExpirare"
                        type="date"
                        value={newProduct.dataExpirare}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, dataExpirare: e.target.value }))}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="imagine">Imagine produs (opțional)</Label>
                      <div className="space-y-2">
                        <Input
                          id="imagine"
                          value={newProduct.imagine}
                          onChange={(e) => setNewProduct(prev => ({ ...prev, imagine: e.target.value }))}
                          placeholder="URL imagine sau încarcă fișier"
                        />
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-500">sau</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="imageUpload"
                          />
                          <Button 
                            type="button"
                            variant="outline" 
                            size="sm"
                            onClick={() => document.getElementById('imageUpload')?.click()}
                          >
                            📸 Încarcă imagine
                          </Button>
                        </div>
                        {newProduct.imagine && (
                          <div className="mt-2">
                            <img 
                              src={newProduct.imagine} 
                              alt="Preview" 
                              className="w-20 h-20 object-cover rounded border"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsAddProductOpen(false)}>
                      Anulează
                    </Button>
                    <Button onClick={handleAddProduct}>
                      Adaugă Produs
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>

          <div className="grid gap-4">
            {filteredProducts.map((produs) => (
              <Card key={produs.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center overflow-hidden">
                        {produs.imagine ? (
                          <img 
                            src={produs.imagine} 
                            alt={produs.nume}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Package className="text-blue-600" size={20} />
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{produs.nume}</div>
                        <div className="text-sm text-gray-500 capitalize">{produs.categorie}</div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(produs.status)}>
                      {getStatusIcon(produs.status)}
                      <span className="ml-1">{getStatusText(produs.status)}</span>
                    </Badge>
                  </div>

                  <div className="bg-gray-50 rounded-lg p-3 mb-3">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Cantitate:</span>
                        <div className="font-medium">{produs.cantitate} {produs.unitateMasura}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Preț unitar:</span>
                        <div className="font-medium">{produs.pretUnitar.toFixed(2)} RON</div>
                      </div>
                      {produs.dataExpirare && (
                        <div className="col-span-2">
                          <span className="text-gray-500">Expiră:</span>
                          <div className="font-medium">{produs.dataExpirare}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {user?.rol === 'manager' && (
                      <>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => toggleArchive(produs.id)}
                          className="flex-1"
                        >
                          <Archive size={14} className="mr-1" />
                          {produs.arhivat ? 'Restaurează' : 'Arhivează'}
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Edit size={14} />
                        </Button>
                      </>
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

export default InventarPage;
