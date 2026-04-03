import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { formatCurrency, formatPercent, formatDate } from '../../lib/utils';
import { TrendingUp, TrendingDown, Clock, Activity, Calendar, DollarSign, ArrowRight, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Tipos
interface TimelineEvent {
  id: string;
  date: string;
  observation: string;
  dailyPercent: number;
  accumulatedPercent: number;
}

interface InvestedProduct {
  id: string;
  corretora: string;
  nome: string;
  faseAtual: string;
  faseStatus: 'active' | 'pending' | 'completed';
  cotasUsuario: number;
  cotasTotaisProduto: number;
  valorInvestidoBRL: number;
  metaFasePercent: number;
  acumuladoFasePercent: number;
  tamanhoContaUSD: number;
  dataProximoSaque?: string;
  timeline: TimelineEvent[];
}

// Mocks
const mockInvestimentos: InvestedProduct[] = [
  {
    id: 'INV-001',
    corretora: 'Hantec Markets',
    nome: 'Hantec Pro 100K',
    faseAtual: 'Aprovação',
    faseStatus: 'active',
    cotasUsuario: 2,
    cotasTotaisProduto: 20,
    valorInvestidoBRL: 1000,
    metaFasePercent: 15,
    acumuladoFasePercent: 8.5,
    tamanhoContaUSD: 100000,
    timeline: [
      { id: 't1', date: '2024-03-20T18:00:00Z', observation: 'Fechamento do dia positivo no XAUUSD', dailyPercent: 2.1, accumulatedPercent: 8.5 },
      { id: 't2', date: '2024-03-19T18:00:00Z', observation: 'Operações em EURUSD', dailyPercent: -0.5, accumulatedPercent: 6.4 },
      { id: 't3', date: '2024-03-18T18:00:00Z', observation: 'Início das operações', dailyPercent: 6.9, accumulatedPercent: 6.9 },
    ]
  },
  {
    id: 'INV-002',
    corretora: 'FTMO',
    nome: 'FTMO Challenge 200K',
    faseAtual: 'Mesa Financiada',
    faseStatus: 'active',
    cotasUsuario: 5,
    cotasTotaisProduto: 10,
    valorInvestidoBRL: 5000,
    metaFasePercent: 5, // Meta de saque
    acumuladoFasePercent: 3.2,
    tamanhoContaUSD: 200000,
    dataProximoSaque: '2024-04-15T00:00:00Z',
    timeline: [
      { id: 't4', date: '2024-03-20T18:00:00Z', observation: 'Belo trade no US30', dailyPercent: 1.2, accumulatedPercent: 3.2 },
      { id: 't5', date: '2024-03-19T18:00:00Z', observation: 'Dia de consolidação', dailyPercent: 0.5, accumulatedPercent: 2.0 },
      { id: 't6', date: '2024-03-18T18:00:00Z', observation: 'Aprovação concluída, conta live recebida', dailyPercent: 1.5, accumulatedPercent: 1.5 },
    ]
  },
  {
    id: 'INV-003',
    corretora: 'Nova Funding',
    nome: 'Nova 50K Acelerada',
    faseAtual: 'Aprovação',
    faseStatus: 'pending',
    cotasUsuario: 1,
    cotasTotaisProduto: 40,
    valorInvestidoBRL: 250,
    metaFasePercent: 10,
    acumuladoFasePercent: 0,
    tamanhoContaUSD: 50000,
    timeline: []
  }
];

export function MeusInvestimentos() {
  const navigate = useNavigate();
  const [investimentos, setInvestimentos] = useState<InvestedProduct[]>(mockInvestimentos);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  // Simula atualização automática
  useEffect(() => {
    const handleRefresh = () => {
      // Na vida real, faria um fetch na API aqui
      setLastUpdate(new Date());
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') handleRefresh();
    };

    const interval = setInterval(handleRefresh, 15000); // A cada 15s

    window.addEventListener('focus', handleRefresh);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('focus', handleRefresh);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      clearInterval(interval);
    };
  }, []);

  if (investimentos.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-brand-50">Meus Investimentos</h1>
          <p className="text-brand-400 text-sm">Acompanhe a evolução operacional das mesas que você participa.</p>
        </div>
        <Card className="border-brand-800 bg-brand-900/40">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-brand-800 flex items-center justify-center mb-4">
              <Activity className="w-8 h-8 text-brand-400" />
            </div>
            <h2 className="text-xl font-semibold text-brand-50 mb-2">Nenhum investimento ativo</h2>
            <p className="text-brand-400 max-w-md mb-6">
              Você ainda não possui cotas em nenhuma mesa proprietária. Visite a área de Oportunidades para começar.
            </p>
            <Button onClick={() => navigate('/app/oportunidades')}>
              Ver Oportunidades <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-50">Meus Investimentos</h1>
          <p className="text-brand-400 text-sm">Acompanhe a evolução operacional das mesas que você participa.</p>
        </div>
        <div className="text-xs text-brand-500 flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
          </span>
          Atualizado às {lastUpdate.toLocaleTimeString()}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {investimentos.map((inv) => {
          // Cálculos de Progresso
          const progressoRaw = (inv.acumuladoFasePercent / inv.metaFasePercent) * 100;
          const progressoVisual = Math.min(Math.max(progressoRaw, 0), 100); // Trava entre 0 e 100%
          
          // Cores do Acumulado
          const isPositive = inv.acumuladoFasePercent > 0;
          const isNegative = inv.acumuladoFasePercent < 0;
          const acumuladoColor = isPositive ? 'text-success' : isNegative ? 'text-danger' : 'text-brand-400';

          // Cálculos de Lucro (Apenas se for Mesa Financiada)
          const isFunded = inv.faseAtual.toLowerCase().includes('financiada');
          let lucroPorCotaUSD = 0;
          let saqueEstimadoUSD = 0;

          if (isFunded) {
            const lucroBruto = inv.tamanhoContaUSD * (inv.acumuladoFasePercent / 100);
            const lucroPosCorretora = lucroBruto * 0.8; // Menos 20% corretora
            const lucroFinal = lucroPosCorretora * 0.8; // Menos 20% InsiderTrader
            lucroPorCotaUSD = lucroFinal / inv.cotasTotaisProduto;
            saqueEstimadoUSD = lucroPorCotaUSD * inv.cotasUsuario;
          }

          return (
            <Card key={inv.id} className="border-brand-800 bg-brand-900/40 overflow-hidden">
              {/* Cabeçalho do Card */}
              <div className="bg-brand-900/80 border-b border-brand-800 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-brand-950 border border-brand-800 flex items-center justify-center shrink-0">
                    <Activity className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs bg-brand-950">{inv.corretora}</Badge>
                      <Badge variant={inv.faseStatus === 'active' ? 'success' : inv.faseStatus === 'pending' ? 'warning' : 'default'}>
                        {inv.faseStatus === 'active' ? 'Ativo' : inv.faseStatus === 'pending' ? 'Pendente' : 'Concluído'}
                      </Badge>
                    </div>
                    <h2 className="text-xl font-bold text-brand-50">{inv.nome}</h2>
                  </div>
                </div>
                <div className="flex gap-6 sm:text-right">
                  <div>
                    <p className="text-xs text-brand-400 uppercase tracking-wider mb-1">Minhas Cotas</p>
                    <p className="font-mono font-bold text-lg text-brand-50">{inv.cotasUsuario} <span className="text-sm text-brand-500 font-sans font-normal">unid.</span></p>
                  </div>
                  <div>
                    <p className="text-xs text-brand-400 uppercase tracking-wider mb-1">Valor Investido</p>
                    <p className="font-mono font-bold text-lg text-brand-50">{formatCurrency(inv.valorInvestidoBRL)}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-brand-800">
                
                {/* Coluna 1: Fase e Progresso */}
                <div className="p-4 sm:p-6 space-y-6">
                  <div>
                    <p className="text-sm text-brand-400 mb-1">Fase Atual</p>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-gold-500">{inv.faseAtual}</h3>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-end">
                      <div>
                        <p className="text-xs text-brand-400 mb-1">Acumulado</p>
                        <p className={`font-mono font-bold text-2xl flex items-center gap-1 ${acumuladoColor}`}>
                          {isPositive && <TrendingUp className="w-5 h-5" />}
                          {isNegative && <TrendingDown className="w-5 h-5" />}
                          {formatPercent(inv.acumuladoFasePercent * 100)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-brand-400 mb-1">Meta da Fase</p>
                        <p className="font-mono font-medium text-brand-50">{formatPercent(inv.metaFasePercent * 100)}</p>
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-brand-400">Progresso</span>
                        <span className="font-mono text-brand-300">{progressoVisual.toFixed(1)}%</span>
                      </div>
                      <div className="h-2 w-full bg-brand-950 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gold-500 transition-all duration-1000 ease-out"
                          style={{ width: `${progressoVisual}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Coluna 2: Previsão de Saque (Se Financiada) ou Info */}
                <div className="p-4 sm:p-6 bg-brand-950/30">
                  {isFunded ? (
                    <div className="space-y-6">
                      <div className="flex items-center gap-2 text-success mb-4">
                        <DollarSign className="w-5 h-5" />
                        <h3 className="font-semibold">Previsão de Saque</h3>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-brand-900/50 p-3 rounded-lg border border-brand-800">
                          <p className="text-xs text-brand-400 mb-1">Lucro por Cota</p>
                          <p className={`font-mono font-medium ${lucroPorCotaUSD > 0 ? 'text-success' : 'text-brand-300'}`}>
                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(lucroPorCotaUSD)}
                          </p>
                        </div>
                        <div className="bg-brand-900/50 p-3 rounded-lg border border-brand-800 border-l-2 border-l-gold-500">
                          <p className="text-xs text-brand-400 mb-1">Seu Saque Estimado</p>
                          <p className={`font-mono font-bold text-lg ${saqueEstimadoUSD > 0 ? 'text-success' : 'text-brand-300'}`}>
                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(saqueEstimadoUSD)}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3 pt-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-brand-400 flex items-center gap-2"><Calendar className="w-4 h-4" /> Próximo Saque</span>
                          <span className="font-medium text-brand-50">
                            {inv.dataProximoSaque ? formatDate(inv.dataProximoSaque) : 'A definir'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-brand-400 flex items-center gap-2"><Clock className="w-4 h-4" /> Janela de Saque</span>
                          <span className="font-medium text-brand-50">A cada 30 dias</span>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2 text-xs text-brand-500 bg-brand-950 p-2 rounded">
                        <Info className="w-4 h-4 shrink-0 mt-0.5" />
                        <p>Valores estimados baseados no acumulado atual. Sujeito a alterações até o fechamento da janela.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center space-y-3 opacity-60">
                      <div className="w-12 h-12 rounded-full bg-brand-900 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-brand-500" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-brand-300">Mesa em Avaliação</p>
                        <p className="text-xs text-brand-500 max-w-[200px] mt-1">
                          A previsão de saque será exibida quando a mesa atingir a fase Financiada.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Coluna 3: Histórico (Timeline) */}
                <div className="p-4 sm:p-6 flex flex-col h-full max-h-[350px]">
                  <h3 className="text-sm font-medium text-brand-300 mb-4 flex items-center gap-2">
                    <Clock className="w-4 h-4" /> Histórico de Atualizações
                  </h3>
                  
                  <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                    {inv.timeline.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center space-y-2 opacity-50 py-8">
                        <Clock className="w-8 h-8 text-brand-500" />
                        <p className="text-sm text-brand-400">Aguardando atualizações</p>
                      </div>
                    ) : (
                      <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-brand-800 before:to-transparent">
                        {inv.timeline.map((event, index) => (
                          <div key={event.id} className="relative flex items-start gap-3">
                            <div className="w-4 h-4 rounded-full bg-brand-900 border-2 border-gold-500 shrink-0 mt-1 z-10" />
                            <div className="flex-1 bg-brand-950/50 rounded-lg p-3 border border-brand-800/50">
                              <div className="flex justify-between items-start mb-1">
                                <span className="text-xs text-brand-500">{formatDate(event.date)}</span>
                                <span className={`text-xs font-mono font-medium ${event.dailyPercent > 0 ? 'text-success' : event.dailyPercent < 0 ? 'text-danger' : 'text-brand-400'}`}>
                                  {event.dailyPercent > 0 ? '+' : ''}{formatPercent(event.dailyPercent * 100)}
                                </span>
                              </div>
                              <p className="text-sm text-brand-300 mb-2">{event.observation}</p>
                              <div className="text-xs text-brand-400 flex justify-between border-t border-brand-800/50 pt-2">
                                <span>Acumulado:</span>
                                <span className="font-mono text-brand-50">{formatPercent(event.accumulatedPercent * 100)}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
