import React from 'react';
import { AppLayout } from './AppLayout';
import { LayoutDashboard, TrendingUp, Wallet, Bell, User, Briefcase } from 'lucide-react';

const userNavItems = [
  { name: 'Dashboard', href: '/app', icon: LayoutDashboard },
  { name: 'Oportunidades', href: '/app/oportunidades', icon: TrendingUp },
  { name: 'Meus Investimentos', href: '/app/investimentos', icon: Briefcase },
  { name: 'Carteira', href: '/app/carteira', icon: Wallet },
  { name: 'Notificações', href: '/app/notificacoes', icon: Bell },
  { name: 'Perfil', href: '/app/perfil', icon: User },
];

export function UserLayout() {
  return <AppLayout navItems={userNavItems} basePath="/app" />;
}
