"use client";

import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { UtensilsCrossed } from 'lucide-react';
import { useRouter } from 'next/navigation';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await login(email, password);
      router.push('/dashboard');
    } catch (err) {
      setError('Credențiale invalide');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 mobile-safe-area">
      <Card className="w-full max-w-md mx-4">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-4">
            <UtensilsCrossed className="text-white" size={24} />
          </div>
          <CardTitle className="text-2xl">Restaurant Management</CardTitle>
          <CardDescription>
            Conectați-vă pentru a accesa aplicația
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="manager@restaurant.com"
                className="text-base prevent-zoom"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Parolă</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="text-base prevent-zoom"
                required
              />
            </div>
            {error && (
              <p className="text-sm text-red-600">{error}</p>
            )}
            <Button 
              type="submit" 
              className="w-full touch-manipulation min-h-[44px]" 
              disabled={loading}
            >
              {loading ? 'Se conectează...' : 'Conectare'}
            </Button>
          </form>
          
          <div className="mt-6 text-xs sm:text-sm text-gray-500">
            <p className="font-medium mb-2">Conturi demo:</p>
            <div className="space-y-1 max-h-32 overflow-y-auto">
              <p><strong>Super Admin:</strong> superadmin@restaurant.com / superadmin123</p>
              <p><strong>Manager:</strong> manager@restaurant.com / manager123</p>
              <p><strong>Contabil:</strong> contabil@restaurant.com / contabil123</p>
              <p><strong>Angajat:</strong> angajat@restaurant.com / angajat123</p>
              <p><strong>Chef:</strong> chef@restaurant.com / chef123</p>
              <p><strong>Ospătar:</strong> ospatar@restaurant.com / ospatar123</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
