/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserLayout } from './components/layout/UserLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { UserDashboard } from './components/pages/UserDashboard';
import { Oportunidades } from './components/pages/Oportunidades';
import { MeusInvestimentos } from './components/pages/MeusInvestimentos';
import { Carteira } from './components/pages/Carteira';
import { Notificacoes } from './components/pages/Notificacoes';
import { Perfil } from './components/pages/Perfil';
import { AdminDashboard } from './components/pages/AdminDashboard';
import { AdminFases } from './components/pages/AdminFases';
import { AdminCreditos } from './components/pages/AdminCreditos';
import { AdminUsuarios } from './components/pages/AdminUsuarios';
import { AdminProdutos } from './components/pages/AdminProdutos';
import { AdminLogs } from './components/pages/AdminLogs';
import { Login } from './components/pages/Login';

// Placeholder components for routes
const Placeholder = ({ title }: { title: string }) => (
  <div className="flex flex-col items-center justify-center h-64 text-brand-400">
    <h2 className="text-2xl font-semibold text-brand-50 mb-2">{title}</h2>
    <p>Em desenvolvimento...</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        
        {/* User Routes */}
        <Route path="/app" element={<UserLayout />}>
          <Route index element={<UserDashboard />} />
          <Route path="oportunidades" element={<Oportunidades />} />
          <Route path="investimentos" element={<MeusInvestimentos />} />
          <Route path="carteira" element={<Carteira />} />
          <Route path="notificacoes" element={<Notificacoes />} />
          <Route path="perfil" element={<Perfil />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="usuarios" element={<AdminUsuarios />} />
          <Route path="produtos" element={<AdminProdutos />} />
          <Route path="creditos" element={<AdminCreditos />} />
          <Route path="fases" element={<AdminFases />} />
          <Route path="logs" element={<AdminLogs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
