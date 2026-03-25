# Configuração do Google AdSense — TechPulse Brasil

## 📋 Passo a Passo para Integração

### 1. Criar Conta no Google AdSense
- Acesse [Google AdSense](https://www.google.com/adsense/)
- Faça login com sua conta Google
- Clique em "Começar"
- Insira o URL do seu site

### 2. Verificar o Site
- Google enviará um código de verificação
- Adicione o código no `<head>` do seu site
- Aguarde a verificação (pode levar alguns dias)

### 3. Obter Seu Código de Cliente
Após aprovação, você receberá um código como:
```
ca-pub-XXXXXXXXXXXXXXXX
```

### 4. Integrar no Projeto

#### Opção A: Adicionar Script Global (Recomendado)
Edite `client/index.html` e adicione no `<head>`:
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
```

#### Opção B: Usar Variável de Ambiente
1. Crie um arquivo `.env.local`:
```
VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
```

2. O script será automaticamente injetado nos componentes de anúncio

### 5. Tipos de Anúncios Implementados

#### Leaderboard (Topo)
- Tamanho: 728×90 ou responsivo
- Localização: Acima da hero section
- Componente: `<AdBannerTop />`

#### In-Content (Meio do Conteúdo)
- Tamanho: 728×90 ou responsivo
- Localização: Entre seções de artigos
- Componente: `<AdInContent />`

#### Sidebar (Lateral)
- Tamanho: 300×250 ou 300×600
- Localização: Sidebar direita
- Componente: `<AdSidebar />`

#### Mobile (Mobile)
- Tamanho: 320×100 ou 320×50
- Localização: Topo em mobile
- Componente: Automático em `<AdBannerTop />`

### 6. Formatos de Anúncio Suportados

O projeto suporta:
- **Display Ads** — Anúncios gráficos padrão
- **Native Ads** — Anúncios nativos (recomendado para melhor UX)
- **Link Ads** — Anúncios de links (opcional)

### 7. Boas Práticas

✅ **Faça:**
- Coloque anúncios em locais visíveis mas não intrusivos
- Use formatos responsivos para melhor experiência
- Teste em diferentes dispositivos
- Monitore o desempenho no AdSense Dashboard

❌ **Evite:**
- Clicar em seus próprios anúncios
- Encorajar cliques artificiais
- Colocar muitos anúncios acima do conteúdo
- Anúncios que cobrem conteúdo importante

### 8. Monitorar Desempenho

1. Acesse [Google AdSense Dashboard](https://adsense.google.com/)
2. Veja estatísticas de impressões, cliques e ganhos
3. Otimize posicionamento dos anúncios conforme performance

### 9. Troubleshooting

**Anúncios não aparecem?**
- Verifique se o código de cliente está correto
- Aguarde 24-48h após adicionar o script
- Verifique o console do navegador (F12) para erros

**Baixo CTR (Taxa de Clique)?**
- Experimente diferentes tamanhos de anúncios
- Mude a posição dos anúncios
- Use formatos nativos em vez de display

**Conta suspensa?**
- Revise as políticas do AdSense
- Verifique tráfego suspeito
- Contate o suporte do Google

## 📊 Locais de Anúncios no TechPulse Brasil

| Localização | Tamanho | Componente | Prioridade |
|------------|--------|-----------|-----------|
| Topo (Desktop) | 728×90 | `<AdBannerTop />` | Alta |
| Topo (Mobile) | 320×100 | `<AdBannerTop />` | Alta |
| Após Hero | 728×90 | `<AdInContent />` | Média |
| Após Trending | 728×90 | `<AdInContent />` | Média |
| Após Ofertas | 728×90 | `<AdInContent />` | Média |
| Sidebar Top | 300×250 | `<AdSidebar />` | Alta |
| Sidebar Bottom | 300×600 | `<AdSidebar />` | Média |

## 🔑 Variáveis de Ambiente

```env
# Google AdSense
VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
VITE_ADSENSE_ENABLED=true
```

## 📞 Suporte

- [Google AdSense Help](https://support.google.com/adsense)
- [AdSense Policies](https://support.google.com/adsense/answer/48182)
- [AdSense Optimization Tips](https://support.google.com/adsense/answer/17954)
