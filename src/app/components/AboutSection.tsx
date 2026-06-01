import { motion } from 'motion/react';
import { Target, Award, Users, Compass } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Nossa Missão',
    description: 'Contribuir para a educação de jovens, por meio de um sistema de valores baseado na Promessa e na Lei Escoteira, para ajudar a construir um mundo melhor.',
  },
  {
    icon: Award,
    title: 'Nossos Valores',
    description: 'Lealdade, solidariedade, responsabilidade, respeito e integridade são os pilares que guiam todas as nossas atividades e formam o caráter dos nossos jovens.',
  },
  {
    icon: Users,
    title: 'Nossa História',
    description: 'Há mais de 70 anos transformando vidas em São Paulo. O 71º Grupo de Escoteiros Minuano carrega uma tradição de excelência na formação de cidadãos.',
  },
  {
    icon: Compass,
    title: 'Nosso Método',
    description: 'Aprender fazendo, através de atividades práticas ao ar livre, trabalho em equipe, progressão pessoal e compromisso com a comunidade.',
  },
];

export function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Institucional */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-primary mb-6">71º Grupo de Escoteiros Minuano</h1>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Somos uma organização educacional sem fins lucrativos que utiliza o método escoteiro para desenvolver em crianças, adolescentes e jovens o melhor de suas potencialidades.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Através de atividades desafiadoras e divertidas, promovemos o desenvolvimento físico, intelectual, social, afetivo, espiritual e do caráter, preparando nossos jovens para serem cidadãos ativos na construção de um mundo melhor.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1758599668974-6da5d7cc6cc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200"
              alt="Escoteiros em atividade"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Cards de Valores */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-muted/30 p-8 rounded-xl"
              >
                <div className="w-14 h-14 bg-primary rounded-lg flex items-center justify-center mb-4">
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
