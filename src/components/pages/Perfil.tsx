import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { User, Mail, Phone, Lock, Wallet, ShieldCheck } from 'lucide-react';

export function Perfil() {
  const [isEditing, setIsEditing] = useState(false);
  
  const [profileData, setProfileData] = useState({
    nome: 'João Silva',
    email: 'joao@example.com',
    telefone: '(11) 98765-4321',
    wallet: '0x1234567890abcdef1234567890abcdef12345678'
  });

  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    alert('Perfil atualizado com sucesso!');
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      alert('As novas senhas não coincidem.');
      return;
    }
    setPasswords({ current: '', new: '', confirm: '' });
    alert('Senha alterada com sucesso!');
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-brand-50 flex items-center gap-2">
          <User className="w-6 h-6 text-gold-500" />
          Meu Perfil
        </h1>
        <p className="text-brand-400 text-sm">Gerencie suas informações pessoais e configurações de segurança.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Coluna Principal: Dados Pessoais */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Dados Pessoais</CardTitle>
                <CardDescription>Informações básicas da sua conta.</CardDescription>
              </div>
              <Button 
                variant={isEditing ? "outline" : "default"} 
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancelar' : 'Editar Dados'}
              </Button>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300 flex items-center gap-2">
                      <User className="w-4 h-4 text-brand-400" />
                      Nome Completo
                    </label>
                    <Input 
                      value={profileData.nome}
                      onChange={e => setProfileData({...profileData, nome: e.target.value})}
                      disabled={!isEditing}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300 flex items-center gap-2">
                      <Phone className="w-4 h-4 text-brand-400" />
                      Telefone
                    </label>
                    <Input 
                      value={profileData.telefone}
                      onChange={e => setProfileData({...profileData, telefone: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-300 flex items-center gap-2">
                    <Mail className="w-4 h-4 text-brand-400" />
                    E-mail
                  </label>
                  <Input 
                    type="email"
                    value={profileData.email}
                    disabled // Email geralmente não é editável diretamente ou requer fluxo específico
                    className="bg-brand-900/50 text-brand-400"
                  />
                  <p className="text-xs text-brand-500">Para alterar seu e-mail, entre em contato com o suporte.</p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-300 flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-brand-400" />
                    Carteira BEP20 (USDT)
                  </label>
                  <Input 
                    value={profileData.wallet}
                    onChange={e => setProfileData({...profileData, wallet: e.target.value})}
                    disabled={!isEditing}
                    className="font-mono text-sm"
                    placeholder="0x..."
                  />
                  <p className="text-xs text-brand-500">Endereço utilizado para receber seus saques.</p>
                </div>

                {isEditing && (
                  <div className="pt-4 flex justify-end">
                    <Button type="submit">Salvar Alterações</Button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Segurança</CardTitle>
              <CardDescription>Atualize sua senha de acesso.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-brand-300 flex items-center gap-2">
                    <Lock className="w-4 h-4 text-brand-400" />
                    Senha Atual
                  </label>
                  <Input 
                    type="password"
                    value={passwords.current}
                    onChange={e => setPasswords({...passwords, current: e.target.value})}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Nova Senha</label>
                    <Input 
                      type="password"
                      value={passwords.new}
                      onChange={e => setPasswords({...passwords, new: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-brand-300">Confirmar Nova Senha</label>
                    <Input 
                      type="password"
                      value={passwords.confirm}
                      onChange={e => setPasswords({...passwords, confirm: e.target.value})}
                      required
                    />
                  </div>
                </div>
                <div className="pt-2">
                  <Button type="submit" variant="outline">Atualizar Senha</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Coluna Lateral: Status da Conta */}
        <div className="space-y-6">
          <Card className="bg-brand-900 border-brand-800">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-24 h-24 rounded-full bg-brand-800 flex items-center justify-center border-4 border-brand-950 shadow-xl">
                  <User className="w-12 h-12 text-brand-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-50">{profileData.nome}</h3>
                  <p className="text-sm text-brand-400">Membro desde Março de 2024</p>
                </div>
                <div className="w-full pt-4 border-t border-brand-800">
                  <div className="flex items-center justify-center gap-2 text-success">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="text-sm font-medium">Conta Verificada</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
