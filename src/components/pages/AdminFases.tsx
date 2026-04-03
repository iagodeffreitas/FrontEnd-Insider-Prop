import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { formatPercent, formatDate } from '../../lib/utils';
import { Calendar, Users, Target, TrendingUp, History, X, Save, Building2, PieChart, Activity } from 'lucide-react';

type PropFirm = 'FTMO' | 'The5ers' | 'The Trading Pit' | 'Hantec' | 'FundedNext';

interface Historico {
  id: string;
  data: string;
  percentual: number;
  observacao: string;
}

interface Phase {
  type: 'approval' | 'funded';
  status: 'pending' | 'active' | 'approved' | 'completed';
  meta: number;
  acumulado: number;
  dataPrevistaSaque?: string;
  historico: Historico[];
}

interface Product {
  id: string;
  nome: string;
  propFirm: PropFirm;
  status: 'Ativo' | 'Inativo';
  participantes: number;
  cotasRestantes: number;
  fases: {
    approval: Phase;
    funded: Phase;
  };
}

const mockProdutos: Product[] = [
  {
    id: 'PROD-001',
    nome: 'Mesa Proprietária - Agressivo',
    propFirm: 'FTMO',
    status: 'Ativo',
    participantes: 45,
    cotasRestantes: 5,
    fases: {
      approval: {
        type: 'approval',
        status: 'active',
        meta: 15,
        acumulado: 8.5,
        historico: [
          { id: 'h1', data: '2024-03-21', percentual: -1.0, observacao: 'Stop loss atingido' },
          { id: 'h2', data: '2024-03-20', percentual: 2.5, observacao: 'Bom dia de tendencia' },
        ]
      },
      funded: {
        type: 'funded',
        status: 'pending',
        meta: 5,
        acumulado: 0,
        historico: []
      }
    }
  },
  {
    id: 'PROD-002',
    nome: 'Mesa Conservadora',
    propFirm: 'The5ers',
    status: 'Ativo',
    participantes: 120,
    cotasRestantes: 0,
    fases: {
      approval: {
        type: 'approval',
        status: 'approved',
        meta: 15,
        acumulado: 15.2,
        historico: []
      },
      funded: {
        type: 'funded',
        status: 'active',
        meta: 5,
        acumulado: 2.1,
        dataPrevistaSaque: '2024-04-15',
        historico: [
          { id: 'h3', data: '2024-03-22', percentual: 2.1, observacao: 'Início da mesa real' }
        ]
      }
    }
  }
];

const propFirms = ['Todas', 'FTMO', 'The5ers', 'The Trading Pit', 'Hantec', 'FundedNext'];

export function AdminFases() {
  const [selectedFirm, setSelectedFirm] = useState('Todas');
  const [produtos, setProdutos] = useState<Product[]>(mockProdutos);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Form state for phase change
  const [faseSelecionada, setFaseSelecionada] = useState<{ [key: string]: 'approval' | 'funded' }>({});
  const [dataSaque, setDataSaque] = useState<{ [key: string]: string }>({});

  // Form state for daily launch modal
  const [lancamentoFase, setLancamentoFase] = useState<'approval' | 'funded'>('approval');
  const [lancamentoData, setLancamentoData] = useState('');
  const [lancamentoPercentual, setLancamentoPercentual] = useState('');
  const [lancamentoObs, setLancamentoObs] = useState('');

  const filteredProdutos = selectedFirm === 'Todas' 
    ? produtos 
    : produtos.filter(p => p.propFirm === selectedFirm);

  const getFaseExibicao = (produto: Product): Phase => {
    const { approval, funded } = produto.fases;
    if (approval.status === 'active') return approval;
    if (funded.status === 'active') return funded;
    if (approval.status === 'pending') return approval;
    if (funded.status === 'pending') return funded;
    return funded.status === 'completed' ? funded : approval;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return <Badge variant="gold">Ativa</Badge>;
      case 'pending': return <Badge variant="warning">Pendente</Badge>;
      case 'approved': 
      case 'completed': return <Badge variant="success">Concluída</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleOpenModal = (produto: Product) => {
    setSelectedProduct(produto);
    const faseAtual = getFaseExibicao(produto);
    setLancamentoFase(faseAtual.type);
    setLancamentoData(new Date().toISOString().split('T')[0]);
    setLancamentoPercentual('');
    setLancamentoObs('');
    setModalOpen(true);
  };

  const handleSalvarFase = (produtoId: string) => {
    const novaFase = faseSelecionada[produtoId];
    if (!novaFase) return;
    alert(`Fase do produto ${produtoId} alterada para ${novaFase}. (Simulação)`);
  };

  const handleSalvarSaque = (produtoId: string) => {
    const data = dataSaque[produtoId];
    if (!data) return;
    alert(`Data de saque do produto ${produtoId} definida para ${data}. (Simulação)`);
  };

  const handleSalvarLancamento = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Lançamento salvo: ${lancamentoPercentual}% em ${lancamentoData} para a fase ${lancamentoFase}. (Simulação)`);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-50">Controle Operacional de Fases</h1>
          <p className="text-brand-400 text-sm">Gerencie o ciclo de vida das mesas e registre resultados diários.</p>
        </div>
      </div>

      {/* Filtro de Corretora */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {propFirms.map(firm => (
          <Button 
            key={firm}
            variant={selectedFirm === firm ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedFirm(firm)}
            className="whitespace-nowrap"
          >
            {firm === 'Todas' ? firm : <><Building2 className="w-3 h-3 mr-2" />{firm}</>}
          </Button>
        ))}
      </div>

      {/* Grid de Produtos */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {filteredProdutos.map(produto => {
          const faseExibicao = getFaseExibicao(produto);
          const isFunded = faseExibicao.type === 'funded';
          const ultimoLancamento = faseExibicao.historico[0];

          return (
            <Card key={produto.id} className="flex flex-col border-brand-700 bg-brand-900/80">
              <CardHeader className="pb-4 border-b border-brand-800/50">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Building2 className="w-3 h-3" /> {produto.propFirm}
                  </Badge>
                  <Badge variant={produto.status === 'Ativo' ? 'success' : 'outline'}>
                    Produto {produto.status}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{produto.nome}</CardTitle>
              </CardHeader>
              
              <CardContent className="pt-6 space-y-6 flex-1">
                {/* Controle de Fase Atual */}
                <div className="bg-brand-950/50 p-4 rounded-lg border border-brand-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-brand-300">Fase Operacional Atual:</span>
                    {getStatusBadge(faseExibicao.status)}
                  </div>
                  
                  <div className="flex items-end gap-3">
                    <div className="flex-1 space-y-1">
                      <label className="text-xs text-brand-400">Alterar fase para:</label>
                      <select 
                        className="w-full h-9 rounded-md border border-brand-700 bg-brand-900 px-3 py-1 text-sm text-brand-50 focus:outline-none focus:ring-2 focus:ring-gold-500"
                        value={faseSelecionada[produto.id] || faseExibicao.type}
                        onChange={(e) => setFaseSelecionada({...faseSelecionada, [produto.id]: e.target.value as 'approval' | 'funded'})}
                      >
                        <option value="approval">Fase de Aprovação</option>
                        <option value="funded">Mesa Financiada</option>
                      </select>
                    </div>
                    <Button size="sm" onClick={() => handleSalvarFase(produto.id)}>
                      <Save className="w-4 h-4 mr-2" /> Salvar Fase
                    </Button>
                  </div>

                  {/* Controle de Saque (Apenas se Mesa Financiada) */}
                  {isFunded && (
                    <div className="flex items-end gap-3 pt-3 border-t border-brand-800/50 mt-3">
                      <div className="flex-1 space-y-1">
                        <label className="text-xs text-brand-400">Data Prevista para Saque:</label>
                        <Input 
                          type="date" 
                          className="h-9"
                          value={dataSaque[produto.id] || faseExibicao.dataPrevistaSaque || ''}
                          onChange={(e) => setDataSaque({...dataSaque, [produto.id]: e.target.value})}
                        />
                      </div>
                      <Button size="sm" variant="secondary" onClick={() => handleSalvarSaque(produto.id)}>
                        <Save className="w-4 h-4 mr-2" /> Salvar Data
                      </Button>
                    </div>
                  )}
                </div>

                {/* Métricas da Fase */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-xs text-brand-400 flex items-center gap-1"><Users className="w-3 h-3" /> Participantes</p>
                    <p className="font-medium text-brand-50">{produto.participantes} <span className="text-xs text-brand-400 font-normal">({produto.cotasRestantes} cotas rest.)</span></p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-brand-400 flex items-center gap-1"><Target className="w-3 h-3" /> Meta da Fase</p>
                    <p className="font-mono font-medium text-brand-50">{formatPercent(faseExibicao.meta)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-brand-400 flex items-center gap-1"><PieChart className="w-3 h-3" /> Acumulado Atual</p>
                    <p className={`font-mono font-medium ${faseExibicao.acumulado >= 0 ? 'text-success' : 'text-danger'}`}>
                      {formatPercent(faseExibicao.acumulado)}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-brand-400 flex items-center gap-1"><History className="w-3 h-3" /> Último Lançamento</p>
                    {ultimoLancamento ? (
                      <p className={`font-mono text-sm ${ultimoLancamento.percentual >= 0 ? 'text-success' : 'text-danger'}`}>
                        {ultimoLancamento.percentual > 0 ? '+' : ''}{formatPercent(ultimoLancamento.percentual)} <span className="text-xs text-brand-400 font-sans">({formatDate(ultimoLancamento.data)})</span>
                      </p>
                    ) : (
                      <p className="text-sm text-brand-400">Nenhum registro</p>
                    )}
                  </div>
                </div>
                
                {/* Barra de Progresso */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-brand-400">Progresso até a meta</span>
                    <span className="font-mono text-gold-500">{((faseExibicao.acumulado / faseExibicao.meta) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-2 w-full bg-brand-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-500 ${faseExibicao.acumulado >= 0 ? 'bg-gold-500' : 'bg-danger'}`}
                      style={{ width: `${Math.min(Math.max((faseExibicao.acumulado / faseExibicao.meta) * 100, 0), 100)}%` }}
                    />
                  </div>
                </div>
              </CardContent>

              <CardFooter className="pt-0">
                <Button className="w-full" onClick={() => handleOpenModal(produto)}>
                  <Activity className="w-4 h-4 mr-2" /> Lançamento Diário
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Modal de Lançamento Diário */}
      {modalOpen && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-950/80 backdrop-blur-sm">
          <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl border-brand-700">
            <CardHeader className="flex flex-row items-start justify-between border-b border-brand-800/50 pb-4">
              <div>
                <Badge variant="secondary" className="mb-2">{selectedProduct.propFirm}</Badge>
                <CardTitle className="text-xl">{selectedProduct.nome}</CardTitle>
                <p className="text-sm text-brand-400 mt-1">Centro de Lançamento Operacional</p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </CardHeader>
            
            <CardContent className="flex-1 overflow-y-auto p-6 space-y-8">
              {/* Resumo da Fase Selecionada no Modal */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-brand-900 rounded-lg border border-brand-800">
                <div>
                  <p className="text-xs text-brand-400">Fase Atual</p>
                  <p className="font-medium text-brand-50 capitalize">{lancamentoFase === 'approval' ? 'Aprovação' : 'Financiada'}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-400">Meta</p>
                  <p className="font-mono text-brand-50">{formatPercent(selectedProduct.fases[lancamentoFase].meta)}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-400">Acumulado</p>
                  <p className={`font-mono ${selectedProduct.fases[lancamentoFase].acumulado >= 0 ? 'text-success' : 'text-danger'}`}>
                    {formatPercent(selectedProduct.fases[lancamentoFase].acumulado)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-brand-400">Status</p>
                  {getStatusBadge(selectedProduct.fases[lancamentoFase].status)}
                </div>
              </div>

              {/* Formulário de Lançamento */}
              <form onSubmit={handleSalvarLancamento} className="space-y-4">
                <h3 className="text-lg font-semibold text-brand-50 border-b border-brand-800 pb-2">Novo Lançamento</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Fase do Lançamento</label>
                    <select 
                      className="w-full h-10 rounded-md border border-brand-700 bg-brand-900/50 px-3 py-2 text-sm text-brand-50 focus:outline-none focus:ring-2 focus:ring-gold-500"
                      value={lancamentoFase}
                      onChange={(e) => setLancamentoFase(e.target.value as 'approval' | 'funded')}
                    >
                      <option value="approval">Fase de Aprovação</option>
                      <option value="funded">Mesa Financiada</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Data do Resultado</label>
                    <Input 
                      type="date" 
                      required
                      value={lancamentoData}
                      onChange={(e) => setLancamentoData(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-sm font-medium text-brand-300">Percentual do Dia (%)</label>
                    <div className="relative">
                      <Input 
                        type="number" 
                        step="0.01" 
                        required
                        placeholder="Ex: 1.5 para lucro, -0.8 para loss"
                        value={lancamentoPercentual}
                        onChange={(e) => setLancamentoPercentual(e.target.value)}
                        className={`pl-4 ${Number(lancamentoPercentual) > 0 ? 'text-success border-success/50' : Number(lancamentoPercentual) < 0 ? 'text-danger border-danger/50' : ''}`}
                      />
                    </div>
                    <p className="text-xs text-brand-400">Use valores positivos para lucro e negativos para loss.</p>
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <label className="text-sm font-medium text-brand-300">Observação (Opcional)</label>
                    <Input 
                      placeholder="Ex: Notícia de alto impacto, meta batida..."
                      value={lancamentoObs}
                      onChange={(e) => setLancamentoObs(e.target.value)}
                    />
                  </div>
                </div>
                <div className="pt-2">
                  <Button type="submit" className="w-full sm:w-auto">
                    <Save className="w-4 h-4 mr-2" /> Registrar Resultado
                  </Button>
                </div>
              </form>

              {/* Histórico da Fase */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-brand-50 border-b border-brand-800 pb-2">Histórico da Fase ({lancamentoFase === 'approval' ? 'Aprovação' : 'Financiada'})</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs text-brand-400 uppercase bg-brand-900/50 border-b border-brand-800">
                      <tr>
                        <th className="px-4 py-2 font-medium">Data</th>
                        <th className="px-4 py-2 font-medium">Resultado</th>
                        <th className="px-4 py-2 font-medium">Observação</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedProduct.fases[lancamentoFase].historico.map((hist) => (
                        <tr key={hist.id} className="border-b border-brand-800/50">
                          <td className="px-4 py-3 text-brand-300">{formatDate(hist.data)}</td>
                          <td className={`px-4 py-3 font-mono font-medium ${hist.percentual >= 0 ? 'text-success' : 'text-danger'}`}>
                            {hist.percentual > 0 ? '+' : ''}{formatPercent(hist.percentual)}
                          </td>
                          <td className="px-4 py-3 text-brand-400">{hist.observacao || '-'}</td>
                        </tr>
                      ))}
                      {selectedProduct.fases[lancamentoFase].historico.length === 0 && (
                        <tr>
                          <td colSpan={3} className="px-4 py-6 text-center text-brand-400">
                            Nenhum lançamento registrado nesta fase.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

