"use client";

import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/layout/Header';
import StatsCard from '@/components/ui/stats-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Receipt, 
  Users, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Package,
  UtensilsCrossed
} from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAuth();

  const getManagerStats = () => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <StatsCard
        title="Venituri Astăzi"
        value="2,450 RON"
        icon={Receipt}
        trend={{ value: "12%", isPositive: true }}
        color="green"
      />
      <StatsCard
        title="Comenzi Active"
        value={15}
        icon={UtensilsCrossed}
        color="blue"
      />
      <StatsCard
        title="Angajați Prezenți"
        value={8}
        icon={Users}
        color="purple"
      />
      <StatsCard
        title="Mese Ocupate"
        value="12/20"
        icon={Clock}
        color="orange"
      />
    </div>
  );

  const getAngajatStats = () => (
    <div className="grid grid-cols-2 gap-4 mb-6">
      <StatsCard
        title="Taskuri Active"
        value={3}
        icon={CheckCircle}
        color="blue"
      />
      <StatsCard
        title="Comenzi Servite"
        value={12}
        icon={Receipt}
        trend={{ value: "5", isPositive: true }}
        color="green"
      />
    </div>
  );

  const getContabilStats = () => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
      <StatsCard
        title="Venituri Luna"
        value="45,230 RON"
        icon={TrendingUp}
        trend={{ value: "8%", isPositive: true }}
        color="green"
      />
      <StatsCard
        title="Cheltuieli"
        value="12,450 RON"
        icon={Receipt}
        color="red"
      />
      <StatsCard
        title="Factură de Plătit"
        value={5}
        icon={AlertTriangle}
        color="orange"
      />
    </div>
  );

  return (
    <div className="pb-20 mobile-safe-area">
      <Header title="Dashboard" />
      
      <div className="p-4">
        <div className="mb-6">
          {user?.rol === 'manager' && getManagerStats()}
          {user?.rol === 'angajat' && getAngajatStats()}
          {user?.rol === 'contabil' && getContabilStats()}
        </div>

        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Activitate Recentă</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                  <CheckCircle className="text-green-600" size={16} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Comanda #1234 finalizată</p>
                    <p className="text-xs text-gray-500">acum 5 minute</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 bg-blue-50 rounded-lg">
                  <Package className="text-blue-600" size={16} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Stoc băuturi actualizat</p>
                    <p className="text-xs text-gray-500">acum 15 minute</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 bg-orange-50 rounded-lg">
                  <AlertTriangle className="text-orange-600" size={16} />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Stoc scăzut: Coca Cola</p>
                    <p className="text-xs text-gray-500">acum 30 minute</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {user?.rol === 'manager' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Performanță Echipă</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Maria Popescu</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600">85%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Ion Marinescu</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '72%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600">72%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Ana Ionescu</span>
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-orange-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                      </div>
                      <span className="text-sm text-gray-600">90%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
