import { Users, Calendar, Heart } from 'lucide-react';
import { motion } from 'motion/react';

const links = [
  {
    icon: Users,
    title: 'Seja Escoteiro',
    description: 'Descubra como participar do nosso grupo',
    href: '#seja-escoteiro',
    color: 'bg-blue-600',
  },
  {
    icon: Calendar,
    title: 'Nossas Atividades',
    description: 'Confira a programação e eventos',
    href: '#atividades',
    color: 'bg-green-600',
  },
  {
    icon: Heart,
    title: 'Doe Agora',
    description: 'Apoie o movimento escoteiro',
    href: '#doe',
    color: 'bg-red-600',
  },
];

export function QuickLinks() {
  return (
    <section className="relative -mt-24 z-30 mb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {links.map((link, index) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.title}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all p-8 flex flex-col items-center text-center"
              >
                <div className={`${link.color} w-16 h-16 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-foreground mb-2">{link.title}</h3>
                <p className="text-muted-foreground text-sm">{link.description}</p>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
