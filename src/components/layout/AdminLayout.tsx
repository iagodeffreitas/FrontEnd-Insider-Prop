import React from 'react';
import { AppLayout } from './AppLayout';
import { LayoutDashboard, Users, Package, CreditCard, Activity, ShieldAlert } from 'lucide-react';

const adminNavItems = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Usuários', href: '/admin/usuarios', icon: Users },
  { name: 'Produtos', href: '/admin/produtos', icon: Package },
  { name: 'Créditos', href: '/admin/creditos', icon: CreditCard },
  { name: 'Fases', href: '/admin/fases', icon: Activity },
  { name: 'Logs', href: '/admin/logs', icon: ShieldAlert },
];

export function AdminLayout() {
  return <AppLayout navItems={adminNavItems} basePath="/admin" />;
}
