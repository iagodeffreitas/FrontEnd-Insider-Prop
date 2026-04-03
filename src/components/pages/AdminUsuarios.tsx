import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Search, Edit2, Trash2, Shield, User, Lock, Unlock, ShieldAlert, X, Save, AlertTriangle } from 'lucide-react';
import { formatDate, formatCurrency } from '../../lib/utils';

interface Usuario {
  id: string;
  nome: string;
  email: string;
  role: 'Admin' | 'Usuario';
  saldo: number;
  cotas: number;
  ultimoLogin: string;
  status: 'Ativo' | 'Bloqueado';
  walletBEP20?: string;
}

const mockUsuarios: Usuario[] = [
  {
    id: 'USR-001',
    nome: 'João Silva',
    email: 'joao@example.com',
    role: 'Usuario',
    saldo: 12500.00,
    cotas: 3,
    ultimoLogin: '2024-03-21T10:30:00Z',
    status: 'Ativo',
    walletBEP20: '0x1234567890123456789012345678901234567890'
  },
  {
    id: 'USR-002',
    nome: 'Maria Oliveira',
    email: 'maria@example.com',
    role: 'Admin',
    saldo: 0,
    cotas: 0,
    ultimoLogin: '2024-03-21T14:15:00Z',
    status: 'Ativo',
  },
  {
    id: 'USR-003',
    nome: 'Carlos Santos',
    email: 'carlos@example.com',
    role: 'Usuario',
    saldo: 5000.00,
    cotas: 1,
    ultimoLogin: '2024-03-15T09:00:00Z',
    status: 'Bloqueado',
  },
  {
    id: 'USR-004',
    nome: 'Ana Costa',
    email: 'ana@example.com',
    role: 'Usuario',
    saldo: 25000.00,
    cotas: 5,
    ultimoLogin: '2024-03-20T11:45:00Z',
    status: 'Ativo',
  },
];

// Simulando o ID do admin logado para regras de negócio
const CURRENT_ADMIN_ID = 'USR-002';

export function AdminUsuarios() {
  const [searchTerm, setSearchTerm] = useState('');
  const [usuarios, setUsuarios] = useState<Usuario[]>(mockUsuarios);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<Usuario | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    saldo: 0,
    walletBEP20: ''
  });

  const filteredUsuarios = usuarios.filter(u => 
    u.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenEdit = (usuario: Usuario) => {
    setEditingUser(usuario);
    setFormData({
      nome: usuario.nome,
      email: usuario.email,
      senha: '', // Senha não é preenchida, apenas para alteração
      saldo: usuario.saldo,
      walletBEP20: usuario.walletBEP20 || ''
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingUser(null);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validações básicas
    if (formData.nome.length < 3) {
      alert("O nome precisa ter no mínimo 3 caracteres.");
      return;
    }
    if (formData.saldo < 0) {
      alert("O saldo não pode ser negativo.");
      return;
    }
    if (formData.walletBEP20 && !/^0x[a-fA-F0-9]{40}$/.test(formData.walletBEP20)) {
      alert("A wallet BEP20 precisa estar no formato correto (0x... com 42 caracteres).");
      return;
    }
    if (formData.senha) {
      if (formData.senha.length < 8 || !/[A-Z]/.test(formData.senha) || !/[!@#$%^&*(),.?":{}|<>]/.test(formData.senha)) {
        alert("A senha precisa ter no mínimo 8 caracteres, 1 letra maiúscula e 1 caractere especial.");
        return;
      }
    }

    // Simulação de salvamento e log
    let logMessage = `Usuário ${editingUser?.id} atualizado.`;
    if (editingUser?.saldo !== formData.saldo) {
      logMessage += ` Saldo alterado de ${formatCurrency(editingUser?.saldo || 0)} para ${formatCurrency(formData.saldo)}. Transação gerada.`;
    }

    alert(logMessage + " (Simulação de salvamento no backend)");
    
    // Atualiza estado local para refletir na UI
    setUsuarios(usuarios.map(u => 
      u.id === editingUser?.id 
        ? { ...u, nome: formData.nome, email: formData.email, saldo: formData.saldo, walletBEP20: formData.walletBEP20 }
        : u
    ));
    
    handleCloseModal();
  };

  const handleToggleStatus = (usuario: Usuario) => {
    if (usuario.id === CURRENT_ADMIN_ID) {
      alert("Você não pode bloquear sua própria conta.");
      return;
    }
    
    const adminsAtivos = usuarios.filter(u => u.role === 'Admin' && u.status === 'Ativo');
    if (usuario.role === 'Admin' && usuario.status === 'Ativo' && adminsAtivos.length <= 1) {
      alert("Não é permitido bloquear o último admin ativo da plataforma.");
      return;
    }

    const novoStatus = usuario.status === 'Ativo' ? 'Bloqueado' : 'Ativo';
    if (confirm(`Tem certeza que deseja ${novoStatus === 'Bloqueado' ? 'bloquear' : 'desbloquear'} o usuário ${usuario.nome}?`)) {
      setUsuarios(usuarios.map(u => u.id === usuario.id ? { ...u, status: novoStatus } : u));
      alert(`Status alterado para ${novoStatus}. Log registrado. Notificação enviada.`);
    }
  };

  const handlePromoteAdmin = (usuario: Usuario) => {
    if (usuario.role === 'Admin') return;

    if (confirm(`Tem certeza que deseja promover ${usuario.nome} a Administrador? Esta ação concede acesso total ao sistema.`)) {
      setUsuarios(usuarios.map(u => u.id === usuario.id ? { ...u, role: 'Admin', status: 'Ativo' } : u));
      alert(`Usuário promovido a Admin. Status alterado para Ativo. Log registrado. Notificação enviada.`);
    }
  };

  const handleDelete = (usuario: Usuario) => {
    if (usuario.id === CURRENT_ADMIN_ID) {
      alert("Você não pode excluir sua própria conta.");
      return;
    }

    const adminsAtivos = usuarios.filter(u => u.role === 'Admin' && u.status === 'Ativo');
    if (usuario.role === 'Admin' && usuario.status === 'Ativo' && adminsAtivos.length <= 1) {
      alert("Não é permitido excluir o último admin ativo da plataforma.");
      return;
    }

    if (confirm(`ATENÇÃO: Tem certeza que deseja excluir logicamente o usuário ${usuario.nome}? A conta será bloqueada e o e-mail arquivado.`)) {
      // Simula exclusão lógica removendo da lista visível
      setUsuarios(usuarios.filter(u => u.id !== usuario.id));
      alert(`Usuário excluído logicamente. E-mail arquivado. Log registrado.`);
    }
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-50">Governança de Usuários</h1>
          <p className="text-brand-400 text-sm">Administre identidade, acesso, privilégios e saldos da base.</p>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
            <Input 
              placeholder="Buscar por nome ou e-mail..." 
              className="pl-9 w-full sm:w-80"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-brand-400 uppercase bg-brand-900/50 border-b border-brand-800">
                <tr>
                  <th className="px-6 py-4 font-medium">Usuário</th>
                  <th className="px-6 py-4 font-medium">Perfil</th>
                  <th className="px-6 py-4 font-medium">Saldo Interno</th>
                  <th className="px-6 py-4 font-medium text-center">Cotas Ativas</th>
                  <th className="px-6 py-4 font-medium">Último Login</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsuarios.map((usuario) => (
                  <tr key={usuario.id} className="border-b border-brand-800/50 hover:bg-brand-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${usuario.role === 'Admin' ? 'bg-brand-800' : 'bg-brand-900'}`}>
                          {usuario.role === 'Admin' ? <Shield className="w-4 h-4 text-gold-500" /> : <User className="w-4 h-4 text-brand-400" />}
                        </div>
                        <div>
                          <p className="font-medium text-brand-50">{usuario.nome}</p>
                          <p className="text-xs text-brand-400">{usuario.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={usuario.role === 'Admin' ? 'gold' : 'secondary'}>
                        {usuario.role}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 font-mono font-medium text-brand-50">
                      {formatCurrency(usuario.saldo)}
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-brand-300">
                      {usuario.cotas}
                    </td>
                    <td className="px-6 py-4 text-brand-300 whitespace-nowrap">
                      {formatDate(usuario.ultimoLogin)} <br/>
                      <span className="text-xs text-brand-400">{new Date(usuario.ultimoLogin).toLocaleTimeString('pt-BR')}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge 
                        variant={usuario.status === 'Ativo' ? 'success' : 'destructive'}
                      >
                        {usuario.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right space-x-1 whitespace-nowrap">
                      <Button variant="ghost" size="icon" className="text-brand-400 hover:text-brand-50" title="Editar Conta" onClick={() => handleOpenEdit(usuario)}>
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className={`text-brand-400 ${usuario.status === 'Ativo' ? 'hover:text-warning' : 'hover:text-success'}`} 
                        title={usuario.status === 'Ativo' ? 'Bloquear' : 'Desbloquear'}
                        onClick={() => handleToggleStatus(usuario)}
                      >
                        {usuario.status === 'Ativo' ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
                      </Button>

                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-brand-400 hover:text-gold-500" 
                        title="Tornar Admin"
                        disabled={usuario.role === 'Admin'}
                        onClick={() => handlePromoteAdmin(usuario)}
                      >
                        <ShieldAlert className="w-4 h-4" />
                      </Button>

                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-brand-400 hover:text-danger" 
                        title="Excluir (Lógico)"
                        onClick={() => handleDelete(usuario)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {filteredUsuarios.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-brand-400">
                      Nenhum usuário encontrado.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Modal de Edição */}
      {isModalOpen && editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-950/80 backdrop-blur-sm">
          <Card className="w-full max-w-lg shadow-2xl border-brand-700">
            <CardHeader className="flex flex-row items-start justify-between border-b border-brand-800/50 pb-4">
              <div>
                <CardTitle className="text-xl">Editar Usuário</CardTitle>
                <p className="text-sm text-brand-400 mt-1">ID: {editingUser.id}</p>
              </div>
              <Button variant="ghost" size="icon" onClick={handleCloseModal}>
                <X className="w-5 h-5" />
              </Button>
            </CardHeader>
            
            <CardContent className="p-6">
              <form onSubmit={handleSaveEdit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-300">Nome Completo</label>
                  <Input 
                    required
                    minLength={3}
                    value={formData.nome}
                    onChange={(e) => setFormData({...formData, nome: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-300">E-mail</label>
                  <Input 
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-300">Nova Senha</label>
                  <Input 
                    type="password"
                    placeholder="Deixe em branco para não alterar"
                    value={formData.senha}
                    onChange={(e) => setFormData({...formData, senha: e.target.value})}
                  />
                  <p className="text-xs text-brand-400">Mín. 8 caracteres, 1 maiúscula, 1 especial.</p>
                </div>

                <div className="space-y-2 pt-2 border-t border-brand-800/50">
                  <label className="text-sm font-medium text-brand-300 flex items-center gap-2">
                    Saldo em BRL
                    <span title="Atenção: Alterar saldo gera transação financeira">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                    </span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-400">R$</span>
                    <Input 
                      type="number"
                      step="0.01"
                      min="0"
                      required
                      className="pl-9 font-mono"
                      value={formData.saldo}
                      onChange={(e) => setFormData({...formData, saldo: Number(e.target.value)})}
                    />
                  </div>
                  <p className="text-xs text-warning">Atenção: Alterar o saldo criará uma transação auditável no ledger.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-300">Wallet BEP20</label>
                  <Input 
                    placeholder="0x..."
                    value={formData.walletBEP20}
                    onChange={(e) => setFormData({...formData, walletBEP20: e.target.value})}
                    className="font-mono text-sm"
                  />
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <Button type="button" variant="outline" onClick={handleCloseModal}>
                    Cancelar
                  </Button>
                  <Button type="submit">
                    <Save className="w-4 h-4 mr-2" /> Salvar Alterações
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

