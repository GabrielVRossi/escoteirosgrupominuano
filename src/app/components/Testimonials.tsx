import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Ana Paula Silva',
    role: 'Mãe de Escoteiro',
    text: 'Ver meu filho crescer no escotismo tem sido uma experiência incrível. Ele desenvolveu responsabilidade, liderança e fez amizades para a vida toda.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    name: 'Carlos Eduardo',
    role: 'Ex-Escoteiro Sênior',
    text: 'O escotismo me preparou para os desafios da vida adulta. As habilidades que aprendi aqui uso até hoje na minha carreira profissional.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    name: 'Marina Costa',
    role: 'Chefe Escoteira',
    text: 'Ser voluntária no grupo é gratificante. Ver os jovens se desenvolvendo e conquistando seus objetivos é inspirador e nos motiva a continuar.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-primary mb-4">Depoimentos</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Veja o que as famílias e membros do nosso grupo têm a dizer sobre a experiência escoteira
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-xl relative"
            >
              <Quote className="text-primary/20 absolute top-6 right-6" size={48} />
              <div className="relative z-10">
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
