import { Search } from 'lucide-react';

export default function Navbar() {
  const navLinks = [
    { label: 'Home', href: '#' },
    { label: 'Inteligência Artificial', href: '#' },
    { label: 'Celulares', href: '#' },
    { label: 'Gadgets', href: '#' },
    { label: 'Reviews', href: '#' },
    { label: 'Ciência', href: '#' },
    { label: 'Games', href: '#' },
    { label: 'Ofertas 🔥', href: '#' },
  ];

  return (
    <nav className="sticky top-0 z-100 bg-background/92 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-5 h-15 flex items-center gap-8">
        {/* Logo */}
        <div className="text-2xl font-800 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent whitespace-nowrap" style={{ fontFamily: "'Syne', sans-serif" }}>
          TechPulse
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex gap-1 flex-1 flex-nowrap overflow-x-auto">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-600 px-3 py-1 rounded-full whitespace-nowrap transition-all duration-200 ${
                link.label === 'Home'
                  ? 'text-cyan-400 bg-cyan-400/10'
                  : 'text-muted hover:text-cyan-400 hover:bg-cyan-400/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Search */}
        <div className="ml-auto flex items-center gap-2 bg-card border border-border rounded-full px-3.5 py-1.5">
          <input
            type="text"
            placeholder="Buscar notícias..."
            className="bg-transparent border-0 outline-0 text-sm text-foreground placeholder-muted w-40 font-body"
          />
          <Search className="w-4 h-4 text-muted cursor-pointer" />
        </div>
      </div>
    </nav>
  );
}
