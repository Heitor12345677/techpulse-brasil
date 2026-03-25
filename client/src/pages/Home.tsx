import Navbar from '@/components/Navbar';
import BreakingNews from '@/components/BreakingNews';
import AdBannerTop from '@/components/AdBannerTop';
import HeroSection from '@/components/HeroSection';
import ArticleCard from '@/components/ArticleCard';
import AdInContent from '@/components/AdInContent';
import Sidebar from '@/components/Sidebar';
import AdSidebar from '@/components/AdSidebar';
import AdMobileAnchor from '@/components/AdMobileAnchor';
import Footer from '@/components/Footer';

export default function Home() {
  const trendingArticles = [
    {
      tag: 'IA',
      title: 'Claude 4 vs GPT-5: qual IA é melhor para trabalho em 2026?',
      excerpt: 'Testamos os dois modelos durante 30 dias em tarefas reais de produtividade...',
      views: '48.2k views • Há 1 dia',
      image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&q=80',
    },
    {
      tag: 'Review',
      title: 'Review: MacBook Air M4 é o notebook mais equilibrado do mercado',
      excerpt: 'Depois de 3 semanas de testes intensivos, chegamos a uma conclusão clara...',
      views: '31.7k views • Há 2 dias',
      image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&q=80',
    },
    {
      tag: 'Segurança',
      title: 'Novo golpe no WhatsApp clona sua voz com IA — veja como se proteger',
      excerpt: 'Criminosos usam deepfake de áudio para enganar parentes de vítimas...',
      views: '22.4k views • Há 3 dias',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&q=80',
    },
  ];

  const aiArticles = [
    {
      tag: 'IA',
      title: 'Google lança Gemini Ultra 2.0 com janela de contexto de 2 milhões de tokens',
      excerpt: 'Novo modelo promete revolucionar processamento de grandes volumes de dados...',
      views: '12.3k',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=200&q=80',
    },
    {
      tag: 'IA',
      title: 'Meta lança Llama 4 open source e ameaça domínio do ChatGPT',
      excerpt: 'Modelo open source da Meta chega com performance comparável aos líderes...',
      views: '9.1k',
      image: 'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?w=200&q=80',
    },
    {
      tag: 'IA',
      title: 'Robô com IA aprende a cozinhar sozinho após 5 horas de treino',
      excerpt: 'Pesquisadores desenvolvem sistema que aprende tarefas complexas rapidamente...',
      views: '7.2k',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=200&q=80',
    },
    {
      tag: 'IA',
      title: '5 prompts que vão dobrar sua produtividade no trabalho com IA',
      excerpt: 'Guia prático com técnicas avançadas de prompt engineering para profissionais...',
      views: '5.8k',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&q=80',
    },
  ];

  const offers = [
    {
      discount: '32% OFF',
      title: 'Smartwatch Samsung Galaxy Watch 7',
      price: 'R$ 899',
      store: 'Amazon • Frete grátis',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80',
    },
    {
      discount: '45% OFF',
      title: 'Fone Sony WH-1000XM5 ANC',
      price: 'R$ 1.290',
      store: 'Americanas • Parcelado',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80',
    },
    {
      discount: '28% OFF',
      title: 'Kindle 16GB com iluminação',
      price: 'R$ 559',
      store: 'Amazon • Prime',
      image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=200&q=80',
    },
    {
      discount: '51% OFF',
      title: 'Fone HUAWEI FreeClip 2',
      price: 'R$ 643',
      store: 'Shopee • Cupom ativo',
      image: 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=200&q=80',
    },
  ];

  const reviews = [
    {
      tag: 'Review',
      title: 'Review iPhone 17 Pro: câmera periscópio muda tudo',
      excerpt: 'A Apple finalmente entregou o salto de câmera que esperávamos há anos...',
      views: '',
      rating: '9.2/10 • 8 min',
      image: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&q=80',
    },
    {
      tag: 'Review',
      title: 'RTX 5090 testada: a GPU mais poderosa da história',
      excerpt: 'Nvidia entregou monstro de performance — mas o preço vai sangrar seu bolso...',
      views: '',
      rating: '8.8/10 • 10 min',
      image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663401167865/E523ucPDbdfp8dJpiGDPPd/featured-robot-ai-DE5PnhpT9AqGnAqF7hjD7d.webp',
    },
    {
      tag: 'Review',
      title: 'Pixel 9a: o melhor custo-benefício do mercado Android em 2026',
      excerpt: 'Google acertou na fórmula do intermediário-premium com IA embarcada...',
      views: '',
      rating: '9.0/10 • 7 min',
      image: 'https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=400&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <BreakingNews />
      <AdBannerTop />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-5 py-8">
        <HeroSection />

        {/* Content + Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          <main className="lg:col-span-2 space-y-12">
            {/* Ad: After Hero */}
            <AdInContent />

            {/* Trending Section */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-sm" />
                <h2 className="text-2xl font-800 text-white" style={{ fontFamily: "'Syne', sans-serif" }}>🔥 Mais Lidas Hoje</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {trendingArticles.map((article, i) => (
                  <ArticleCard key={i} {...article} />
                ))}
              </div>
            </section>

            {/* Ad: After Trending */}
            <AdInContent />

            {/* AI Section */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-sm" />
                <h2 className="text-2xl font-800 text-white" style={{ fontFamily: "'Syne', sans-serif" }}>🤖 Inteligência Artificial</h2>
              </div>
              <div className="space-y-3">
                {aiArticles.map((article, i) => (
                  <div key={i} className="flex gap-4 p-3.5 bg-card border border-border rounded-xl hover:border-cyan-400 transition-all duration-200 cursor-pointer group">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-24 h-24 object-cover rounded-lg group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="inline-block px-2 py-0.5 bg-purple-900/25 text-purple-300 text-xs font-bold uppercase tracking-wider rounded-full mb-1">
                        {article.tag}
                      </span>
                      <h3 className="text-sm font-head font-700 text-white line-clamp-2 mb-1">
                        {article.title}
                      </h3>
                      <div className="text-xs text-muted">
                        👁 {article.views}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Ad: After AI */}
            <AdInContent />

            {/* Offers Section */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-sm" />
                <h2 className="text-2xl font-800 text-white" style={{ fontFamily: "'Syne', sans-serif" }}>🛒 Melhores Ofertas do Dia</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {offers.map((offer, i) => (
                  <div key={i} className="relative rounded-xl overflow-hidden bg-card border border-border hover:border-cyan-400 transition-all duration-200 cursor-pointer group">
                    <div className="relative overflow-hidden h-40">
                      <img
                        src={offer.image}
                        alt={offer.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
                      />
                      <div className="absolute top-3 right-3 px-3 py-1 bg-pink-500 text-white text-xs font-bold rounded-lg">
                        {offer.discount}
                      </div>
                    </div>
                    <div className="p-3.5">
                      <h4 className="text-sm font-700 text-white line-clamp-2 mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                        {offer.title}
                      </h4>
                      <div className="text-lg font-800 text-cyan-400 mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                        {offer.price}
                      </div>
                      <div className="text-xs text-muted mb-3">
                        {offer.store}
                      </div>
                      <button className="w-full px-3 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/50 text-cyan-300 text-xs font-600 rounded-lg hover:bg-gradient-to-r hover:from-cyan-500/40 hover:to-purple-500/40 transition-all duration-200">
                        Ver oferta →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Reviews Section */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-gradient-to-b from-cyan-400 to-purple-400 rounded-sm" />
                <h2 className="text-2xl font-800 text-white" style={{ fontFamily: "'Syne', sans-serif" }}>⭐ Reviews & Análises</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {reviews.map((review, i) => (
                  <ArticleCard key={i} {...review} rating={review.rating} />
                ))}
              </div>
            </section>
          </main>

          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            {/* Ad: Sidebar Top */}
            <AdSidebar format="rectangle" slot="1111111111" />
            
            <Sidebar />
            
            {/* Ad: Sidebar Bottom */}
            <AdSidebar format="half-page" slot="2222222222" />
          </aside>
        </div>
      </div>

      <Footer />
      <AdMobileAnchor />
    </div>
  );
}
