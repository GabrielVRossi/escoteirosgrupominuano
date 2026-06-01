import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  ImageIcon,
  Calendar,
  Newspaper,
  Images,
  FileText,
  LogOut,
  Menu,
  X,
  Upload,
  Trash2,
  Download,
  Plus,
  Check,
} from 'lucide-react';
import LogoMinuano from '../../imports/Logo_Minuano_-_degrade_com_fundo_branco__11-03-2024__fundo_transparente.png';
import { useRegistrations } from '../contexts/RegistrationContext';

type UserRole = 'chefe' | 'admin';

interface DashboardProps {
  userRole?: UserRole;
  onLogout?: () => void;
}

export function Dashboard({ userRole = 'chefe', onLogout }: DashboardProps) {
  const { registrations, updateRegistrationStatus } = useRegistrations();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('overview');
  const [eventModal, setEventModal] = useState(false);
  const [eventForm, setEventForm] = useState({ title: '', date: '', time: '', location: '', description: '' });
  const [events, setEvents] = useState([
    { id: 1, title: 'Acampamento de Verão', date: '15 JAN 2026', time: '08:00', location: 'Serra do Mar' },
    { id: 2, title: 'Reunião Escoteiros', date: '20 JAN 2026', time: '14:00', location: 'Sede' },
  ]);

  const menuItems = [
    { id: 'overview', label: 'Visão Geral', icon: LayoutDashboard, roles: ['chefe', 'admin'] },
    { id: 'registrations', label: 'Gerenciar Inscrições', icon: ImageIcon, roles: ['chefe', 'admin'] },
    { id: 'carousel', label: 'Gerenciar Carousel', icon: ImageIcon, roles: ['chefe', 'admin'] },
    { id: 'events', label: 'Eventos e Agenda', icon: Calendar, roles: ['chefe', 'admin'] },
    { id: 'news', label: 'Postar Atividades', icon: Newspaper, roles: ['chefe', 'admin'] },
    { id: 'gallery', label: 'Galeria de Mídia', icon: Images, roles: ['chefe', 'admin'] },
    { id: 'documents', label: 'Gerenciar Documentos', icon: FileText, roles: ['chefe', 'admin'] },
  ];

  const visibleMenuItems = menuItems.filter(item => item.roles.includes(userRole));

  const handleAddEvent = () => {
    if (eventForm.title && eventForm.date) {
      setEvents([...events, { id: events.length + 1, ...eventForm }]);
      setEventForm({ title: '', date: '', time: '', location: '', description: '' });
      setEventModal(false);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div>
            <h1 className="text-3xl text-primary mb-6 font-bold">Painel de Controle</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-muted-foreground text-sm mb-2">Eventos do Mês</h3>
                <p className="text-4xl text-primary font-bold">12</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-muted-foreground text-sm mb-2">Atividades Postadas</h3>
                <p className="text-4xl text-primary font-bold">28</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-muted-foreground text-sm mb-2">Fotos na Galeria</h3>
                <p className="text-4xl text-primary font-bold">156</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-border">
              <h2 className="text-foreground mb-4 font-semibold">Ações Rápidas</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button onClick={() => setActiveSection('events')} className="px-6 py-4 bg-primary text-white hover:bg-primary/90 transition-colors rounded-lg text-left">
                  <Calendar className="mb-2" size={24} />
                  <p className="font-medium">Adicionar Evento</p>
                </button>
                <button onClick={() => setActiveSection('news')} className="px-6 py-4 bg-green-600 text-white hover:bg-green-700 transition-colors rounded-lg text-left">
                  <Newspaper className="mb-2" size={24} />
                  <p className="font-medium">Postar Atividade</p>
                </button>
                <button onClick={() => setActiveSection('gallery')} className="px-6 py-4 bg-orange-600 text-white hover:bg-orange-700 transition-colors rounded-lg text-left">
                  <Images className="mb-2" size={24} />
                  <p className="font-medium">Upload de Fotos</p>
                </button>
              </div>
            </div>
          </div>
        );

      case 'registrations':
        return (
          <div>
            <h1 className="text-3xl text-primary mb-6 font-bold">Gerenciar Inscrições</h1>
            <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Nome do Jovem</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Data de Nascimento</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Ramo</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Status</th>
                      <th className="px-6 py-4 text-center text-sm font-medium text-foreground">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {registrations.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                          Nenhuma inscrição pendente
                        </td>
                      </tr>
                    ) : (
                      registrations.map((reg) => (
                        <tr key={reg.id} className="hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4 text-foreground font-medium">{reg.childName}</td>
                          <td className="px-6 py-4 text-foreground">{new Date(reg.birthdate).toLocaleDateString('pt-BR')}</td>
                          <td className="px-6 py-4 text-foreground">{reg.branch}</td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              reg.status === 'aprovado'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {reg.status === 'aprovado' ? 'Aprovado' : 'Pendente'}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            {reg.status === 'pendente' && (
                              <button
                                onClick={() => updateRegistrationStatus(reg.id, 'aprovado')}
                                className="inline-flex items-center justify-center p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                              >
                                <Check size={18} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'carousel':
        return (
          <div>
            <h1 className="text-3xl text-primary mb-6 font-bold">Gerenciar Carousel</h1>
            <div className="bg-white p-8 rounded-xl border border-border shadow-sm">
              <div className="border-2 border-dashed border-border rounded-lg p-12 text-center mb-6 hover:border-primary transition-colors cursor-pointer">
                <Upload className="mx-auto mb-4 text-primary" size={32} />
                <p className="text-foreground mb-2 font-medium">Clique para fazer upload</p>
                <p className="text-muted-foreground text-sm">ou arraste uma imagem aqui</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-foreground text-sm font-medium mb-2 block">Título</label>
                  <input type="text" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="Título do slide" />
                </div>
                <div>
                  <label className="text-foreground text-sm font-medium mb-2 block">Subtítulo</label>
                  <textarea className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" placeholder="Descrição do slide" rows={3} />
                </div>
                <button className="w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium">
                  Salvar Slide
                </button>
              </div>
            </div>
          </div>
        );

      case 'events':
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl text-primary font-bold">Eventos e Agenda</h1>
              <button
                onClick={() => setEventModal(true)}
                className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
              >
                <Plus size={18} /> Adicionar Evento
              </button>
            </div>
            <div className="space-y-4">
              {events.map((event) => (
                <div key={event.id} className="bg-white p-6 rounded-xl border border-border flex justify-between items-start hover:shadow-md transition-shadow">
                  <div>
                    <h3 className="text-foreground font-medium text-lg">{event.title}</h3>
                    <p className="text-muted-foreground text-sm mt-2 flex items-center gap-2">
                      <Calendar size={16} /> {event.date} - {event.time}
                    </p>
                    <p className="text-muted-foreground text-sm">{event.location}</p>
                  </div>
                  <button className="text-red-600 hover:bg-red-50 p-2 rounded transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>

            <AnimatePresence>
              {eventModal && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
                  onClick={() => setEventModal(false)}
                >
                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.9 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-xl p-6 max-w-md w-full shadow-xl"
                  >
                    <h2 className="text-xl font-bold mb-4 text-foreground">Adicionar Evento</h2>
                    <div className="space-y-4">
                      <input
                        type="text"
                        placeholder="Título"
                        value={eventForm.title}
                        onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                      <input
                        type="date"
                        value={eventForm.date}
                        onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                      <input
                        type="time"
                        value={eventForm.time}
                        onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                      <input
                        type="text"
                        placeholder="Local"
                        value={eventForm.location}
                        onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                      <textarea
                        placeholder="Descrição"
                        value={eventForm.description}
                        onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                        rows={3}
                      />
                    </div>
                    <div className="flex gap-4 mt-6">
                      <button
                        onClick={() => setEventModal(false)}
                        className="flex-1 px-4 py-2 border border-border rounded-lg text-foreground hover:bg-muted transition-colors"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={handleAddEvent}
                        className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium"
                      >
                        Adicionar
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );

      case 'news':
        return (
          <div>
            <h1 className="text-3xl text-primary mb-6 font-bold">Postar Atividades</h1>
            <div className="bg-white p-8 rounded-xl border border-border shadow-sm">
              <div className="space-y-6">
                <div>
                  <label className="text-foreground text-sm font-medium mb-2 block">Título da Atividade</label>
                  <input type="text" className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="Digite o título" />
                </div>
                <div>
                  <label className="text-foreground text-sm font-medium mb-2 block">Descrição</label>
                  <textarea className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" placeholder="Descreva a atividade" rows={6} />
                </div>
                <div>
                  <label className="text-foreground text-sm font-medium mb-2 block">Imagem de Destaque</label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="mx-auto mb-4 text-primary" size={32} />
                    <p className="text-muted-foreground text-sm">Clique ou arraste uma imagem</p>
                  </div>
                </div>
                <button className="w-full px-6 py-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium">
                  Publicar Atividade
                </button>
              </div>
            </div>
          </div>
        );

      case 'gallery':
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl text-primary font-bold">Galeria de Mídia</h1>
              <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium">
                <Upload size={18} /> Upload Foto
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="relative aspect-square bg-muted rounded-lg group overflow-hidden hover:shadow-md transition-shadow">
                  <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Images size={32} className="text-muted-foreground" />
                  </div>
                  <button className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-700">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'documents':
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl text-primary font-bold">Gerenciar Documentos</h1>
              <button className="flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium">
                <Upload size={18} /> Upload PDF
              </button>
            </div>
            <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Nome do Arquivo</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Categoria</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-foreground">Status</th>
                      <th className="px-6 py-4 text-center text-sm font-medium text-foreground">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {[
                      { name: 'Regulamento Geral', category: 'Brasil', status: 'Disponível' },
                      { name: 'Calendário 2026', category: 'SP', status: 'Disponível' },
                      { name: 'Regimento Interno', category: 'Minuano', status: 'Disponível' },
                    ].map((doc, idx) => (
                      <tr key={idx} className="hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4 flex items-center gap-3">
                          <FileText size={18} className="text-primary" />
                          <span className="text-foreground font-medium">{doc.name}</span>
                        </td>
                        <td className="px-6 py-4 text-foreground">{doc.category}</td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">{doc.status}</span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex items-center justify-center gap-3">
                            <button className="text-primary hover:bg-primary/10 p-2 rounded transition-colors">
                              <Download size={18} />
                            </button>
                            <button className="text-red-600 hover:bg-red-50 p-2 rounded transition-colors">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: 0 }}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        className="fixed lg:sticky top-0 left-0 h-screen w-70 bg-gradient-to-b from-primary to-primary/80 text-white border-r border-white/20 z-40"
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-white/20">
            <div className="flex items-center gap-3">
              <img src={LogoMinuano} alt="71º GE Minuano" className="h-12 w-auto" />
              <div>
                <h2 className="text-sm font-semibold text-white">71º GE Minuano</h2>
                <p className="text-xs text-white/70">Painel Admin</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-1">
              {visibleMenuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      isActive ? 'bg-white/20 text-white' : 'text-white/80 hover:bg-white/10'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="p-4 border-t border-white/20">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 text-white/80 hover:bg-white/10 rounded-lg transition-colors"
            >
              <LogOut size={20} />
              <span className="text-sm font-medium">Sair</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="sticky top-0 bg-white border-b border-border px-6 py-4 flex items-center justify-between z-30 shadow-sm">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-muted rounded-lg transition-colors lg:hidden"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="flex items-center gap-4 ml-auto">
            <span className="text-sm text-muted-foreground">
              Bem-vindo, {userRole === 'admin' ? 'Administrador' : 'Chefe'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          {renderContent()}
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
