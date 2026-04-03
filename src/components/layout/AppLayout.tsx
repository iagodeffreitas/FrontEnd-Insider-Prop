import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Wallet, 
  Bell, 
  User, 
  Settings, 
  LogOut, 
  Menu,
  X,
  Users,
  Package,
  CreditCard,
  Activity,
  ShieldAlert
} from 'lucide-react';
import { Button } from '../ui/button';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

interface AppLayoutProps {
  navItems: NavItem[];
  basePath: string;
}

export function AppLayout({ navItems, basePath }: AppLayoutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Aqui você pode adicionar a lógica de limpar tokens, estado global, etc.
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-brand-950 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-brand-800 bg-brand-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gold-500 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-brand-950" />
          </div>
          <span className="font-bold text-lg tracking-tight">InsiderTrader</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-brand-900 border-r border-brand-800 transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0 flex flex-col",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 hidden md:flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gold-500 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-brand-950" />
          </div>
          <span className="font-bold text-xl tracking-tight">InsiderTrader</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href || (item.href !== basePath && location.pathname.startsWith(item.href));
            return (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-brand-800 text-gold-500" 
                    : "text-brand-300 hover:bg-brand-800/50 hover:text-brand-50"
                )}
              >
                <item.icon className={cn("w-5 h-5", isActive ? "text-gold-500" : "text-brand-400")} />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-brand-800">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-brand-700 flex items-center justify-center">
              <User className="w-4 h-4 text-brand-300" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-brand-50 truncate">João Silva</p>
              <p className="text-xs text-brand-400 truncate">joao@example.com</p>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="text-brand-400 hover:text-danger"
              onClick={handleLogout}
              title="Sair"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-brand-950/80 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
