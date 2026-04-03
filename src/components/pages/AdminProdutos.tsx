import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Search, Plus, Edit2, Trash2, Eye, EyeOff, PauseCircle, PlayCircle, Link as LinkIcon, X, Save } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

type PropFirm = 'FTMO' | 'Hantec' | 'The5ers' | 'The Trading Pit' | 'FundedNext';
type ProductStatus = 'draft' | 'open' | 'sold_out' | 'in_progress' | 'completed' | 'cancelled' | 'paused';

interface Produto {
  id: string;
  nome: string;
  corretora: PropFirm;
  descricao: string;
  cotasTotais: number;
  cotasVendidas: number;
  precoCota: number; // BRL
  valorMesa: number; // USD
  linkPagamento?: string;
  status: ProductStatus;
  isVisibleToUsers: boolean;
  hasDependencies?: boolean; // Simula se tem compras ou fases vinculadas
}

const PROP_FIRMS: PropFirm[] = ['FTMO', 'Hantec', 'The5ers', 'The Trading Pit', 'FundedNext'];

const getPropFirmLogo = (firm: PropFirm) => {
  const logos: Record<PropFirm, string> = {
    'FTMO': 'https://ui-avatars.com/api/?name=FTMO&background=0D1117&color=00B8D9&font-size=0.33&bold=true',
    'Hantec': 'https://ui-avatars.com/api/?name=Hantec&background=0D1117&color=FF5630&font-size=0.33&bold=true',
    'The5ers': 'https://ui-avatars.com/api/?name=5ers&background=0D1117&color=FFAB00&font-size=0.33&bold=true',
    'The Trading Pit': 'https://ui-avatars.com/api/?name=TTP&background=0D1117&color=36B37E&font-size=0.33&bold=true',
    'FundedNext': 'https://ui-avatars.com/api/?name=FN&background=0D1117&color=6554C0&font-size=0.33&bold=true',
  };
  return logos[firm];
};

const getStatusBadge = (status: ProductStatus) => {
  const config: Record<ProductStatus, { variant: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning' | 'gold', label: string }> = {
    'draft': { variant: 'outline', label: 'Rascunho' },
    'open': { variant: 'success', label: 'Aberto' },
    'sold_out': { variant: 'warning', label: 'Esgotado' },
    'in_progress': { variant: 'gold', label: 'Em Operação' },
    'completed': { variant: 'secondary', label: 'Concluído' },
    'cancelled': { variant: 'destructive', label: 'Cancelado' },
    'paused': { variant: 'warning', label: 'Pausado' },
  };
  const conf = config[status];
  return <Badge variant={conf.variant}>{conf.label}</Badge>;
};

const initialMockProdutos: Produto[] = [
  {
    id: 'PRD-001',
    nome: 'Mesa 100K Agressiva',
    corretora: 'FTMO',
    descricao: 'Operações de alto risco buscando 15% ao mês.',
    cotasTotais: 10,
    cotasVendidas: 10,
    precoCota: 1000.00,
    valorMesa: 100000,
    linkPagamento: 'https://pay.example.com/123',
    status: 'sold_out',
    isVisibleToUsers: true,
    hasDependencies: true,
  },
  {
    id: 'PRD-002',
    nome: 'Conta Conservadora 50K',
    corretora: 'The5ers',
    descricao: 'Foco em consistência, meta de 5% ao mês.',
    cotasTotais: 20,
    cotasVendidas: 5,
    precoCota: 500.00,
    valorMesa: 50000,
    status: 'open',
    isVisibleToUsers: true,
    hasDependencies: true,
  },
  {
    id: 'PRD-003',
    nome: 'Desafio 200K VIP',
    corretora: 'Hantec',
    descricao: 'Apenas para investidores qualificados.',
    cotasTotais: 5,
    cotasVendidas: 0,
    precoCota: 5000.00,
    valorMesa: 200000,
    status: 'paused',
    isVisibleToUsers: false,
    hasDependencies: false, // Pode ser excluído
  },
];

export function AdminProdutos() {
  const [searchTerm, setSearchTerm] = useState('');
  const [produtos, setProdutos] = useState<Produto[]>(initialMockProdutos);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Produto | null>(null);
  
  // Form State
  const [formData, setFormData] = useState<Partial<Produto>>({});

  // Recalcula status sold_out automaticamente
  useEffect(() => {
    setProdutos(current => current.map(p => {
      if (p.cotasVendidas >= p.cotasTotais && p.status === 'open') {
        return { ...p, status: 'sold_out' };
      }
      if (p.cotasVendidas < p.cotasTotais && p.status === 'sold_out') {
        return { ...p, status: 'open' };
      }
      return p;
    }));
  }, []);

  const filteredProdutos = produtos.filter(p => 
    p.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.corretora.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (produto?: Produto) => {
    if (produto) {
      setEditingProduct(produto);
      setFormData({ ...produto });
    } else {
      setEditingProduct(null);
      setFormData({
        nome: '',
        corretora: 'FTMO',
        descricao: '',
        cotasTotais: 10,
        cotasVendidas: 0,
        precoCota: 1000,
        valorMesa: 100000,
        linkPagamento: '',
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
    setFormData({});
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validações
    if (!formData.nome || formData.nome.length < 3) {
      alert("O nome precisa ter no mínimo 3 caracteres.");
      return;
    }
    if (!formData.corretora || !PROP_FIRMS.includes(formData.corretora)) {
      alert("Corretora inválida.");
      return;
    }
    if (!formData.cotasTotais || formData.cotasTotais <= 0) {
      alert("Total de cotas deve ser maior que zero.");
      return;
    }
    if (formData.cotasVendidas === undefined || formData.cotasVendidas < 0) {
      alert("Quantidade vendida não pode ser negativa.");
      return;
    }
    if (formData.cotasVendidas > formData.cotasTotais) {
      alert("Quantidade vendida não pode ser maior que o total de cotas.");
      return;
    }
    if (!formData.precoCota || formData.precoCota <= 0) {
      alert("Preço por cota deve ser maior que zero.");
      return;
    }
    if (!formData.valorMesa || formData.valorMesa <= 0) {
      alert("Valor da mesa deve ser maior que zero.");
      return;
    }

    let newStatus = formData.status || 'open';
    // Regra de sold_out
    if (formData.cotasVendidas >= formData.cotasTotais && newStatus === 'open') {
      newStatus = 'sold_out';
    } else if (formData.cotasVendidas < formData.cotasTotais && newStatus === 'sold_out') {
      newStatus = 'open';
    }

    if (editingProduct) {
      // Atualizar
      setProdutos(produtos.map(p => p.id === editingProduct.id ? { ...formData, id: p.id, status: newStatus, isVisibleToUsers: p.isVisibleToUsers } as Produto : p));
      alert(`Produto atualizado com sucesso. Log 'product.updated' registrado.`);
    } else {
      // Criar
      const newProduct: Produto = {
        ...(formData as Produto),
        id: `PRD-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        status: newStatus,
        isVisibleToUsers: true, // Padrão ao criar
        hasDependencies: false,
      };
      setProdutos([newProduct, ...produtos]);
      alert(`Produto criado com sucesso. Código interno gerado. Status inicial: ${newStatus}. Log 'product.created' registrado.`);
    }
    
    handleCloseModal();
  };

  const handleTogglePause = (produto: Produto) => {
    const newStatus = produto.status === 'paused' ? (produto.cotasVendidas >= produto.cotasTotais ? 'sold_out' : 'open') : 'paused';
    setProdutos(produtos.map(p => p.id === produto.id ? { ...p, status: newStatus } : p));
    alert(`Status alterado para ${newStatus}. Log registrado.`);
  };

  const handleToggleVisibility = (produto: Produto) => {
    setProdutos(produtos.map(p => p.id === produto.id ? { ...p, isVisibleToUsers: !p.isVisibleToUsers } : p));
    alert(`Produto ${!produto.isVisibleToUsers ? 'visível' : 'oculto'} para usuários. Log registrado.`);
  };

  const handleDelete = (produto: Produto) => {
    if (produto.hasDependencies) {
      alert("ERRO: Não é possível excluir este produto. Ele já possui compras ou fases vinculadas. A exclusão quebraria o histórico financeiro e operacional.");
      return;
    }

    if (confirm(`Tem certeza que deseja excluir o produto ${produto.nome}? Esta ação é irreversível.`)) {
      setProdutos(produtos.filter(p => p.id !== produto.id));
      alert(`Produto excluído com sucesso. Log 'product.deleted' registrado.`);
    }
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-50">Configuração Comercial</h1>
          <p className="text-brand-400 text-sm">Administre os lotes de cotas e a disponibilidade das oportunidades.</p>
        </div>
        <Button onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4 mr-2" />
          Novo Produto
        </Button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
        <Input 
          placeholder="Buscar por nome ou corretora..." 
          className="pl-9 w-full sm:w-80"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProdutos.map((produto) => (
          <Card key={produto.id} className="flex flex-col border-brand-800/50 hover:border-brand-700 transition-colors">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <img src={getPropFirmLogo(produto.corretora)} alt={produto.corretora} className="w-10 h-10 rounded bg-brand-900" />
                  <div>
                    <CardTitle className="text-lg text-brand-50">{produto.nome}</CardTitle>
                    <p className="text-sm text-brand-400">{produto.corretora}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {getStatusBadge(produto.status)}
                <Badge variant={produto.isVisibleToUsers ? 'outline' : 'secondary'} className="flex items-center gap-1">
                  {produto.isVisibleToUsers ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  {produto.isVisibleToUsers ? 'Visível' : 'Oculto'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <p className="text-sm text-brand-300 line-clamp-2">{produto.descricao || 'Sem descrição.'}</p>
              
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-800/50">
                <div>
                  <p className="text-xs text-brand-400 mb-1">Cotas (Vendidas / Total)</p>
                  <p className="font-mono font-medium text-brand-50">
                    <span className={produto.cotasVendidas >= produto.cotasTotais ? 'text-warning' : 'text-success'}>
                      {produto.cotasVendidas}
                    </span>
                    <span className="text-brand-400"> / {produto.cotasTotais}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-brand-400 mb-1">Preço por Cota</p>
                  <p className="font-mono font-medium text-brand-50">{formatCurrency(produto.precoCota)}</p>
                </div>
                <div>
                  <p className="text-xs text-brand-400 mb-1">Valor da Mesa</p>
                  <p className="font-mono font-medium text-brand-300">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(produto.valorMesa)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-brand-400 mb-1">Link de Pagamento</p>
                  <div className="flex items-center gap-1">
                    {produto.linkPagamento ? (
                      <span className="text-success flex items-center text-sm"><LinkIcon className="w-3 h-3 mr-1"/> Configurado</span>
                    ) : (
                      <span className="text-brand-500 text-sm">Não configurado</span>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-4 border-t border-brand-800/50 flex justify-end">
              <Button variant="outline" className="w-full" onClick={() => handleOpenModal(produto)}>
                <Edit2 className="w-4 h-4 mr-2" />
                Editar Produto
              </Button>
            </CardFooter>
          </Card>
        ))}
        {filteredProdutos.length === 0 && (
          <div className="col-span-full py-12 text-center text-brand-400">
            Nenhum produto encontrado.
          </div>
        )}
      </div>

      {/* Modal de Cadastro/Edição */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-950/80 backdrop-blur-sm overflow-y-auto">
          <Card className="w-full max-w-2xl shadow-2xl border-brand-700 my-8">
            <CardHeader className="flex flex-row items-start justify-between border-b border-brand-800/50 pb-4 sticky top-0 bg-brand-900 z-10 rounded-t-xl">
              <div>
                <CardTitle className="text-xl">{editingProduct ? 'Editar Produto' : 'Novo Produto'}</CardTitle>
                <p className="text-sm text-brand-400 mt-1">Configure a oportunidade comercial.</p>
              </div>
              <Button variant="ghost" size="icon" onClick={handleCloseModal}>
                <X className="w-5 h-5" />
              </Button>
            </CardHeader>
            
            <CardContent className="p-6">
              <form id="product-form" onSubmit={handleSave} className="space-y-6">
                
                {/* Seção Principal */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Nome Comercial</label>
                    <Input 
                      required
                      minLength={3}
                      value={formData.nome || ''}
                      onChange={(e) => setFormData({...formData, nome: e.target.value})}
                      placeholder="Ex: Mesa 100K Agressiva"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Corretora / Mesa</label>
                    <div className="flex gap-3">
                      {formData.corretora && (
                        <img src={getPropFirmLogo(formData.corretora as PropFirm)} alt="Logo" className="w-10 h-10 rounded bg-brand-800" />
                      )}
                      <select 
                        className="flex h-10 w-full rounded-md border border-brand-700 bg-brand-900/50 px-3 py-2 text-sm text-brand-50 focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:cursor-not-allowed disabled:opacity-50"
                        value={formData.corretora}
                        onChange={(e) => setFormData({...formData, corretora: e.target.value as PropFirm})}
                        required
                      >
                        {PROP_FIRMS.map(firm => (
                          <option key={firm} value={firm}>{firm}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-300">Descrição (Opcional)</label>
                  <textarea 
                    className="flex min-h-[80px] w-full rounded-md border border-brand-700 bg-brand-900/50 px-3 py-2 text-sm text-brand-50 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    value={formData.descricao || ''}
                    onChange={(e) => setFormData({...formData, descricao: e.target.value})}
                    placeholder="Descreva a estratégia, riscos e metas..."
                  />
                </div>

                {/* Seção Financeira e Cotas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-brand-800/50">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Total de Cotas</label>
                    <Input 
                      type="number"
                      min="1"
                      required
                      value={formData.cotasTotais || ''}
                      onChange={(e) => setFormData({...formData, cotasTotais: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Cotas Vendidas</label>
                    <Input 
                      type="number"
                      min="0"
                      max={formData.cotasTotais}
                      required
                      value={formData.cotasVendidas !== undefined ? formData.cotasVendidas : ''}
                      onChange={(e) => setFormData({...formData, cotasVendidas: Number(e.target.value)})}
                    />
                    <p className="text-xs text-brand-400">Se igualar ao total, o status muda para Esgotado automaticamente.</p>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Preço por Cota (BRL)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400">R$</span>
                      <Input 
                        type="number"
                        step="0.01"
                        min="0.01"
                        required
                        className="pl-9 font-mono"
                        value={formData.precoCota || ''}
                        onChange={(e) => setFormData({...formData, precoCota: Number(e.target.value)})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Valor da Mesa (USD)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400">$</span>
                      <Input 
                        type="number"
                        step="1"
                        min="1"
                        required
                        className="pl-9 font-mono"
                        value={formData.valorMesa || ''}
                        onChange={(e) => setFormData({...formData, valorMesa: Number(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-4 border-t border-brand-800/50">
                  <label className="text-sm font-medium text-brand-300">Link de Pagamento (Opcional)</label>
                  <Input 
                    type="url"
                    placeholder="https://..."
                    value={formData.linkPagamento || ''}
                    onChange={(e) => setFormData({...formData, linkPagamento: e.target.value})}
                  />
                </div>

              </form>
            </CardContent>
            
            <CardFooter className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-brand-800/50 pt-4 sticky bottom-0 bg-brand-900 z-10 rounded-b-xl">
              {/* Ações Administrativas (só aparecem na edição) */}
              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                {editingProduct && (
                  <>
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      className={editingProduct.status === 'paused' ? 'text-success hover:text-success' : 'text-warning hover:text-warning'}
                      onClick={() => handleTogglePause(editingProduct)}
                    >
                      {editingProduct.status === 'paused' ? <PlayCircle className="w-4 h-4 mr-2" /> : <PauseCircle className="w-4 h-4 mr-2" />}
                      {editingProduct.status === 'paused' ? 'Retomar' : 'Pausar'}
                    </Button>
                    
                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleToggleVisibility(editingProduct)}
                    >
                      {editingProduct.isVisibleToUsers ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                      {editingProduct.isVisibleToUsers ? 'Ocultar' : 'Mostrar'}
                    </Button>

                    <Button 
                      type="button" 
                      variant="outline" 
                      size="sm"
                      className="text-danger hover:text-danger hover:bg-danger/10"
                      onClick={() => handleDelete(editingProduct)}
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Excluir
                    </Button>
                  </>
                )}
              </div>

              <div className="flex gap-3 w-full sm:w-auto justify-end">
                <Button type="button" variant="ghost" onClick={handleCloseModal}>
                  Cancelar
                </Button>
                <Button type="submit" form="product-form">
                  <Save className="w-4 h-4 mr-2" /> Salvar Produto
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      )}
    </div>
  );
}

