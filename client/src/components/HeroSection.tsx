export default function HeroSection() {
  const topicsBar = [
    '🤖 IA',
    '📱 iPhone',
    '🤖 Robótica',
    '🚀 Espaço',
    '🎮 Games',
    '💻 Notebooks',
    '📡 5G',
    '🔋 Energia',
    '🛡️ Segurança',
    '🌐 Internet',
    '💡 Dicas',
    '📊 Comparativos',
  ];

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Topics Bar */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {topicsBar.map((topic) => (
          <a
            key={topic}
            href="#"
            className="px-4 py-2 bg-card border border-border rounded-full text-sm font-600 text-muted hover:text-cyan-400 hover:border-cyan-400 transition-all duration-200 whitespace-nowrap"
          >
            {topic}
          </a>
        ))}
      </div>

      {/* Hero Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Feature Card */}
        <div className="md:col-span-2 md:row-span-2 relative rounded-xl overflow-hidden bg-card group cursor-pointer">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663401167865/E523ucPDbdfp8dJpiGDPPd/hero-gpt5-ai-h3SiS8PzjmPPnwqWpAt6zM.webp"
            alt="GPT-5 IA"
            className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-400"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-7">
            <span className="inline-block px-3 py-1 bg-purple-900/40 text-purple-300 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
              Inteligência Artificial
            </span>
            <h2 className="text-2xl font-800 text-white mb-2 line-clamp-2" style={{ fontFamily: "'Syne', sans-serif" }}>
              GPT-5 chega ao Brasil: tudo que você precisa saber sobre a nova IA da OpenAI
            </h2>
            <p className="text-sm text-white/70 mb-3">
              O modelo mais avançado da OpenAI promete revolucionar a forma como usamos assistentes de IA.
            </p>
            <div className="flex items-center gap-2 text-xs text-white/50">
              <span>Por Redação TechPulse</span>
              <span className="w-1 h-1 rounded-full bg-white/50" />
              <span>Há 2 horas</span>
              <span className="w-1 h-1 rounded-full bg-white/50" />
              <span>5 min de leitura</span>
            </div>
          </div>
        </div>

        {/* Side Cards */}
        <div className="space-y-4">
          {[
            {
              tag: 'Celulares',
              title: 'Samsung Galaxy S26 Ultra vaza com câmera de 200MP',
              time: 'Há 3 horas • 4 min',
              img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&q=80',
            },
            {
              tag: 'Gadgets',
              title: 'Apple Vision Pro 2 é confirmado com novo chip',
              time: 'Há 5 horas • 3 min',
              img: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=300&q=80',
            },
            {
              tag: 'Tecnologia',
              title: 'Tesla lança robô Optimus G2 com habilidades avançadas',
              time: 'Há 7 horas • 6 min',
              img: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=300&q=80',
            },
          ].map((card, i) => (
            <div
              key={i}
              className="flex gap-3 rounded-xl overflow-hidden bg-card border border-border hover:border-cyan-400 transition-all duration-200 cursor-pointer group"
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-28 h-28 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="flex-1 p-3 flex flex-col justify-center">
                <span className={`inline-block px-2 py-0.5 text-xs font-bold uppercase tracking-wider rounded-full mb-1 ${
                  card.tag === 'Celulares' ? 'bg-cyan-900/25 text-cyan-300' :
                  card.tag === 'Gadgets' ? 'bg-pink-900/25 text-pink-300' :
                  'bg-yellow-900/25 text-yellow-300'
                }`} style={{ fontFamily: "'Syne', sans-serif" }}>
                  {card.tag}
                </span>
                <h3 className="text-sm font-700 text-white line-clamp-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {card.title}
                </h3>
                <div className="text-xs text-muted mt-1">{card.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
