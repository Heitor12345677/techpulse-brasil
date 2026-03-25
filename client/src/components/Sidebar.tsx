export default function Sidebar() {
  const trendingItems = [
    { num: '01', title: 'Como usar IA para ganhar dinheiro em 2026: guia completo', comments: '342' },
    { num: '02', title: 'WhatsApp vai cobrar mensalidade? Entenda o que é verdade', comments: '281' },
    { num: '03', title: '5G chega a mais 50 cidades brasileiras em março', comments: '197' },
    { num: '04', title: 'Celular bom e barato 2026: as melhores opções abaixo de R$1.500', comments: '154' },
    { num: '05', title: 'Internet Starlink vale a pena no Brasil? Testamos por 60 dias', comments: '132' },
  ];

  const popularTopics = [
    'ChatGPT', 'iPhone', 'Android', 'Tesla', 'Starlink', '5G', 'OpenAI', 'Nintendo', 'VPN', 'Deepfake'
  ];

  return (
    <aside className="space-y-6">
      {/* Newsletter Widget */}
      <div className="bg-card border border-border rounded-xl p-5 space-y-3">
        <div className="text-2xl">📨</div>
        <h3 className="text-sm font-700 text-white" style={{ fontFamily: "'Syne', sans-serif" }}>Fique por dentro</h3>
        <p className="text-xs text-muted">
          Receba as melhores notícias de tech direto no seu email, todo dia às 8h.
        </p>
        <input
          type="email"
          placeholder="seu@email.com"
          className="w-full px-3 py-2 bg-background border border-border rounded-lg text-sm text-foreground placeholder-muted focus:outline-none focus:border-cyan-400 transition-colors"
        />
        <button className="w-full px-3 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-sm font-600 rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-200">
          Quero receber grátis →
        </button>
      </div>

      {/* Trending Widget */}
      <div className="bg-card border border-border rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-700 text-white flex items-center gap-2" style={{ fontFamily: "'Syne', sans-serif" }}>
          <span className="w-1 h-1 rounded-full bg-cyan-400" />
          Mais Comentados
        </h3>
        <div className="space-y-3">
          {trendingItems.map((item) => (
            <div key={item.num} className="flex gap-3 cursor-pointer group">
              <div className="text-xs font-800 text-cyan-400 w-6" style={{ fontFamily: "'Syne', sans-serif" }}>
                {item.num}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-600 text-white group-hover:text-cyan-400 transition-colors line-clamp-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {item.title}
                </h4>
                <div className="text-xs text-muted mt-1">
                  💬 {item.comments} comentários
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Topics Widget */}
      <div className="bg-card border border-border rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-700 text-white flex items-center gap-2" style={{ fontFamily: "'Syne', sans-serif" }}>
          <span className="w-1 h-1 rounded-full bg-cyan-400" />
          Tópicos Populares
        </h3>
        <div className="flex flex-wrap gap-2">
          {popularTopics.map((topic) => (
            <a
              key={topic}
              href="#"
              className="px-3 py-1 bg-background border border-border text-muted text-xs rounded-full hover:border-cyan-400 hover:text-cyan-400 transition-all duration-200"
            >
              {topic}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
