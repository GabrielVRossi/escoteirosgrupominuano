import { Facebook, Instagram, Youtube, MessageCircle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1E3A8A] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Endereço */}
          <div>
            <h3 className="mb-4">Localização</h3>
            <p className="text-blue-100 leading-relaxed">
              Av. Waldemar Tietz, 1154<br />
              Conj. Hab. Padre José de Anchieta<br />
              São Paulo - SP
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="mb-4">Links Úteis</h3>
            <div className="space-y-2">
              <a href="#downloads" className="block text-blue-100 hover:text-white transition-colors">
                Downloads
              </a>
              <a href="https://api.whatsapp.com/send?phone=5511981033689" target="_blank" rel="noopener noreferrer" className="block text-blue-100 hover:text-white transition-colors">
                Fale pelo WhatsApp
              </a>
            </div>
          </div>

          {/* Redes Sociais */}
          <div>
            <h3 className="mb-4">Redes Sociais</h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/geminuano"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/grupoescoteirominuanoOficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.youtube.com/@71geminuanosp"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=5511981033689"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/20 text-center text-blue-100 text-sm">
          <p className="mb-2">&copy; {new Date().getFullYear()} 71º Grupo de Escoteiros Minuano. Todos os direitos reservados.</p>
          <p className="text-xs opacity-80">Filiado à União dos Escoteiros do Brasil (UEB)</p>
        </div>
      </div>
    </footer>
  );
}
