export default function BreakingNews() {
  const breakingNews = [
    'OpenAI lança GPT-5 com capacidades multimodais avançadas',
    'Apple anuncia evento especial para 15 de abril',
    'Samsung Galaxy S26 vaza com chip exclusivo',
    'Google Maps recebe update com IA generativa',
    'Starlink ativa nova faixa de velocidade no Brasil',
  ];

  return (
    <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-bold uppercase tracking-widest px-5 py-1.5 flex items-center gap-3 overflow-hidden">
      <span className="bg-black/25 px-2.5 py-0.5 rounded-2xl whitespace-nowrap">
        🔴 AGORA
      </span>
      <div className="flex gap-3 whitespace-nowrap animate-marquee">
        {breakingNews.map((news, i) => (
          <span key={i}>
            {news} &nbsp;•&nbsp;
          </span>
        ))}
        {breakingNews.map((news, i) => (
          <span key={`repeat-${i}`}>
            {news} &nbsp;•&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}
