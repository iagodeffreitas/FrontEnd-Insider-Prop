import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { formatCurrency, formatDate } from '../../lib/utils';
import { ArrowDownLeft, ArrowUpRight, Plus, Minus, Wallet } from 'lucide-react';

const mockExtrato = [
  {
    id: 'TRX-001',
    data: '2024-03-15T10:30:00Z',
    tipo: 'Rendimento',
    descricao: 'Rendimento Fase 10',
    valor: 150.00,
    sinal: '+',
  },
  {
    id: 'TRX-002',
    data: '2024-03-01T09:15:00Z',
    tipo: 'Investimento',
    descricao: 'Aporte Fase 12',
    valor: 10000.00,
    sinal: '-',
  },
  {
    id: 'TRX-003',
    data: '2024-02-28T14:00:00Z',
    tipo: 'Depósito',
    descricao: 'Depósito via PIX',
    valor: 15000.00,
    sinal: '+',
  },
  {
    id: 'TRX-004',
    data: '2024-02-15T10:30:00Z',
    tipo: 'Rendimento',
    descricao: 'Rendimento Fase 10',
    valor: 150.00,
    sinal: '+',
  },
];

export function Carteira() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-50">Carteira</h1>
          <p className="text-brand-400 text-sm">Gerencie seu saldo e veja seu extrato.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="text-brand-50">
            <Minus className="w-4 h-4 mr-2" />
            Sacar
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Depositar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 bg-gradient-to-br from-brand-800 to-brand-900 border-brand-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-4">
              <p className="text-sm font-medium text-brand-300">Saldo Disponível</p>
              <Wallet className="h-5 w-5 text-gold-500" />
            </div>
            <h2 className="text-4xl font-bold font-mono text-brand-50">{formatCurrency(12500.00)}</h2>
            <div className="mt-6 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-brand-400">Total Investido</span>
                <span className="font-mono text-brand-50">{formatCurrency(45000.00)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-brand-400">Total em Conta</span>
                <span className="font-mono text-brand-50">{formatCurrency(57500.00)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Extrato Recente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockExtrato.map((trx) => (
                <div key={trx.id} className="flex items-center justify-between border-b border-brand-800 pb-4 last:border-0 last:pb-0">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      trx.sinal === '+' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                    }`}>
                      {trx.sinal === '+' ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-brand-50">{trx.descricao}</p>
                      <p className="text-xs text-brand-400">{formatDate(trx.data)} • {trx.tipo}</p>
                    </div>
                  </div>
                  <span className={`font-mono font-medium ${
                    trx.sinal === '+' ? 'text-success' : 'text-brand-50'
                  }`}>
                    {trx.sinal}{formatCurrency(trx.valor)}
                  </span>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-6 text-brand-400">Ver extrato completo</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
