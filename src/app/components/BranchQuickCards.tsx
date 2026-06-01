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
    description: 'Aprendizado através de jogos e histórias do Livro da Jângal',
    href: 'https://www.escoteiros.org.br/ramo-lobinho/',
    motif: 'paw',
  },
  {
    name: 'Escoteiros',
    age: '11 a 14 anos',
    primaryColor: '#005321',
    secondaryColor: '#93C01F',
    logo: LogoEscoteiro,
    description: 'Aventuras ao ar livre e desenvolvimento de habilidades práticas',
    href: 'https://www.escoteiros.org.br/ramo-escoteiro/',
    motif: 'torn',
  },
  {
    name: 'Sênior',
    age: '15 a 17 anos',
    primaryColor: '#A8153D',
    secondaryColor: '#009CDE',
    logo: LogoSenior,
    description: 'Protagonismo juvenil e desenvolvimento de projetos sociais',
    href: 'https://www.escoteiros.org.br/ramo-senior/',
    motif: 'compass',
  },
  {
    name: 'Pioneiros',
    age: '18 a 21 anos',
    primaryColor: '#E20613',
    secondaryColor: '#554595',
    logo: LogoPioneiro,
    description: 'Preparação para vida adulta através do serviço comunitário',
    href: 'https://www.escoteiros.org.br/ramo-pioneiro/',
    motif: 'topo',
  },
];

export function BranchQuickCards() {
  const renderMotif = (motif: string, color: string) => {
    switch (motif) {
      case 'paw':
        // Paw prints for Lobinhos
        return (
          <div className="absolute inset-0 opacity-10 overflow-hidden">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  left: `${(i % 3) * 40 + 10}%`,
                  top: `${Math.floor(i / 3) * 50 + 10}%`,
                  transform: `rotate(${i * 30}deg)`,
                }}
              >
                <div className="relative w-8 h-8">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-4 rounded-full" style={{ backgroundColor: color }} />
                  <div className="absolute bottom-0 left-0 w-2 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <div className="absolute bottom-0 left-1/3 w-2 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <div className="absolute bottom-0 right-1/3 w-2 h-3 rounded-full" style={{ backgroundColor: color }} />
                  <div className="absolute bottom-0 right-0 w-2 h-3 rounded-full" style={{ backgroundColor: color }} />
                </div>
              </div>
            ))}
          </div>
        );
      case 'torn':
        // Torn paper edge for Escoteiros
        return (
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path
                d="M0,0 L100,0 L100,80 L95,85 L90,80 L85,85 L80,80 L75,85 L70,80 L65,85 L60,80 L55,85 L50,80 L45,85 L40,80 L35,85 L30,80 L25,85 L20,80 L15,85 L10,80 L5,85 L0,80 Z"
                fill={color}
              />
            </svg>
          </div>
        );
      case 'compass':
        // Compass and zig-zag for Sênior
        return (
          <div className="absolute inset-0 opacity-15 overflow-hidden">
            <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" stroke={color} strokeWidth="2" fill="none" />
              <polygon points="50,10 55,45 50,50 45,45" fill={color} />
              <polygon points="50,90 55,55 50,50 45,55" fill={color} opacity="0.5" />
            </svg>
            <svg className="absolute bottom-0 left-0 w-full h-12" viewBox="0 0 100 20" preserveAspectRatio="none">
              <polyline points="0,10 10,0 20,10 30,0 40,10 50,0 60,10 70,0 80,10 90,0 100,10" stroke={color} strokeWidth="3" fill="none" />
            </svg>
          </div>
        );
      case 'topo':
        // Topography lines for Pioneiros
        return (
          <div className="absolute inset-0 opacity-15">
            {[...Array(8)].map((_, i) => (
              <svg key={i} className="absolute w-full" style={{ top: `${i * 12}%` }} viewBox="0 0 100 10" preserveAspectRatio="none">
                <path
                  d={`M0,5 Q25,${2 + i % 3} 50,5 T100,5`}
                  stroke={color}
                  strokeWidth="1.5"
                  fill="none"
                />
              </svg>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="relative -mt-20 z-30 mb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {branches.map((branch, index) => (
            <motion.a
              key={branch.name}
              href={branch.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${branch.primaryColor} 0%, ${branch.secondaryColor} 100%)`,
              }}
            >
              {/* Background Motif */}
              {renderMotif(branch.motif, '#FFFFFF')}

              {/* Content */}
              <div className="relative z-10">
                {/* Logo */}
                <div className="mb-6 h-20 flex items-center justify-center">
                  <img
                    src={branch.logo}
                    alt={`Logo ${branch.name}`}
                    className="max-h-full w-auto object-contain drop-shadow-lg"
                  />
                </div>

                <h3 className="text-white text-center mb-2">{branch.name}</h3>
                <p className="text-white/90 text-sm text-center mb-4">{branch.age}</p>
                <p className="text-white/90 text-sm leading-relaxed text-center mb-6">
                  {branch.description}
                </p>

                {/* CTA Button */}
                <div className="flex flex-col items-center gap-2">
                  <button className="w-full px-4 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border border-white/40 rounded-lg transition-all flex items-center justify-center gap-2 group-hover:scale-105">
                    <span className="text-sm">Saiba Mais</span>
                    <ExternalLink size={14} />
                  </button>
                  <p className="text-xs text-white/70 text-center">
                    Link para escoteiros.org.br
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
