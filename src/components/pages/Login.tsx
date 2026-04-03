import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login and redirect to app
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-brand-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="w-12 h-12 rounded-lg bg-gold-500 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-brand-950" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-brand-50">
          InsiderTrader
        </h2>
        <p className="mt-2 text-center text-sm text-brand-400">
          Acesse sua conta para gerenciar seus investimentos
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card className="bg-brand-900/80 border-brand-800">
          <CardContent className="py-8 px-4 sm:px-10">
            <form className="space-y-6" onSubmit={handleLogin}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-brand-300">
                  E-mail
                </label>
                <div className="mt-1">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-brand-300">
                  Senha
                </label>
                <div className="mt-1">
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    required
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-gold-500 focus:ring-gold-500 border-brand-700 rounded bg-brand-900"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-brand-300">
                    Lembrar-me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-gold-500 hover:text-gold-400">
                    Esqueceu a senha?
                  </a>
                </div>
              </div>

              <div>
                <Button type="submit" className="w-full">
                  Entrar
                </Button>
              </div>
            </form>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-brand-800" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-brand-900 text-brand-400">
                    Ou
                  </span>
                </div>
              </div>

              <div className="mt-6 text-center space-y-2">
                <p className="text-sm text-brand-400">
                  Ainda não tem uma conta?{' '}
                  <a href="#" className="font-medium text-gold-500 hover:text-gold-400">
                    Cadastre-se
                  </a>
                </p>
                <div className="pt-2 flex flex-col gap-2">
                  <p className="text-sm text-brand-400">
                    Acesso Usuário?{' '}
                    <button onClick={() => navigate('/app')} className="font-medium text-success hover:text-green-400">
                      Entrar como Usuário
                    </button>
                  </p>
                  <p className="text-sm text-brand-400">
                    Acesso Admin?{' '}
                    <button onClick={() => navigate('/admin')} className="font-medium text-info hover:text-blue-400">
                      Entrar como Admin
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
