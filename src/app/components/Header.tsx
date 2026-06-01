import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LogoMinuano from '../../imports/Logo_Minuano_-_degrade_com_fundo_branco__11-03-2024__fundo_transparente.png';

interface HeaderProps {
  currentPage?: string;
}

export function Header({ currentPage = 'home' }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    {
      label: 'Quem somos',
      href: '#quem-somos',
      submenu: [
        { label: 'Escoteiros do Brasil', href: '#escoteiros-brasil' },
        { label: 'Nossa Missão', href: '#nossa-missao' },
        { label: 'Nosso Patrono', href: '#nosso-patrono' },
        { label: 'Nossa Sede', href: '#nossa-sede' },
      ],
    },
    {
      label: 'Escotismo',
      href: '#escotismo',
      submenu: [
        { label: 'Princípios', href: '#principios' },
        { label: 'Métodos', href: '#metodos' },
        { label: 'Lema', href: '#lema' },
        { label: 'Ramos', href: '#ramos' },
        { label: 'Modalidades', href: '#modalidades' },
        { label: 'Especialidades', href: '#especialidades' },
        { label: 'Como me inscrever', href: '#inscrever' },
      ],
    },
    {
      label: 'Ramos',
      href: '#ramos',
      submenu: [
        { label: 'Lobinhos', href: '#lobinhos' },
        { label: 'Escoteiros', href: '#escoteiros' },
        { label: 'Sênior', href: '#senior' },
        { label: 'Pioneiros', href: '#pioneiros' },
      ],
    },
    {
      label: 'Nossas Atividades',
      href: '#atividades',
      submenu: [
        { label: 'Calendário', href: '#calendario' },
        { label: 'Agenda', href: '#agenda' },
        { label: 'Atividades Realizadas', href: '#atividades-realizadas' },
        { label: 'Galeria', href: '#galeria' },
      ],
    },
    { label: 'Doe Agora', href: '#doe' },
    { label: 'Downloads', href: '#downloads' },
    { label: 'Parceiros', href: '#parceiros' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo e Nome */}
          <div className="flex items-center gap-4">
            <img
              src={LogoMinuano}
              alt="71º Grupo de Escoteiros Minuano"
              className="h-14 w-auto object-contain"
            />
            <div className="hidden sm:block">
              <h1 className="text-lg text-primary leading-tight">71º GE Minuano</h1>
              <p className="text-sm text-muted-foreground leading-tight">São Paulo - SP</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {menuItems.map((item) => (
              <div key={item.label} className="relative group">
                <a
                  href={item.href}
                  className="px-3 py-2 text-sm text-foreground hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  {item.label}
                  {'submenu' in item && (
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  )}
                </a>
                {'submenu' in item && (
                  <div className="absolute left-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="bg-white rounded-lg shadow-xl border border-border py-2 min-w-[200px]">
                      {item.submenu.map((subitem) => (
                        <a
                          key={subitem.label}
                          href={subitem.href}
                          className="block px-4 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                        >
                          {subitem.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="flex items-center gap-4">
            <a
              href="#area-restrita"
              className="hidden sm:inline-flex items-center px-5 py-2.5 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors rounded-lg"
            >
              Área Restrita
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:text-primary"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-border overflow-hidden"
          >
            <nav className="px-4 py-4 space-y-2">
              {menuItems.map((item) => (
                <div key={item.label}>
                  <a
                    href={item.href}
                    className="block px-4 py-3 text-foreground hover:bg-muted rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                  {'submenu' in item && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.submenu.map((subitem) => (
                        <a
                          key={subitem.label}
                          href={subitem.href}
                          className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-lg transition-colors"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {subitem.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a
                href="#area-restrita"
                className="block px-4 py-3 bg-accent text-accent-foreground text-center rounded-lg sm:hidden"
                onClick={() => setMobileMenuOpen(false)}
              >
                Área Restrita
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
