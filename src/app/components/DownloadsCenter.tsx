import { motion } from 'motion/react';
import { FileText, Download } from 'lucide-react';

interface Document {
  title: string;
  status: 'available' | 'unavailable';
  url?: string;
}

const documents = {
  'Escoteiros do Brasil': [
    { title: 'Estatuto da UEB', status: 'available' as const, url: '#' },
    { title: 'Regulamento Geral', status: 'available' as const, url: '#' },
    { title: 'P.O.R - Princípios, Organização e Regras', status: 'available' as const, url: '#' },
    { title: 'Diretrizes Nacionais', status: 'available' as const, url: '#' },
    { title: 'Manual de Insígnias', status: 'unavailable' as const },
  ],
  'Escoteiros de SP': [
    { title: 'Calendário Regional 2026', status: 'available' as const, url: '#' },
    { title: 'Guia de Atividades ESP', status: 'available' as const, url: '#' },
    { title: 'Formulário de Inscrição Regional', status: 'available' as const, url: '#' },
    { title: 'Normas de Segurança', status: 'available' as const, url: '#' },
  ],
  'Grupo Minuano': [
    { title: 'Regimento Interno do Grupo', status: 'available' as const, url: '#' },
    { title: 'Ficha de Inscrição', status: 'available' as const, url: '#' },
    { title: 'Termo de Autorização de Imagem', status: 'available' as const, url: '#' },
    { title: 'Manual do Pai/Responsável', status: 'available' as const, url: '#' },
    { title: 'Calendário Anual 2026', status: 'available' as const, url: '#' },
    { title: 'Lista de Materiais por Ramo', status: 'unavailable' as const },
  ],
};

export function DownloadsCenter() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-primary mb-4">Centro de Downloads</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Documentos institucionais, formulários e materiais de apoio para escoteiros, famílias e chefes
          </p>
        </div>

        <div className="space-y-12">
          {Object.entries(documents).map(([section, docs], sectionIndex) => (
            <motion.div
              key={section}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
            >
              <h3 className="text-foreground mb-6 pb-3 border-b border-border">{section}</h3>
              <div className="bg-white rounded-xl overflow-hidden border border-border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm text-muted-foreground">Documento</th>
                        <th className="px-6 py-4 text-center text-sm text-muted-foreground">Status</th>
                        <th className="px-6 py-4 text-center text-sm text-muted-foreground">Ação</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {docs.map((doc, index) => (
                        <tr key={index} className="hover:bg-muted/30 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <FileText className="text-primary flex-shrink-0" size={20} />
                              <span className="text-foreground">{doc.title}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                            {doc.status === 'available' ? (
                              <span className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                                DISPONÍVEL
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                                INDISPONÍVEL
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-center">
                            {doc.status === 'available' ? (
                              <a
                                href={doc.url}
                                download
                                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors rounded-lg text-sm"
                              >
                                <Download size={16} />
                                Baixar
                              </a>
                            ) : (
                              <button
                                disabled
                                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-400 rounded-lg text-sm cursor-not-allowed"
                              >
                                <Download size={16} />
                                Indisponível
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
