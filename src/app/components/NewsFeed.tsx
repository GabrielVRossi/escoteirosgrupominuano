import { motion } from 'motion/react';
import { Calendar, ArrowRight } from 'lucide-react';

const news = [
  {
    image: 'https://images.unsplash.com/photo-1686701888268-bc27741811e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    title: 'Acampamento de Verão 2026',
    excerpt: 'Participe do nosso tradicional acampamento de verão. Três dias de muita aventura, aprendizado e diversão na natureza.',
    date: '15 de Janeiro, 2026',
    category: 'Eventos',
  },
  {
    image: 'https://images.unsplash.com/photo-1758599668974-6da5d7cc6cc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    title: 'Projeto Comunidade Ativa',
    excerpt: 'Nossos escoteiros participaram de ações sociais na comunidade local, demonstrando os valores de cidadania e solidariedade.',
    date: '10 de Janeiro, 2026',
    category: 'Projetos',
  },
  {
    image: 'https://images.unsplash.com/photo-1732133014819-9bfdb98e95ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    title: 'Curso de Formação para Chefes',
    excerpt: 'Inscrições abertas para o curso de capacitação de novos voluntários. Venha fazer parte da nossa equipe de educadores.',
    date: '5 de Janeiro, 2026',
    category: 'Formação',
  },
];

export function NewsFeed() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-primary mb-4">Destaques e Notícias</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Fique por dentro das últimas novidades, eventos e conquistas do 71º Grupo de Escoteiros Minuano
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden border border-border hover:shadow-xl transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs rounded-full">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar size={16} />
                  <span>{item.date}</span>
                </div>
                <h3 className="text-foreground mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                  {item.excerpt}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all"
                >
                  Ler mais
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
