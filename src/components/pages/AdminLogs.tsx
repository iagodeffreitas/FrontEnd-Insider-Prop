import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Search, Filter, AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';
import { formatDate } from '../../lib/utils';
import { Button } from '../ui/button';

const mockLogs = [
  {
    id: 'LOG-1024',
    data: '2024-03-21T15:45:22Z',
    usuario: 'Maria Oliveira (Admin)',
    acao: 'Aprovação de Saque',
    detalhes: 'Saque de R$ 5.000,00 aprovado para João Silva (REQ-001)',
    nivel: 'Info',
    ip: '192.168.1.45',
  },
  {
    id: 'LOG-1023',
    data: '2024-03-21T14:30:10Z',
    usuario: 'Sistema',
    acao: 'Fechamento de Fase',
    detalhes: 'Fase 11 atingiu a meta de captação e foi fechada automaticamente.',
    nivel: 'Sucesso',
    ip: '127.0.0.1',
  },
  {
    id: 'LOG-1022',
    data: '2024-03-21T10:15:05Z',
    usuario: 'Carlos Santos',
    acao: 'Tentativa de Login Falha',
    detalhes: 'Senha incorreta (3ª tentativa)',
    nivel: 'Aviso',
    ip: '200.15.45.89',
  },
  {
    id: 'LOG-1021',
    data: '2024-03-20T22:05:11Z',
    usuario: 'Sistema',
    acao: 'Erro de Integração PIX',
    detalhes: 'Falha de comunicação com a API do banco central. Timeout.',
    nivel: 'Erro',
    ip: '127.0.0.1',
  },
  {
    id: 'LOG-1020',
    data: '2024-03-20T18:20:00Z',
    usuario: 'João Silva',
    acao: 'Novo Aporte',
    detalhes: 'Aporte de R$ 10.000,00 na Fase 12 confirmado.',
    nivel: 'Sucesso',
    ip: '177.45.12.90',
  },
];

export function AdminLogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterNivel, setFilterNivel] = useState('Todos');

  const filteredLogs = mockLogs.filter(log => {
    const matchesSearch = log.acao.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          log.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          log.detalhes.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesNivel = filterNivel === 'Todos' || log.nivel === filterNivel;
    
    return matchesSearch && matchesNivel;
  });

  const getNivelIcon = (nivel: string) => {
    switch (nivel) {
      case 'Info': return <Info className="w-4 h-4 text-info" />;
      case 'Aviso': return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'Erro': return <XCircle className="w-4 h-4 text-danger" />;
      case 'Sucesso': return <CheckCircle className="w-4 h-4 text-success" />;
      default: return <Info className="w-4 h-4 text-brand-400" />;
    }
  };

  const getNivelBadgeVariant = (nivel: string) => {
    switch (nivel) {
      case 'Info': return 'secondary';
      case 'Aviso': return 'warning';
      case 'Erro': return 'destructive';
      case 'Sucesso': return 'success';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-brand-50">Logs do Sistema</h1>
        <p className="text-brand-400 text-sm">Auditoria e registro de atividades da plataforma.</p>
      </div>

      <Card>
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-400" />
            <Input 
              placeholder="Buscar em logs..." 
              className="pl-9 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
            {['Todos', 'Info', 'Sucesso', 'Aviso', 'Erro'].map(nivel => (
              <Button 
                key={nivel}
                variant={filterNivel === nivel ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterNivel(nivel)}
                className="whitespace-nowrap"
              >
                {nivel}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-brand-400 uppercase bg-brand-900/50 border-b border-brand-800">
                <tr>
                  <th className="px-6 py-4 font-medium">Data / Hora</th>
                  <th className="px-6 py-4 font-medium">Nível</th>
                  <th className="px-6 py-4 font-medium">Usuário</th>
                  <th className="px-6 py-4 font-medium">Ação</th>
                  <th className="px-6 py-4 font-medium">Detalhes</th>
                  <th className="px-6 py-4 font-medium">IP</th>
                </tr>
              </thead>
              <tbody>
                {filteredLogs.map((log) => (
                  <tr key={log.id} className="border-b border-brand-800/50 hover:bg-brand-800/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-brand-300">
                      {formatDate(log.data)} <br/>
                      <span className="text-xs text-brand-400">
                        {new Date(log.data).toLocaleTimeString('pt-BR')}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={getNivelBadgeVariant(log.nivel)} className="flex w-fit items-center gap-1">
                        {getNivelIcon(log.nivel)}
                        {log.nivel}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 font-medium text-brand-50 whitespace-nowrap">
                      {log.usuario}
                    </td>
                    <td className="px-6 py-4 font-medium text-brand-50 whitespace-nowrap">
                      {log.acao}
                    </td>
                    <td className="px-6 py-4 text-brand-300 max-w-xs truncate" title={log.detalhes}>
                      {log.detalhes}
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-brand-400">
                      {log.ip}
                    </td>
                  </tr>
                ))}
                {filteredLogs.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-brand-400">
                      Nenhum log encontrado para os filtros atuais.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
