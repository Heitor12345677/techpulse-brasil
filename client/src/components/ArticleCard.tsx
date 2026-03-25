interface ArticleCardProps {
  tag: string;
  title: string;
  excerpt: string;
  views?: string;
  image: string;
  rating?: string;
}

export default function ArticleCard({ tag, title, excerpt, views, image, rating }: ArticleCardProps) {
  const tagClasses = {
    'IA': 'bg-purple-900/25 text-purple-300',
    'Review': 'bg-yellow-900/25 text-yellow-300',
    'Segurança': 'bg-cyan-900/25 text-cyan-300',
  };

  return (
    <div className="rounded-xl overflow-hidden bg-card border border-border hover:border-cyan-400 transition-all duration-200 cursor-pointer group">
      <div className="relative overflow-hidden h-40">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400"
        />
      </div>
      <div className="p-3.5">
        <span className={`inline-block px-2 py-0.5 text-xs font-bold uppercase tracking-wider rounded-full mb-2 ${
          tagClasses[tag as keyof typeof tagClasses] || 'bg-cyan-900/25 text-cyan-300'
        }`}>
          {tag}
        </span>
        <h3 className="text-sm font-700 text-white line-clamp-2 mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
          {title}
        </h3>
        <p className="text-xs text-muted line-clamp-2 mb-2">
          {excerpt}
        </p>
        <div className="text-xs text-muted">
          {rating ? `⭐ ${rating}` : `👁 ${views}`}
        </div>
      </div>
    </div>
  );
}
