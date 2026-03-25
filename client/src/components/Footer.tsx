export default function Footer() {
  const categories = [
    'Inteligência Artificial',
    'Celulares & Tablets',
    'Notebooks & PCs',
    'Games & Consoles',
    'Casa Inteligente',
    'Ciência & Espaço',
  ];

  const content = [
    'Reviews',
    'Comparativos',
    'Tutoriais',
    'Guia de Compras',
    'Segurança Digital',
    'Newsletter',
  ];

  const institutional = [
    'Sobre nós',
    'Política de Privacidade',
    'Política de Cookies',
    'Anuncie aqui',
    'Contato',
    'Trabalhe conosco',
  ];

  const socials = [
    { icon: '𝕏', label: 'X' },
    { icon: '▶', label: 'YouTube' },
    { icon: '📘', label: 'Facebook' },
    { icon: '📸', label: 'Instagram' },
    { icon: '🎵', label: 'TikTok' },
  ];

  return (
    <footer className="bg-secondary border-t border-border mt-16 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-5">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="text-2xl font-800 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>
              TechPulse
            </div>
            <p className="text-sm text-muted leading-relaxed mb-4">
              O portal de tecnologia mais completo do Brasil. Notícias, reviews, comparativos e as melhores ofertas em gadgets e eletrônicos.
            </p>
            <div className="flex gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-9 h-9 bg-card border border-border rounded-lg flex items-center justify-center text-base hover:border-cyan-400 transition-colors duration-200"
                  title={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Categories Column */}
          <div>
            <h4 className="text-xs font-800 uppercase tracking-widest text-muted mb-3.5" style={{ fontFamily: "'Syne', sans-serif" }}>
              Categorias
            </h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat}>
                  <a href="#" className="text-sm text-muted hover:text-cyan-400 transition-colors duration-200">
                    {cat}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Content Column */}
          <div>
            <h4 className="text-xs font-800 uppercase tracking-widest text-muted mb-3.5" style={{ fontFamily: "'Syne', sans-serif" }}>
              Conteúdo
            </h4>
            <ul className="space-y-2">
              {content.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-muted hover:text-cyan-400 transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional Column */}
          <div>
            <h4 className="text-xs font-800 uppercase tracking-widest text-muted mb-3.5" style={{ fontFamily: "'Syne', sans-serif" }}>
              Institucional
            </h4>
            <ul className="space-y-2">
              {institutional.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-muted hover:text-cyan-400 transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-border pt-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-muted">
          <span>© 2026 TechPulse Brasil. Todos os direitos reservados.</span>
          <span>Feito com ❤️ para os apaixonados por tecnologia</span>
        </div>
      </div>
    </footer>
  );
}
