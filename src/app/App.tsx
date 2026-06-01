import { useState } from 'react';
import { HeroCarousel } from './components/HeroCarousel';
import { BranchQuickCards } from './components/BranchQuickCards';
import { NewsFeed } from './components/NewsFeed';
import { Testimonials } from './components/Testimonials';
import { AboutSection } from './components/AboutSection';
import { BranchesSection } from './components/BranchesSection';
import { Gallery } from './components/Gallery';
import { Calendar } from './components/Calendar';
import { Footer } from './components/Footer';
import { LoginForm } from './components/LoginForm';
import { DownloadsCenter } from './components/DownloadsCenter';
import { RegistrationForm } from './components/RegistrationForm';
import { Dashboard } from './components/Dashboard';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import LogoMinuano from '../imports/Logo_Minuano_-_degrade_com_fundo_branco__11-03-2024__fundo_transparente.png';
import { RegistrationProvider } from './contexts/RegistrationContext';

type Page = 'home' | 'about' | 'branches' | 'gallery' | 'calendar' | 'login' | 'downloads' | 'registration' | 'dashboard';
type UserRole = 'chefe' | 'admin' | null;

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogin = (role: 'chefe' | 'admin') => {
    setUserRole(role);
    setIsLoggedIn(true);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUserRole(null);
    setIsLoggedIn(false);
    setCurrentPage('home');
  };

  const renderPage = () => {
    if (currentPage === 'dashboard' && isLoggedIn && userRole) {
      return <Dashboard userRole={userRole} onLogout={handleLogout} />;
    }

    if (currentPage === 'login') {
      return <LoginForm onLogin={handleLogin} />;
    }

    switch (currentPage) {
      case 'home':
        return (
          <>
            <HeroCarousel />
            <BranchQuickCards />
            <NewsFeed />
            <Testimonials />
          </>
        );
      case 'about':
        return <AboutSection />;
      case 'branches':
        return <BranchesSection />;
      case 'gallery':
        return <Gallery />;
      case 'calendar':
        return <Calendar />;
      case 'downloads':
        return <DownloadsCenter />;
      case 'registration':
        return <RegistrationForm />;
      default:
        return null;
    }
  };

  const showHeaderFooter = currentPage !== 'login' && currentPage !== 'dashboard';

  return (
    <div className="min-h-screen bg-background">
      {/* Main Blue Navigation Bar - Replaces old white header */}
      {showHeaderFooter && (
        <nav className="sticky top-0 z-50 bg-gradient-to-r from-primary to-secondary text-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              {/* Logo and Brand */}
              <div className="flex items-center gap-4">
                <img
                  src={LogoMinuano}
                  alt="71º Grupo de Escoteiros Minuano"
                  className="h-16 w-auto object-contain"
                />
                <div className="hidden sm:block">
                  <h1 className="text-lg text-white font-semibold">71º GE Minuano</h1>
                </div>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-2">
                <button
                  onClick={() => {
                    setCurrentPage('home');
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    currentPage === 'home'
                      ? 'bg-white text-primary'
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('about');
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    currentPage === 'about'
                      ? 'bg-white text-primary'
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  Quem Somos
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('branches');
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    currentPage === 'branches'
                      ? 'bg-white text-primary'
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  Ramos
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('registration');
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    currentPage === 'registration'
                      ? 'bg-white text-primary'
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  Inscrever
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('gallery');
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    currentPage === 'gallery'
                      ? 'bg-white text-primary'
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  Galeria
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('calendar');
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    currentPage === 'calendar'
                      ? 'bg-white text-primary'
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  Agenda
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('downloads');
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    currentPage === 'downloads'
                      ? 'bg-white text-primary'
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  Downloads
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('login');
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-2 rounded-lg transition-colors text-sm ${
                    currentPage === 'login'
                      ? 'bg-white text-primary'
                      : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  Login
                </button>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-white hover:bg-white/20 rounded-lg transition-colors"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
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
                className="lg:hidden bg-gradient-to-r from-primary/95 to-secondary/95 overflow-hidden"
              >
                <div className="px-4 py-4 space-y-2">
                  <button
                    onClick={() => {
                      setCurrentPage('home');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-white/20 rounded-lg transition-colors text-sm"
                  >
                    Home
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('about');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-white/20 rounded-lg transition-colors text-sm"
                  >
                    Quem Somos
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('branches');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-white/20 rounded-lg transition-colors text-sm"
                  >
                    Ramos
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('registration');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-white/20 rounded-lg transition-colors text-sm"
                  >
                    Inscrever
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('gallery');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-white/20 rounded-lg transition-colors text-sm"
                  >
                    Galeria
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('calendar');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-white/20 rounded-lg transition-colors text-sm"
                  >
                    Agenda
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('downloads');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-white/20 rounded-lg transition-colors text-sm"
                  >
                    Downloads
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage('login');
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-3 text-white hover:bg-white/20 rounded-lg transition-colors text-sm"
                  >
                    Login
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      )}

      <main>
        {renderPage()}
      </main>

      {showHeaderFooter && <Footer />}
    </div>
  );
}

export function AppWithContext() {
  return (
    <RegistrationProvider>
      <App />
    </RegistrationProvider>
  );
}