import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import LogoLobinho from '../../imports/Logo_ramo_lobinho_principal.png';
import LogoEscoteiro from '../../imports/Logo_ramo_escoteiro_principal.png';
import LogoSenior from '../../imports/Logo_ramo_senior_principal.png';
import LogoPioneiro from '../../imports/Logo_ramo_pioneiro_principal.png';

const branches = [
  {
    name: 'Lobinhos',
    age: '6,5 a 10 anos',
    primaryColor: '#FAB818',
    secondaryColor: '#004387',
    logo: LogoLobinho,
    description: 'O Ramo Lobinho é onde tudo começa! Aqui, as crianças aprendem através de jogos, histórias e atividades lúdicas baseadas no Livro da Jângal.',
    image: 'https://images.unsplash.com/photo-1599717460719-aa4cbf60c1d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    activities: ['Jogos cooperativos', 'Histórias da Jângal', 'Artes e artesanato', 'Atividades ao ar livre'],
    link: 'https://www.escoteiros.org.br/ramo-lobinho/',
  },
  {
    name: 'Escoteiros',
    age: '11 a 14 anos',
    primaryColor: '#005321',
    secondaryColor: '#93C01F',
    logo: LogoEscoteiro,
    description: 'No Ramo Escoteiro, os jovens vivenciam aventuras mais desafiadoras, desenvolvendo autonomia, trabalho em equipe e habilidades de sobrevivência.',
    image: 'https://images.unsplash.com/photo-1758599668789-45a0fd2ad7c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    activities: ['Acampamentos', 'Técnicas escoteiras', 'Mateiros e pioneirias', 'Caminhadas e trilhas'],
    link: 'https://www.escoteiros.org.br/ramo-escoteiro/',
  },
  {
    name: 'Sênior',
    age: '15 a 17 anos',
    primaryColor: '#A8153D',
    secondaryColor: '#009CDE',
    logo: LogoSenior,
    description: 'O Ramo Sênior foca no protagonismo juvenil, onde os jovens planejam e executam projetos de impacto social, desenvolvendo liderança e cidadania.',
    image: 'https://images.unsplash.com/photo-1732133014819-9bfdb98e95ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    activities: ['Projetos sociais', 'Expedições', 'Desenvolvimento de liderança', 'Atividades de alto risco'],
    link: 'https://www.escoteiros.org.br/ramo-senior/',
  },
  {
    name: 'Pioneiros',
    age: '18 a 21 anos',
    primaryColor: '#E20613',
    secondaryColor: '#554595',
    logo: LogoPioneiro,
    description: 'No Ramo Pioneiro, jovens adultos se preparam para a vida em sociedade através de serviços comunitários e desenvolvimento de competências profissionais.',
    image: 'https://images.unsplash.com/photo-1704088218506-fa3ec6f19292?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    activities: ['Serviço comunitário', 'Desenvolvimento profissional', 'Projetos de longo prazo', 'Mentoria'],
    link: 'https://www.escoteiros.org.br/ramo-pioneiro/',
  },
];

export function BranchesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-4">Nossos Ramos</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            O Movimento Escoteiro é organizado em ramos por faixa etária, cada um com atividades específicas que respeitam o desenvolvimento e os interesses dos jovens
          </p>
        </div>

        <div className="space-y-12">
          {branches.map((branch, index) => (
            <motion.div
              key={branch.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg ${
                index % 2 === 0 ? '' : ''
              }`}
            >
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${
                index % 2 === 0 ? '' : 'lg:grid-flow-dense'
              }`}>
                <div className={`relative h-80 lg:h-auto ${index % 2 === 0 ? '' : 'lg:col-start-2'}`}>
                  <img
                    src={branch.image}
                    alt={branch.name}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute top-6 left-6 text-white px-4 py-2 rounded-lg"
                    style={{ backgroundColor: branch.primaryColor }}
                  >
                    {branch.age}
                  </div>
                  <div className="absolute top-6 right-6">
                    <img
                      src={branch.logo}
                      alt={`Logo ${branch.name}`}
                      className="h-16 w-auto drop-shadow-lg"
                    />
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <h3 className="text-foreground mb-4">{branch.name}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {branch.description}
                  </p>
                  <div className="mb-6">
                    <p className="text-sm text-muted-foreground mb-3">Principais Atividades:</p>
                    <ul className="grid grid-cols-2 gap-2">
                      {branch.activities.map((activity) => (
                        <li key={activity} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                            style={{ backgroundColor: branch.primaryColor }}
                          />
                          {activity}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={branch.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 text-white rounded-lg transition-all hover:opacity-90"
                    style={{ backgroundColor: branch.primaryColor }}
                  >
                    Mais Informações no Site Oficial
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
