import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1758272959819-130bd04f231c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Venha fazer parte do movimento escoteiro',
    description: 'Desenvolva habilidades para a vida através de aventuras ao ar livre',
  },
  {
    image: 'https://images.unsplash.com/photo-1758599668789-45a0fd2ad7c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Aventura, amizade e aprendizado',
    description: 'Junte-se a nós em trilhas inesquecíveis e experiências transformadoras',
  },
  {
    image: 'https://images.unsplash.com/photo-1758599668542-53e8c63c8e68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Formando cidadãos conscientes',
    description: 'Mais de 70 anos promovendo valores e desenvolvendo jovens',
  },
  {
    image: 'https://images.unsplash.com/photo-1686701888268-bc27741811e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Acampamentos inesquecíveis',
    description: 'Viva experiências únicas em contato com a natureza',
  },
  {
    image: 'https://images.unsplash.com/photo-1758599668974-6da5d7cc6cc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Construindo laços de amizade',
    description: 'Faça amigos para toda a vida enquanto aprende e se diverte',
  },
  {
    image: 'https://images.unsplash.com/photo-1732133014819-9bfdb98e95ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920',
    title: 'Desenvolvimento integral',
    description: 'Crescimento físico, intelectual, social e espiritual',
  },
];

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative h-[calc(100vh-5rem)] min-h-[500px] max-h-[700px] overflow-hidden bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30 z-10" />
          <img
            src={slides[currentSlide].image}
            alt={slides[currentSlide].title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-20 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            key={`content-${currentSlide}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              {slides[currentSlide].title}
            </h1>
            <p className="text-xl text-white/90 mb-8">
              {slides[currentSlide].description}
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#seja-escoteiro"
                className="px-8 py-4 bg-accent text-accent-foreground hover:bg-accent/90 transition-colors rounded-lg inline-flex items-center"
              >
                Seja Escoteiro
              </a>
              <a
                href="#quem-somos"
                className="px-8 py-4 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm transition-colors rounded-lg inline-flex items-center border border-white/30"
              >
                Saiba Mais
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-colors"
        aria-label="Anterior"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-colors"
        aria-label="Próximo"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/75'
            }`}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
