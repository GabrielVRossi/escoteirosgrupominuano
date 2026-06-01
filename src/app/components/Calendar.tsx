import { motion } from 'motion/react';
import { Calendar as CalendarIcon, MapPin, Clock } from 'lucide-react';

const events = [
  {
    date: '15 ABR',
    day: 'Sáb',
    title: 'Acampamento de Outono',
    location: 'Parque Estadual da Serra do Mar',
    time: '08:00 - 18:00',
    category: 'Acampamento',
    description: 'Acampamento de fim de semana com atividades de trilha, jogos e fogueira.',
  },
  {
    date: '22 ABR',
    day: 'Sáb',
    title: 'Reunião de Seção - Lobinhos',
    location: 'Sede do Grupo',
    time: '14:00 - 17:00',
    category: 'Reunião',
    description: 'Atividades recreativas e jogos baseados no Livro da Jângal.',
  },
  {
    date: '26 ABR',
    day: 'Qua',
    title: 'Treinamento de Primeiros Socorros',
    location: 'Sede do Grupo',
    time: '19:00 - 21:00',
    category: 'Treinamento',
    description: 'Curso de capacitação em primeiros socorros para chefes e escoteiros.',
  },
  {
    date: '29 ABR',
    day: 'Sáb',
    title: 'Mutirão de Limpeza Comunitária',
    location: 'Praça da Comunidade',
    time: '09:00 - 12:00',
    category: 'Projeto Social',
    description: 'Ação social de limpeza e revitalização de espaços públicos.',
  },
  {
    date: '06 MAI',
    day: 'Sáb',
    title: 'Expedição Sênior',
    location: 'Trilha da Pedra Grande',
    time: '07:00 - 19:00',
    category: 'Expedição',
    description: 'Expedição de 12km com técnicas de orientação e sobrevivência.',
  },
  {
    date: '13 MAI',
    day: 'Sáb',
    title: 'Dia das Mães - Confraternização',
    location: 'Sede do Grupo',
    time: '15:00 - 19:00',
    category: 'Evento',
    description: 'Confraternização especial com atividades para as famílias.',
  },
];

const categoryColors: Record<string, string> = {
  'Acampamento': 'bg-green-600',
  'Reunião': 'bg-blue-600',
  'Treinamento': 'bg-purple-600',
  'Projeto Social': 'bg-orange-600',
  'Expedição': 'bg-red-600',
  'Evento': 'bg-pink-600',
};

export function Calendar() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-primary mb-4">Agenda de Atividades</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Confira a programação dos próximos eventos, reuniões e acampamentos do grupo
          </p>
        </div>

        <div className="space-y-4">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col sm:flex-row">
                {/* Date */}
                <div className="bg-primary text-white p-6 flex flex-col items-center justify-center min-w-[120px]">
                  <CalendarIcon size={24} className="mb-2" />
                  <div className="text-2xl">{event.date.split(' ')[0]}</div>
                  <div className="text-sm opacity-90">{event.date.split(' ')[1]}</div>
                  <div className="text-xs opacity-75 mt-1">{event.day}</div>
                </div>

                {/* Event Details */}
                <div className="flex-1 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-foreground mb-2">{event.title}</h3>
                      <span className={`${categoryColors[event.category]} text-white text-xs px-3 py-1 rounded-full`}>
                        {event.category}
                      </span>
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm mb-4">
                    {event.description}
                  </p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-primary" />
                      {event.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-primary" />
                      {event.time}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="#calendario-completo"
            className="inline-flex items-center px-8 py-4 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors rounded-lg"
          >
            Ver Calendário Completo
          </a>
        </motion.div>
      </div>
    </section>
  );
}
