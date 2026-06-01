import { useState } from 'react';
import { motion } from 'motion/react';
import { Send, User, Calendar as CalendarIcon, Mail, Phone, MapPin, Users } from 'lucide-react';
import { useRegistrations } from '../contexts/RegistrationContext';

export function RegistrationForm() {
  const { addRegistration } = useRegistrations();
  const [formData, setFormData] = useState({
    childName: '',
    birthdate: '',
    branch: '',
    parentName: '',
    phone: '',
    email: '',
    address: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRegistration(formData);
    alert('Inscrição enviada com sucesso! Entraremos em contato em breve.');
    setFormData({
      childName: '',
      birthdate: '',
      branch: '',
      parentName: '',
      phone: '',
      email: '',
      address: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-primary mb-4">Como me Inscrever</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Preencha o formulário abaixo para iniciar o processo de inscrição no 71º Grupo de Escoteiros Minuano
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form onSubmit={handleSubmit} className="bg-muted/30 rounded-2xl p-8 space-y-6">
            {/* Dados do Jovem */}
            <div>
              <h3 className="text-foreground mb-4 pb-2 border-b border-border">Dados do Jovem</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="childName" className="flex items-center gap-2 text-foreground mb-2">
                    <User size={18} className="text-primary" />
                    Nome Completo do Jovem
                  </label>
                  <input
                    type="text"
                    id="childName"
                    name="childName"
                    value={formData.childName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="Nome completo"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="birthdate" className="flex items-center gap-2 text-foreground mb-2">
                      <CalendarIcon size={18} className="text-primary" />
                      Data de Nascimento
                    </label>
                    <input
                      type="date"
                      id="birthdate"
                      name="birthdate"
                      value={formData.birthdate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="branch" className="flex items-center gap-2 text-foreground mb-2">
                      <Users size={18} className="text-primary" />
                      Ramo Desejado
                    </label>
                    <select
                      id="branch"
                      name="branch"
                      value={formData.branch}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    >
                      <option value="">Selecione o ramo</option>
                      <option value="lobinhos">Lobinhos (6,5 a 10 anos)</option>
                      <option value="escoteiros">Escoteiros (11 a 14 anos)</option>
                      <option value="senior">Sênior (15 a 17 anos)</option>
                      <option value="pioneiros">Pioneiros (18 a 21 anos)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Dados do Responsável */}
            <div>
              <h3 className="text-foreground mb-4 pb-2 border-b border-border">Dados do Responsável</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="parentName" className="flex items-center gap-2 text-foreground mb-2">
                    <User size={18} className="text-primary" />
                    Nome Completo do Responsável
                  </label>
                  <input
                    type="text"
                    id="parentName"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="Nome completo do pai/mãe ou responsável"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="flex items-center gap-2 text-foreground mb-2">
                      <Phone size={18} className="text-primary" />
                      Telefone/Celular
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      placeholder="(11) 99999-9999"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="flex items-center gap-2 text-foreground mb-2">
                      <Mail size={18} className="text-primary" />
                      E-mail
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="address" className="flex items-center gap-2 text-foreground mb-2">
                    <MapPin size={18} className="text-primary" />
                    Endereço Completo
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="Rua, número, bairro, cidade"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full px-8 py-4 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors rounded-lg flex items-center justify-center gap-2"
            >
              <Send size={20} />
              Enviar Inscrição
            </button>
          </form>

          {/* Info Box */}
          <div className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-foreground mb-3">Próximos Passos</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                Nossa equipe entrará em contato em até 48 horas
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                Você receberá informações sobre documentação necessária
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                Agendaremos uma visita para conhecer o grupo e a sede
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
