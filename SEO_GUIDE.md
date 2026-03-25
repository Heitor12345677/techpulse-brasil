# Guia Completo de SEO — TechPulse Brasil

## 📋 Índice

1. [SEO Primário](#seo-primário)
2. [Open Graph & Twitter Card](#open-graph--twitter-card)
3. [Google Analytics 4](#google-analytics-4)
4. [Schema.org Markup](#schemaorg-markup)
5. [robots.txt e sitemap.xml](#robotstxt-e-sitemapxml)
6. [AdSense Slots](#adsense-slots)
7. [Checklist de Implementação](#checklist-de-implementação)

---

## SEO Primário

### Meta Tags Implementadas

| Tag | Valor | Propósito |
|-----|-------|----------|
| `<title>` | TechPulse Brasil — Tecnologia, IA, Celulares e Gadgets \| Notícias 2026 | Título da página (55-60 caracteres) |
| `<meta name="description">` | Notícias diárias de tecnologia... | Descrição (150-160 caracteres) |
| `<meta name="keywords">` | tecnologia brasil, IA, celulares... | Palavras-chave principais |
| `<meta name="robots">` | index, follow, max-snippet:-1... | Instruções para crawlers |
| `<link rel="canonical">` | https://www.techpulsebrasil.com.br/ | URL canônica |

### Boas Práticas Aplicadas

✅ **Title Tag:**
- 55-60 caracteres (ideal para SERPs)
- Inclui palavra-chave principal ("TechPulse Brasil")
- Inclui modificador ("Notícias 2026")

✅ **Meta Description:**
- 150-160 caracteres
- Inclui CTA implícito ("Fique por dentro")
- Contém palavras-chave relevantes

✅ **Keywords:**
- 8-10 palavras-chave principais
- Relacionadas ao nicho (tech, IA, celulares)
- Incluem termos de cauda longa

---

## Open Graph & Twitter Card

### Open Graph Tags

```html
<meta property="og:type" content="website" />
<meta property="og:site_name" content="TechPulse Brasil" />
<meta property="og:title" content="TechPulse Brasil — Tecnologia, IA & Gadgets" />
<meta property="og:description" content="Notícias diárias de tecnologia..." />
<meta property="og:url" content="https://www.techpulsebrasil.com.br/" />
<meta property="og:image" content="https://www.techpulsebrasil.com.br/og-image.jpg" />
<meta property="og:locale" content="pt_BR" />
```

**Benefícios:**
- Melhor visualização em redes sociais (Facebook, LinkedIn, WhatsApp)
- Imagem customizada (1200×630px)
- Descrição otimizada para compartilhamento

### Twitter Card Tags

```html
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:site" content="@techpulsebr" />
<meta name="twitter:title" content="TechPulse Brasil — Tecnologia, IA & Gadgets" />
<meta name="twitter:image" content="https://www.techpulsebrasil.com.br/og-image.jpg" />
```

**Benefícios:**
- Visualização otimizada no Twitter/X
- Card com imagem grande
- Menção de perfil oficial

---

## Google Analytics 4

### Configuração

O script GA4 está no `<head>` do `client/index.html`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Como Ativar

1. **Criar conta no Google Analytics:**
   - Acesse [Google Analytics](https://analytics.google.com/)
   - Clique em "Começar"
   - Crie uma nova propriedade

2. **Obter seu ID de medição:**
   - Vá para Admin → Propriedades → Detalhes da propriedade
   - Copie o ID de medição (formato: `G-XXXXXXXXXX`)

3. **Adicionar ao projeto:**
   - Edite `client/index.html`
   - Substitua `G-XXXXXXXXXX` pelo seu ID real

4. **Verificar implementação:**
   - Abra o site
   - Vá para Google Analytics → Tempo real
   - Você deve ver uma sessão ativa

### Métricas Importantes

| Métrica | O que mede | Objetivo |
|---------|-----------|----------|
| Usuários | Visitantes únicos | Crescimento de audiência |
| Sessões | Visitas | Engajamento |
| Taxa de rejeição | % que saem sem interagir | Qualidade do conteúdo |
| Tempo médio na página | Minutos gastos | Engajamento |
| Conversões | Ações desejadas | ROI |

---

## Schema.org Markup

### Tipos Implementados

#### 1. WebSite Schema
```json
{
  "@type": "WebSite",
  "name": "TechPulse Brasil",
  "url": "https://www.techpulsebrasil.com.br/",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://www.techpulsebrasil.com.br/busca?q={search_term_string}"
  }
}
```

**Benefício:** Habilita busca direta no Google (Sitelinks Search Box)

#### 2. Organization Schema
```json
{
  "@type": "Organization",
  "name": "TechPulse Brasil",
  "url": "https://www.techpulsebrasil.com.br/",
  "logo": "https://www.techpulsebrasil.com.br/logo.png",
  "sameAs": [
    "https://www.facebook.com/techpulsebr",
    "https://www.instagram.com/techpulsebr",
    "https://www.youtube.com/@techpulsebr",
    "https://twitter.com/techpulsebr"
  ]
}
```

**Benefício:** Conecta perfis sociais no Google Knowledge Panel

#### 3. BreadcrumbList Schema
```json
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.techpulsebrasil.com.br/"
    }
  ]
}
```

**Benefício:** Breadcrumbs nos resultados de busca

#### 4. NewsArticle Schema (para cada artigo)
```json
{
  "@type": "NewsArticle",
  "headline": "TÍTULO DO ARTIGO",
  "description": "DESCRIÇÃO",
  "image": "https://...",
  "datePublished": "2026-03-25T08:00:00-03:00",
  "author": {
    "@type": "Person",
    "name": "Redação TechPulse"
  }
}
```

**Benefício:** Artigos aparecem em Google News

### Validar Schema

1. Acesse [Schema.org Validator](https://validator.schema.org/)
2. Copie o HTML da página
3. Cole no validador
4. Verifique se não há erros

---

## robots.txt e sitemap.xml

### robots.txt

Localização: `/client/public/robots.txt`

```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /busca?
Disallow: /tag/
Crawl-delay: 1

User-agent: Googlebot
Allow: /
Crawl-delay: 0

Sitemap: https://www.techpulsebrasil.com.br/sitemap.xml
```

**Propósito:**
- Instruir crawlers sobre quais páginas indexar
- Controlar velocidade de crawling
- Apontar para sitemap

### sitemap.xml

Localização: `/client/public/sitemap.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://www.techpulsebrasil.com.br/</loc>
    <changefreq>hourly</changefreq>
    <priority>1.0</priority>
  </url>
  <!-- ... mais URLs ... -->
</urlset>
```

**Propósito:**
- Listar todas as URLs do site
- Indicar frequência de atualização
- Indicar prioridade de crawling

### Submeter ao Google

1. Acesse [Google Search Console](https://search.google.com/search-console/)
2. Vá para **Sitemaps**
3. Clique em **Novo sitemap**
4. Insira: `https://www.techpulsebrasil.com.br/sitemap.xml`
5. Clique em **Enviar**

---

## AdSense Slots

### Slots Implementados

| Slot ID | Formato | Localização | Tamanho |
|---------|---------|-------------|--------|
| 1111111111 | 728×90 | Topo (Desktop) | Leaderboard |
| 0987654321 | 320×100 | Topo (Mobile) | Mobile Banner |
| 5678901234 | 728×90 | In-Content | Responsivo |
| 1111111111 | 300×250 | Sidebar Top | Medium Rectangle |
| 2222222222 | 300×600 | Sidebar Bottom | Half Page |
| 6666666666 | Autorelaxed | Mobile Bottom | Anchor |

### Componentes AdSense

- `AdBannerTop` — Banner no topo
- `AdInContent` — Anúncios no meio do conteúdo
- `AdSidebar` — Anúncios na lateral
- `AdMobileAnchor` — Anúncio fixo no mobile

### Ativar AdSense

1. Crie conta em [Google AdSense](https://www.google.com/adsense/)
2. Obtenha seu Client ID (`ca-pub-XXXXXXXXXXXXXXXX`)
3. Adicione ao `client/index.html`:
   ```html
   <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
   ```
4. Configure `.env.local`:
   ```
   VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
   VITE_ADSENSE_ENABLED=true
   ```

---

## Checklist de Implementação

### SEO Básico
- [x] Title tag otimizado
- [x] Meta description
- [x] Meta keywords
- [x] Canonical URL
- [x] robots.txt
- [x] sitemap.xml

### Social Media
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] Imagem OG (1200×630px)

### Estruturado
- [x] WebSite Schema
- [x] Organization Schema
- [x] BreadcrumbList Schema
- [x] NewsArticle Schema (template)

### Analytics
- [x] Google Analytics 4 script
- [ ] Configurar GA4 (ID necessário)
- [ ] Submeter sitemap ao GSC

### Performance
- [x] Preconnect para fonts
- [x] Preconnect para AdSense
- [x] DNS prefetch para GA e GTM

### Monetização
- [x] AdSense slots implementados
- [ ] Ativar AdSense (Client ID necessário)

---

## 🚀 Próximos Passos

### Curto Prazo (1-2 semanas)
1. Adicionar Google Analytics ID
2. Ativar Google AdSense
3. Submeter sitemap ao Google Search Console
4. Criar contas em redes sociais

### Médio Prazo (1-2 meses)
1. Criar conteúdo de qualidade (10+ artigos)
2. Otimizar para palavras-chave principais
3. Construir backlinks (guest posts, diretórios)
4. Monitorar rankings no GSC

### Longo Prazo (3-6 meses)
1. Aumentar tráfego orgânico
2. Otimizar taxa de conversão
3. Expandir para novas categorias
4. Considerar outras monetizações (afiliados, produtos)

---

## 📊 Ferramentas Recomendadas

| Ferramenta | Uso | Link |
|-----------|-----|------|
| Google Search Console | Monitorar indexação | https://search.google.com/search-console/ |
| Google Analytics | Analisar tráfego | https://analytics.google.com/ |
| Google PageSpeed Insights | Testar performance | https://pagespeed.web.dev/ |
| Ubersuggest | Pesquisa de keywords | https://ubersuggest.com/ |
| Ahrefs | Análise de backlinks | https://ahrefs.com/ |
| SEMrush | Análise competitiva | https://www.semrush.com/ |

---

## 📞 Suporte

- [Google Search Central](https://developers.google.com/search)
- [Google Analytics Help](https://support.google.com/analytics)
- [Google AdSense Help](https://support.google.com/adsense)
- [Schema.org Documentation](https://schema.org/)
