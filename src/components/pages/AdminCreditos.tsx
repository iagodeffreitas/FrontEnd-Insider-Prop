import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { formatCurrency, formatDate } from '../../lib/utils';
import { Check, X, AlertCircle, ArrowDownToLine, ArrowUpFromLine, PlusCircle, Search, FileText, Image as ImageIcon, Upload } from 'lucide-react';

type RequestStatus = 'pending' | 'approved' | 'rejected';

interface DepositRequest {
  id: string;
  usuario: string;
  email: string;
  valor: number;
  data: string;
  metodo: string;
  comprovante?: string;
  notaAdmin?: string;
  status: RequestStatus;
  adminResponsavel?: string;
}

interface WithdrawalRequest {
  id: string;
  usuario: string;
  email: string;
  valor: number;
  data: string;
  wallet: string;
  observacaoCliente?: string;
  notaAdmin?: string;
  comprovanteAdmin?: string;
  status: RequestStatus;
  adminResponsavel?: string;
}

interface ManualCredit {
  id: string;
  usuario: string;
  valor: number;
  descricao: string;
  data: string;
  adminResponsavel: string;
}

// Mocks
const mockDepositos: DepositRequest[] = [
  { id: 'DEP-001', usuario: 'João Silva', email: 'joao@example.com', valor: 15000, data: '2024-03-21T10:30:00Z', metodo: 'PIX', comprovante: 'pix-receipt.pdf', status: 'pending' },
  { id: 'DEP-002', usuario: 'Ana Costa', email: 'ana@example.com', valor: 50000, data: '2024-03-20T14:15:00Z', metodo: 'USDT', status: 'approved', adminResponsavel: 'Admin Master', notaAdmin: 'Confirmado na blockchain' },
  { id: 'DEP-003', usuario: 'Carlos Santos', email: 'carlos@example.com', valor: 5000, data: '2024-03-19T09:00:00Z', metodo: 'PIX', status: 'rejected', adminResponsavel: 'Admin Master', notaAdmin: 'Comprovante falso' },
];

const mockSaques: WithdrawalRequest[] = [
  { id: 'SAQ-001', usuario: 'Maria Oliveira', email: 'maria@example.com', valor: 2500, data: '2024-03-21T11:00:00Z', wallet: '0x1234...5678', observacaoCliente: 'Urgente por favor', status: 'pending' },
  { id: 'SAQ-002', usuario: 'João Silva', email: 'joao@example.com', valor: 10000, data: '2024-03-18T16:30:00Z', wallet: '0xabcd...ef01', status: 'approved', adminResponsavel: 'Admin Master', comprovanteAdmin: 'tx-hash.png' },
];

const mockCreditosManuais: ManualCredit[] = [
  { id: 'CRE-001', usuario: 'Pedro Alves', valor: 1000, descricao: 'Ajuste de saldo por erro sistêmico', data: '2024-03-20T10:00:00Z', adminResponsavel: 'Admin Master' },
];

export function AdminCreditos() {
  const [activeTab, setActiveTab] = useState<'fila' | 'manual' | 'historico'>('fila');
  
  // States
  const [depositos, setDepositos] = useState<DepositRequest[]>(mockDepositos);
  const [saques, setSaques] = useState<WithdrawalRequest[]>(mockSaques);
  const [creditosManuais, setCreditosManuais] = useState<ManualCredit[]>(mockCreditosManuais);

  // Form Novo Crédito
  const [novoCredito, setNovoCredito] = useState({ usuario: '', valor: '', descricao: '' });

  // Pendências
  const depositosPendentes = depositos.filter(d => d.status === 'pending');
  const saquesPendentes = saques.filter(s => s.status === 'pending');

  // Ações Depósito
  const handleAprovarDeposito = (id: string) => {
    if (confirm('Aprovar este depósito? O saldo será creditado na carteira do usuário.')) {
      setDepositos(depositos.map(d => d.id === id ? { ...d, status: 'approved', adminResponsavel: 'Admin Master' } : d));
      alert('Depósito aprovado. Saldo creditado. Log "wallet.deposit_request.approved" registrado. Notificação enviada.');
    }
  };

  const handleRejeitarDeposito = (id: string) => {
    const nota = prompt('Motivo da rejeição (Nota Administrativa):');
    if (nota !== null) {
      setDepositos(depositos.map(d => d.id === id ? { ...d, status: 'rejected', adminResponsavel: 'Admin Master', notaAdmin: nota } : d));
      alert('Depósito rejeitado. Nenhum saldo foi alterado. Log "wallet.deposit_request.rejected" registrado. Notificação enviada.');
    }
  };

  // Ações Saque
  const handleAprovarSaque = (id: string) => {
    if (confirm('Aprovar este saque? O valor já foi debitado da carteira no momento da solicitação.')) {
      // Simula anexo de comprovante
      const comprovante = confirm('Deseja anexar um comprovante de pagamento agora?') ? 'comprovante-saque.png' : undefined;
      setSaques(saques.map(s => s.id === id ? { ...s, status: 'approved', adminResponsavel: 'Admin Master', comprovanteAdmin: comprovante } : s));
      alert('Saque aprovado. Log "wallet.withdrawal.approved" registrado. Notificação enviada.');
    }
  };

  const handleRejeitarSaque = (id: string) => {
    const nota = prompt('Motivo da rejeição (Nota Administrativa):');
    if (nota !== null) {
      if (confirm('ATENÇÃO: Rejeitar este saque fará o ESTORNO do valor de volta para a carteira do usuário. Confirmar?')) {
        setSaques(saques.map(s => s.id === id ? { ...s, status: 'rejected', adminResponsavel: 'Admin Master', notaAdmin: nota } : s));
        alert('Saque rejeitado. Valor estornado para a carteira. Log "wallet.withdrawal.rejected" registrado. Notificação enviada.');
      }
    }
  };

  // Ação Crédito Manual
  const handleCreditoManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoCredito.usuario || !novoCredito.valor || !novoCredito.descricao) {
      alert('Preencha todos os campos.');
      return;
    }
    
    if (confirm(`Confirmar crédito manual de ${formatCurrency(Number(novoCredito.valor))} para ${novoCredito.usuario}?`)) {
      const newCredit: ManualCredit = {
        id: `CRE-00${creditosManuais.length + 2}`,
        usuario: novoCredito.usuario,
        valor: Number(novoCredito.valor),
        descricao: novoCredito.descricao,
        data: new Date().toISOString(),
        adminResponsavel: 'Admin Master'
      };
      setCreditosManuais([newCredit, ...creditosManuais]);
      setNovoCredito({ usuario: '', valor: '', descricao: '' });
      alert('Crédito manual realizado. Saldo injetado na carteira. Log "wallet.credit_created" registrado. Notificação enviada.');
    }
  };

  const getStatusBadge = (status: RequestStatus) => {
    switch (status) {
      case 'pending': return <Badge variant="warning">Pendente</Badge>;
      case 'approved': return <Badge variant="success">Aprovado</Badge>;
      case 'rejected': return <Badge variant="destructive">Rejeitado</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-50">Central Financeira</h1>
        <p className="text-brand-400 text-sm">Esteira administrativa de entradas e saídas da carteira interna.</p>
      </div>

      {/* Alertas de Pendência no Topo */}
      {(depositosPendentes.length > 0 || saquesPendentes.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {depositosPendentes.length > 0 && (
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 flex items-center gap-4">
              <div className="bg-warning/20 p-2 rounded-full">
                <ArrowDownToLine className="w-6 h-6 text-warning" />
              </div>
              <div>
                <h3 className="text-warning font-bold">{depositosPendentes.length} Depósito(s) Pendente(s)</h3>
                <p className="text-sm text-brand-300">Aguardando aprovação para creditar saldo.</p>
              </div>
            </div>
          )}
          {saquesPendentes.length > 0 && (
            <div className="bg-danger/10 border border-danger/20 rounded-lg p-4 flex items-center gap-4">
              <div className="bg-danger/20 p-2 rounded-full">
                <ArrowUpFromLine className="w-6 h-6 text-danger" />
              </div>
              <div>
                <h3 className="text-danger font-bold">{saquesPendentes.length} Saque(s) Pendente(s)</h3>
                <p className="text-sm text-brand-300">Saldo já reservado. Aguardando pagamento e aprovação.</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Navegação */}
      <div className="flex gap-2 border-b border-brand-800 pb-2">
        <Button 
          variant={activeTab === 'fila' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('fila')}
          className={activeTab === 'fila' ? '' : 'text-brand-400'}
        >
          Fila Operacional
        </Button>
        <Button 
          variant={activeTab === 'manual' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('manual')}
          className={activeTab === 'manual' ? '' : 'text-brand-400'}
        >
          Novo Crédito Manual
        </Button>
        <Button 
          variant={activeTab === 'historico' ? 'default' : 'ghost'} 
          onClick={() => setActiveTab('historico')}
          className={activeTab === 'historico' ? '' : 'text-brand-400'}
        >
          Histórico Processado
        </Button>
      </div>

      {/* TAB: Fila Operacional */}
      {activeTab === 'fila' && (
        <div className="space-y-6">
          {/* Bloco 1: Solicitações de Depósito */}
          <Card className="border-warning/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowDownToLine className="w-5 h-5 text-warning" />
                Solicitações de Depósito
              </CardTitle>
              <CardDescription>Aprovar um depósito injeta saldo real na carteira do usuário.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-brand-400 uppercase bg-brand-900/50 border-y border-brand-800">
                    <tr>
                      <th className="px-6 py-4 font-medium">Data / ID</th>
                      <th className="px-6 py-4 font-medium">Usuário</th>
                      <th className="px-6 py-4 font-medium">Método</th>
                      <th className="px-6 py-4 font-medium">Valor</th>
                      <th className="px-6 py-4 font-medium">Comprovante</th>
                      <th className="px-6 py-4 font-medium text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {depositosPendentes.map((dep) => (
                      <tr key={dep.id} className="border-b border-brand-800/50 hover:bg-brand-800/30">
                        <td className="px-6 py-4">
                          <p className="text-brand-300">{formatDate(dep.data)}</p>
                          <p className="text-xs text-brand-500">{dep.id}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-brand-50">{dep.usuario}</p>
                          <p className="text-xs text-brand-400">{dep.email}</p>
                        </td>
                        <td className="px-6 py-4"><Badge variant="outline">{dep.metodo}</Badge></td>
                        <td className="px-6 py-4 font-mono font-medium text-success">{formatCurrency(dep.valor)}</td>
                        <td className="px-6 py-4">
                          {dep.comprovante ? (
                            <Button variant="link" size="sm" className="text-info h-auto p-0"><FileText className="w-4 h-4 mr-1"/> Ver anexo</Button>
                          ) : <span className="text-brand-500 text-xs">Nenhum</span>}
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <Button size="sm" variant="outline" className="text-success hover:text-success hover:bg-success/10 border-success/30" onClick={() => handleAprovarDeposito(dep.id)}>
                            <Check className="w-4 h-4 mr-1" /> Aprovar e Creditar
                          </Button>
                          <Button size="sm" variant="outline" className="text-danger hover:text-danger hover:bg-danger/10 border-danger/30" onClick={() => handleRejeitarDeposito(dep.id)}>
                            <X className="w-4 h-4 mr-1" /> Rejeitar
                          </Button>
                        </td>
                      </tr>
                    ))}
                    {depositosPendentes.length === 0 && (
                      <tr><td colSpan={6} className="px-6 py-8 text-center text-brand-400">Nenhum depósito pendente.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Bloco 3: Saques Pendentes */}
          <Card className="border-danger/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowUpFromLine className="w-5 h-5 text-danger" />
                Saques Pendentes
              </CardTitle>
              <CardDescription>O saldo já foi debitado da carteira. Rejeitar fará o estorno.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-brand-400 uppercase bg-brand-900/50 border-y border-brand-800">
                    <tr>
                      <th className="px-6 py-4 font-medium">Data / ID</th>
                      <th className="px-6 py-4 font-medium">Usuário</th>
                      <th className="px-6 py-4 font-medium">Wallet Destino</th>
                      <th className="px-6 py-4 font-medium">Valor</th>
                      <th className="px-6 py-4 font-medium">Obs. Cliente</th>
                      <th className="px-6 py-4 font-medium text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {saquesPendentes.map((saq) => (
                      <tr key={saq.id} className="border-b border-brand-800/50 hover:bg-brand-800/30">
                        <td className="px-6 py-4">
                          <p className="text-brand-300">{formatDate(saq.data)}</p>
                          <p className="text-xs text-brand-500">{saq.id}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-medium text-brand-50">{saq.usuario}</p>
                          <p className="text-xs text-brand-400">{saq.email}</p>
                        </td>
                        <td className="px-6 py-4 font-mono text-xs text-brand-300">{saq.wallet}</td>
                        <td className="px-6 py-4 font-mono font-medium text-danger">{formatCurrency(saq.valor)}</td>
                        <td className="px-6 py-4 text-xs text-brand-400 max-w-[150px] truncate" title={saq.observacaoCliente}>
                          {saq.observacaoCliente || '-'}
                        </td>
                        <td className="px-6 py-4 text-right space-x-2">
                          <Button size="sm" variant="outline" className="text-success hover:text-success hover:bg-success/10 border-success/30" onClick={() => handleAprovarSaque(saq.id)}>
                            <Check className="w-4 h-4 mr-1" /> Aprovar Saque
                          </Button>
                          <Button size="sm" variant="outline" className="text-danger hover:text-danger hover:bg-danger/10 border-danger/30" onClick={() => handleRejeitarSaque(saq.id)}>
                            <X className="w-4 h-4 mr-1" /> Rejeitar e Estornar
                          </Button>
                        </td>
                      </tr>
                    ))}
                    {saquesPendentes.length === 0 && (
                      <tr><td colSpan={6} className="px-6 py-8 text-center text-brand-400">Nenhum saque pendente.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB: Crédito Manual */}
      {activeTab === 'manual' && (
        <div className="space-y-6">
          {/* Bloco 2: Novo Crédito */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-gold-500" />
                Lançar Crédito Manual
              </CardTitle>
              <CardDescription>Injeta saldo diretamente na carteira do usuário, sem passar por solicitação de depósito.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreditoManual} className="space-y-4 max-w-2xl">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">E-mail ou ID do Usuário</label>
                    <Input 
                      required 
                      placeholder="ex: joao@example.com"
                      value={novoCredito.usuario}
                      onChange={e => setNovoCredito({...novoCredito, usuario: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Valor a Creditar (BRL)</label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400">R$</span>
                      <Input 
                        type="number" step="0.01" min="0.01" required className="pl-9 font-mono"
                        value={novoCredito.valor}
                        onChange={e => setNovoCredito({...novoCredito, valor: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-300">Descrição / Motivo</label>
                  <Input 
                    required 
                    placeholder="Ex: Ajuste de saldo, pagamento via PIX manual..."
                    value={novoCredito.descricao}
                    onChange={e => setNovoCredito({...novoCredito, descricao: e.target.value})}
                  />
                </div>
                <div className="pt-2">
                  <Button type="submit" className="w-full sm:w-auto">
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Lançar Crédito
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Bloco 4: Histórico Recente de Créditos */}
          <Card>
            <CardHeader>
              <CardTitle>Histórico Recente de Entradas</CardTitle>
              <CardDescription>Mostra créditos manuais e depósitos aprovados recentemente.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-brand-400 uppercase bg-brand-900/50 border-y border-brand-800">
                    <tr>
                      <th className="px-6 py-4 font-medium">Data</th>
                      <th className="px-6 py-4 font-medium">Usuário</th>
                      <th className="px-6 py-4 font-medium">Tipo</th>
                      <th className="px-6 py-4 font-medium">Valor</th>
                      <th className="px-6 py-4 font-medium">Descrição / Admin</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Misturando depósitos aprovados e créditos manuais para visualização */}
                    {[
                      ...depositos.filter(d => d.status === 'approved').map(d => ({ ...d, type: 'Depósito Aprovado', desc: d.notaAdmin })),
                      ...creditosManuais.map(c => ({ ...c, type: 'Crédito Manual', desc: c.descricao }))
                    ].sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()).map((item, i) => (
                      <tr key={i} className="border-b border-brand-800/50 hover:bg-brand-800/30">
                        <td className="px-6 py-4 text-brand-300">{formatDate(item.data)}</td>
                        <td className="px-6 py-4 font-medium text-brand-50">{item.usuario}</td>
                        <td className="px-6 py-4"><Badge variant={item.type === 'Crédito Manual' ? 'gold' : 'success'}>{item.type}</Badge></td>
                        <td className="px-6 py-4 font-mono font-medium text-success">{formatCurrency(item.valor)}</td>
                        <td className="px-6 py-4 text-xs text-brand-400">
                          <p>{item.desc}</p>
                          <p className="text-brand-500 mt-1">Por: {item.adminResponsavel}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* TAB: Histórico Processado */}
      {activeTab === 'historico' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* Bloco 5: Histórico de Depósitos */}
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Histórico de Depósitos</CardTitle>
              <CardDescription>Solicitações de depósito já processadas (Aprovadas ou Rejeitadas).</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-brand-400 uppercase bg-brand-900/50 border-y border-brand-800">
                    <tr>
                      <th className="px-6 py-4 font-medium">Data / ID</th>
                      <th className="px-6 py-4 font-medium">Usuário</th>
                      <th className="px-6 py-4 font-medium">Valor</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Admin / Nota</th>
                    </tr>
                  </thead>
                  <tbody>
                    {depositos.filter(d => d.status !== 'pending').sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()).map((dep) => (
                      <tr key={dep.id} className="border-b border-brand-800/50 hover:bg-brand-800/30">
                        <td className="px-6 py-4">
                          <p className="text-brand-300">{formatDate(dep.data)}</p>
                          <p className="text-xs text-brand-500">{dep.id}</p>
                        </td>
                        <td className="px-6 py-4 font-medium text-brand-50">{dep.usuario}</td>
                        <td className="px-6 py-4 font-mono font-medium text-brand-50">{formatCurrency(dep.valor)}</td>
                        <td className="px-6 py-4">{getStatusBadge(dep.status)}</td>
                        <td className="px-6 py-4 text-xs text-brand-400">
                          <p>{dep.notaAdmin || '-'}</p>
                          <p className="text-brand-500 mt-1">Por: {dep.adminResponsavel}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Bloco 6: Histórico de Saques */}
          <Card className="flex flex-col">
            <CardHeader>
              <CardTitle>Histórico de Saques</CardTitle>
              <CardDescription>Solicitações de saque já processadas (Aprovadas ou Rejeitadas/Estornadas).</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-brand-400 uppercase bg-brand-900/50 border-y border-brand-800">
                    <tr>
                      <th className="px-6 py-4 font-medium">Data / ID</th>
                      <th className="px-6 py-4 font-medium">Usuário</th>
                      <th className="px-6 py-4 font-medium">Valor</th>
                      <th className="px-6 py-4 font-medium">Status</th>
                      <th className="px-6 py-4 font-medium">Admin / Nota / Comp.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {saques.filter(s => s.status !== 'pending').sort((a, b) => new Date(b.data).getTime() - new Date(a.data).getTime()).map((saq) => (
                      <tr key={saq.id} className="border-b border-brand-800/50 hover:bg-brand-800/30">
                        <td className="px-6 py-4">
                          <p className="text-brand-300">{formatDate(saq.data)}</p>
                          <p className="text-xs text-brand-500">{saq.id}</p>
                        </td>
                        <td className="px-6 py-4 font-medium text-brand-50">{saq.usuario}</td>
                        <td className="px-6 py-4 font-mono font-medium text-brand-50">{formatCurrency(saq.valor)}</td>
                        <td className="px-6 py-4">{getStatusBadge(saq.status)}</td>
                        <td className="px-6 py-4 text-xs text-brand-400">
                          <p>{saq.notaAdmin || '-'}</p>
                          <p className="text-brand-500 mt-1">Por: {saq.adminResponsavel}</p>
                          {saq.comprovanteAdmin && (
                            <p className="text-info mt-1 flex items-center"><ImageIcon className="w-3 h-3 mr-1"/> Anexo salvo</p>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
