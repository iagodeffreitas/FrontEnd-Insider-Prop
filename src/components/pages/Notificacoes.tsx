import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Bell, Check, Trash2, ArrowDownToLine, ArrowUpFromLine, TrendingUp, Info } from 'lucide-react';
import { formatDate } from '../../lib/utils';

interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'deposit' | 'withdrawal' | 'investment' | 'system';
}

const mockNotifications: Notification[] = [
  {
    id: 'NOT-001',
    title: 'Depósito Aprovado',
    message: 'Seu depósito de R$ 15.000,00 foi aprovado e o saldo já está disponível na sua carteira.',
    date: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    read: false,
    type: 'deposit'
  },
  {
    id: 'NOT-002',
    title: 'Nova Oportunidade: Hantec Pro',
    message: 'Um novo lote de cotas para a mesa Hantec Pro acabou de ser liberado. Aproveite!',
    date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    read: false,
    type: 'investment'
  },
  {
    id: 'NOT-003',
    title: 'Saque Solicitado',
    message: 'Sua solicitação de saque de R$ 2.500,00 está em análise pela nossa equipe.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    read: true,
    type: 'withdrawal'
  },
  {
    id: 'NOT-004',
    title: 'Bem-vindo ao InsiderTrader',
    message: 'Sua conta foi criada com sucesso. Complete seu perfil para começar a investir.',
    date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    read: true,
    type: 'system'
  }
];

export function Notificacoes() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'deposit': return <ArrowDownToLine className="w-5 h-5 text-success" />;
      case 'withdrawal': return <ArrowUpFromLine className="w-5 h-5 text-warning" />;
      case 'investment': return <TrendingUp className="w-5 h-5 text-gold-500" />;
      default: return <Info className="w-5 h-5 text-info" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-brand-50 flex items-center gap-2">
            <Bell className="w-6 h-6 text-gold-500" />
            Notificações
          </h1>
          <p className="text-brand-400 text-sm">Acompanhe as atualizações da sua conta e investimentos.</p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" onClick={handleMarkAllAsRead}>
            <Check className="w-4 h-4 mr-2" />
            Marcar todas como lidas
          </Button>
        )}
      </div>

      <Card>
        <CardHeader className="border-b border-brand-800 pb-4">
          <div className="flex items-center justify-between">
            <CardTitle>Caixa de Entrada</CardTitle>
            {unreadCount > 0 && (
              <Badge variant="gold">{unreadCount} não lida{unreadCount !== 1 ? 's' : ''}</Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          {notifications.length === 0 ? (
            <div className="p-8 text-center text-brand-400">
              <Bell className="w-12 h-12 mx-auto mb-4 opacity-20" />
              <p>Você não tem nenhuma notificação no momento.</p>
            </div>
          ) : (
            <div className="divide-y divide-brand-800">
              {notifications.map((notification) => (
                <div 
                  key={notification.id} 
                  className={`p-4 sm:p-6 flex gap-4 transition-colors ${notification.read ? 'bg-transparent' : 'bg-brand-800/30'}`}
                >
                  <div className="mt-1 shrink-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${notification.read ? 'bg-brand-800' : 'bg-brand-700'}`}>
                      {getIcon(notification.type)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-1">
                      <h3 className={`text-sm font-medium ${notification.read ? 'text-brand-300' : 'text-brand-50'}`}>
                        {notification.title}
                      </h3>
                      <span className="text-xs text-brand-500 whitespace-nowrap">
                        {formatDate(notification.date)}
                      </span>
                    </div>
                    <p className={`text-sm ${notification.read ? 'text-brand-400' : 'text-brand-300'}`}>
                      {notification.message}
                    </p>
                    <div className="mt-3 flex gap-3">
                      {!notification.read && (
                        <button 
                          onClick={() => handleMarkAsRead(notification.id)}
                          className="text-xs text-info hover:text-blue-400 font-medium transition-colors"
                        >
                          Marcar como lida
                        </button>
                      )}
                      <button 
                        onClick={() => handleDelete(notification.id)}
                        className="text-xs text-danger hover:text-red-400 font-medium transition-colors"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
