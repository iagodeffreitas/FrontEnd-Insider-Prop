import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { formatCurrency } from '../../lib/utils';
import { Users, Activity, DollarSign, TrendingUp } from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const mockChartData = [
  { name: 'Fase 8', captado: 400000 },
  { name: 'Fase 9', captado: 300000 },
  { name: 'Fase 10', captado: 500000 },
  { name: 'Fase 11', captado: 450000 },
  { name: 'Fase 12', captado: 350000 },
];

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-50">Dashboard Administrativo</h1>
        <p className="text-brand-400 text-sm">Visão geral da plataforma e métricas principais.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-brand-400">Total Captado</p>
              <DollarSign className="h-4 w-4 text-brand-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-2xl font-bold font-mono text-brand-50">{formatCurrency(2500000)}</h2>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-brand-400">Usuários Ativos</p>
              <Users className="h-4 w-4 text-brand-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-2xl font-bold font-mono text-brand-50">1,245</h2>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-brand-400">Fases em Andamento</p>
              <Activity className="h-4 w-4 text-brand-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-2xl font-bold font-mono text-brand-50">3</h2>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-brand-400">Rentabilidade Média</p>
              <TrendingUp className="h-4 w-4 text-brand-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-2xl font-bold font-mono text-success">14.5%</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Captação por Fase</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <XAxis 
                    dataKey="name" 
                    stroke="#64748B" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#64748B" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `R$${value/1000}k`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F172A', borderColor: '#1E293B', borderRadius: '8px' }}
                    itemStyle={{ color: '#FACC15' }}
                    cursor={{ fill: '#1E293B' }}
                  />
                  <Bar dataKey="captado" fill="#FACC15" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Últimas Solicitações</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center justify-between border-b border-brand-800 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-brand-50">Saque - João Silva</p>
                    <p className="text-xs text-brand-400">Há {i * 15} minutos</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono text-brand-50">{formatCurrency(500 * i)}</p>
                    <p className="text-xs text-warning">Pendente</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
