import { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, User, AlertCircle } from 'lucide-react';
import LogoMinuano from '../../imports/Logo_Minuano_-_degrade_com_fundo_branco__11-03-2024__fundo_transparente.png';

interface LoginFormProps {
  onLogin?: (role: 'chefe' | 'admin') => void;
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Strict client-side validation
    if (credentials.username === 'escoteiro' && credentials.password === 'escoteiro123') {
      if (onLogin) {
        onLogin('chefe');
      }
    } else {
      setError('Usuário ou senha inválidos. Verifique suas credenciais e tente novamente.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full"
      >
        {/* Logo e Título */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <img
              src={LogoMinuano}
              alt="71º Grupo de Escoteiros Minuano"
              className="h-24 w-auto object-contain"
            />
          </div>
          <h1 className="text-primary mb-2">Área Restrita</h1>
          <p className="text-muted-foreground">
            71º Grupo de Escoteiros Minuano
          </p>
        </div>

        {/* Formulário de Login */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" className="flex items-center gap-2 text-foreground mb-2">
                <User size={18} className="text-primary" />
                Usuário
              </label>
              <input
                type="text"
                id="username"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Digite seu usuário"
              />
            </div>

            <div>
              <label htmlFor="password" className="flex items-center gap-2 text-foreground mb-2">
                <Lock size={18} className="text-primary" />
                Senha
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="Digite sua senha"
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full px-8 py-4 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors rounded-lg"
            >
              Acessar
            </button>
          </form>

          {/* Informações de Acesso */}
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex gap-3">
              <AlertCircle className="text-primary flex-shrink-0 mt-0.5" size={20} />
              <div className="text-sm text-muted-foreground">
                <p className="mb-2">
                  <strong className="text-foreground">Acesso exclusivo para a equipe de gestão</strong>
                </p>
                <ul className="space-y-1 text-xs">
                  <li>• Chefes e assistentes de seção</li>
                  <li>• Diretoria e coordenadores</li>
                  <li>• Membros administrativos</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
