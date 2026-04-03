import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { formatCurrency } from '../../lib/utils';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, Activity, Plus } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const mockChartData = [
  { name: 'Jan', value: 4000 },
  { name: 'Fev', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Abr', value: 4500 },
  { name: 'Mai', value: 6000 },
  { name: 'Jun', value: 8000 },
  { name: 'Jul', value: 7500 },
];

export function UserDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-50">Visão Geral</h1>
          <p className="text-brand-400 text-sm">Acompanhe o desempenho do seu portfólio.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">Depositar</Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Nova Operação
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-brand-400">Saldo Disponível</p>
              <Wallet className="h-4 w-4 text-brand-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold font-mono text-brand-50">{formatCurrency(12500.00)}</h2>
            </div>
            <p className="text-xs text-brand-400 mt-1">
              Pronto para investir
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-brand-400">Total Investido</p>
              <TrendingUp className="h-4 w-4 text-brand-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold font-mono text-brand-50">{formatCurrency(45000.00)}</h2>
            </div>
            <p className="text-xs text-success flex items-center mt-1">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +12.5% este mês
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-brand-400">Lucro Acumulado</p>
              <Activity className="h-4 w-4 text-brand-400" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold font-mono text-success">{formatCurrency(8250.00)}</h2>
            </div>
            <p className="text-xs text-success flex items-center mt-1">
              <ArrowUpRight className="w-3 h-3 mr-1" />
              +4.2% esta semana
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Evolução do Patrimônio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FACC15" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FACC15" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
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
                    tickFormatter={(value) => `R$${value}`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F172A', borderColor: '#1E293B', borderRadius: '8px' }}
                    itemStyle={{ color: '#FACC15' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#FACC15" 
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Atividades Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-between border-b border-brand-800 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-brand-800 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-gold-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-brand-50">Aporte Fase {i}</p>
                      <p className="text-xs text-brand-400">Há {i} dias</p>
                    </div>
                  </div>
                  <span className="text-sm font-mono text-success">+{formatCurrency(1000 * i)}</span>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-brand-400">Ver todas</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
