import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { formatCurrency } from '../../lib/utils';
import { Wallet, Info, AlertCircle, CheckCircle2, TrendingUp, Minus, Plus, ShoppingCart } from 'lucide-react';

// Tipos
type ProductStatus = 'available' | 'sold_out' | 'paused' | 'in_progress' | 'completed' | 'draft';

interface Product {
  id: string;
  corretora: string;
  nome: string;
  descricao: string;
  status: ProductStatus;
  tamanhoContaUSD: number;
  precoCota: number;
  cotasTotais: number;
  cotasVendidas: number;
}

// Mocks
const MOCK_USER_BALANCE = 1500; // Saldo do usuário em BRL

const mockProducts: Product[] = [
  {
    id: 'PROD-001',
    corretora: 'Hantec Markets',
    nome: 'Hantec Pro 100K',
    descricao: 'Mesa proprietária de 100k USD com split de 80/20. Operações focadas em XAUUSD e EURUSD.',
    status: 'available',
    tamanhoContaUSD: 100000,
    precoCota: 500,
    cotasTotais: 20,
    cotasVendidas: 5,
  },
  {
    id: 'PROD-002',
    corretora: 'FTMO',
    nome: 'FTMO Challenge 200K',
    descricao: 'Desafio FTMO de 200k USD. Alta rentabilidade esperada após aprovação.',
    status: 'available',
    tamanhoContaUSD: 200000,
    precoCota: 1000,
    cotasTotais: 10,
    cotasVendidas: 10, // Esgotado pela regra (vendidas >= totais)
  },
  {
    id: 'PROD-003',
    corretora: 'Nova Funding',
    nome: 'Nova 50K Acelerada',
    descricao: 'Mesa de 50k USD com aprovação em 1 fase. Risco moderado.',
    status: 'paused',
    tamanhoContaUSD: 50000,
    precoCota: 250,
    cotasTotais: 40,
    cotasVendidas: 15,
  },
  {
    id: 'PROD-004',
    corretora: 'FundedNext',
    nome: 'FundedNext Stellar 100K',
    descricao: 'Mesa já financiada operando com EA conservador.',
    status: 'in_progress',
    tamanhoContaUSD: 100000,
    precoCota: 600,
    cotasTotais: 15,
    cotasVendidas: 15,
  }
];

export function Oportunidades() {
  const [balance, setBalance] = useState(MOCK_USER_BALANCE);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [isProcessing, setIsProcessing] = useState<string | null>(null);

  const handleQuantityChange = (productId: string, value: number, max: number) => {
    if (value >= 1 && value <= max) {
      setQuantities(prev => ({ ...prev, [productId]: value }));
    }
  };

  const getQuantity = (productId: string) => quantities[productId] || 1;

  const handleBuy = (product: Product) => {
    const qty = getQuantity(product.id);
    const total = qty * product.precoCota;

    if (total > balance) {
      alert('Saldo insuficiente!');
      return;
    }

    setIsProcessing(product.id);
    
    // Simula o processamento da compra (transação)
    setTimeout(() => {
      setBalance(prev => prev - total);
      setIsProcessing(null);
      alert(`Compra de ${qty} cota(s) do produto ${product.nome} realizada com sucesso!\nAcompanhe em "Meus Investimentos".`);
      // Aqui na vida real, o produto seria atualizado via refetch do backend
    }, 1500);
  };

  const getStatusDisplay = (product: Product) => {
    const restantes = product.cotasTotais - product.cotasVendidas;
    
    if (restantes <= 0) return { label: 'Esgotado', variant: 'destructive' as const };
    if (product.status === 'paused') return { label: 'Pausado', variant: 'warning' as const };
    if (product.status === 'in_progress') return { label: 'Em andamento', variant: 'info' as const };
    if (product.status === 'completed') return { label: 'Concluído', variant: 'success' as const };
    if (product.status === 'draft') return { label: 'Em preparação', variant: 'outline' as const };
    
    return { label: 'Disponível', variant: 'success' as const };
  };

  return (
    <div className="space-y-6">
      {/* Cabeçalho com Saldo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-brand-900/50 p-6 rounded-xl border border-brand-800">
        <div>
          <h1 className="text-2xl font-bold text-brand-50">Oportunidades</h1>
          <p className="text-brand-400 text-sm mt-1">Adquira cotas em mesas proprietárias e participe dos lucros.</p>
        </div>
        <div className="bg-brand-950 p-4 rounded-lg border border-brand-800 flex items-center gap-4 min-w-[250px]">
          <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
            <Wallet className="w-5 h-5 text-gold-500" />
          </div>
          <div>
            <p className="text-xs text-brand-400 font-medium uppercase tracking-wider">Saldo Disponível</p>
            <p className="text-xl font-mono font-bold text-gold-500">{formatCurrency(balance)}</p>
          </div>
        </div>
      </div>

      {/* Grade de Produtos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockProducts.map((product) => {
          const restantes = product.cotasTotais - product.cotasVendidas;
          const isEsgotado = restantes <= 0;
          const isAvailableToBuy = product.status === 'available' && !isEsgotado;
          const statusDisplay = getStatusDisplay(product);
          
          const qty = getQuantity(product.id);
          const totalCompra = qty * product.precoCota;
          const hasBalance = balance >= totalCompra;
          const processingThis = isProcessing === product.id;

          return (
            <Card key={product.id} className="flex flex-col border-brand-800 bg-brand-900/40 hover:bg-brand-900/60 transition-colors">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="outline" className="text-brand-300 border-brand-700 bg-brand-950">
                    {product.corretora}
                  </Badge>
                  <Badge variant={statusDisplay.variant}>{statusDisplay.label}</Badge>
                </div>
                <CardTitle className="text-xl text-brand-50">{product.nome}</CardTitle>
                <CardDescription className="text-brand-400 line-clamp-2 mt-2 h-10">
                  {product.descricao}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-1 space-y-6">
                {/* Dados Comerciais */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-brand-950/50 rounded-lg border border-brand-800/50">
                  <div>
                    <p className="text-xs text-brand-400 mb-1">Tamanho da Conta</p>
                    <p className="font-mono font-medium text-brand-50">
                      {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(product.tamanhoContaUSD)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-brand-400 mb-1">Valor por Cota</p>
                    <p className="font-mono font-medium text-gold-500">{formatCurrency(product.precoCota)}</p>
                  </div>
                </div>

                {/* Estoque de Cotas */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-400">Cotas Disponíveis</span>
                    <span className="font-medium text-brand-50">
                      {restantes} <span className="text-brand-500">de {product.cotasTotais}</span>
                    </span>
                  </div>
                  <div className="h-2 w-full bg-brand-950 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${isEsgotado ? 'bg-danger' : 'bg-gold-500'}`}
                      style={{ width: `${(product.cotasVendidas / product.cotasTotais) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Área de Compra (Checkout Interno) */}
                {isAvailableToBuy && (
                  <div className="pt-4 border-t border-brand-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-brand-300">Quantidade</span>
                      <div className="flex items-center gap-3 bg-brand-950 p-1 rounded-md border border-brand-800">
                        <button 
                          onClick={() => handleQuantityChange(product.id, qty - 1, restantes)}
                          disabled={qty <= 1 || processingThis}
                          className="w-8 h-8 flex items-center justify-center rounded text-brand-400 hover:text-brand-50 hover:bg-brand-800 disabled:opacity-50 disabled:hover:bg-transparent"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-mono font-medium text-brand-50">{qty}</span>
                        <button 
                          onClick={() => handleQuantityChange(product.id, qty + 1, restantes)}
                          disabled={qty >= restantes || processingThis}
                          className="w-8 h-8 flex items-center justify-center rounded text-brand-400 hover:text-brand-50 hover:bg-brand-800 disabled:opacity-50 disabled:hover:bg-transparent"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between bg-brand-950/80 p-3 rounded-lg border border-brand-800">
                      <span className="text-sm text-brand-400">Total da Compra</span>
                      <span className={`font-mono font-bold text-lg ${hasBalance ? 'text-brand-50' : 'text-danger'}`}>
                        {formatCurrency(totalCompra)}
                      </span>
                    </div>
                  </div>
                )}
              </CardContent>

              <CardFooter className="pt-0">
                {!isAvailableToBuy ? (
                  <Button className="w-full" variant="secondary" disabled>
                    {isEsgotado ? 'Esgotado' : statusDisplay.label}
                  </Button>
                ) : (
                  <Button 
                    className="w-full" 
                    variant={hasBalance ? 'default' : 'destructive'}
                    disabled={!hasBalance || processingThis}
                    onClick={() => handleBuy(product)}
                  >
                    {processingThis ? (
                      'Comprando...'
                    ) : !hasBalance ? (
                      'Saldo Insuficiente'
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Comprar com Saldo
                      </>
                    )}
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
