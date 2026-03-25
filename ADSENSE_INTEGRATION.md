# Integração Google AdSense — Guia Completo

## 🎯 Visão Geral

O TechPulse Brasil foi configurado com **componentes prontos para AdSense**. Você só precisa adicionar seu código de cliente para ativar a monetização.

## 📍 Locais de Anúncios Implementados

### 1. **Banner Top (Topo da Página)**
- **Componente:** `AdBannerTop`
- **Desktop:** 728×90 (Leaderboard)
- **Mobile:** 320×100 (Mobile Banner)
- **Localização:** Entre navbar e hero section
- **Slot ID:** `1234567890` (desktop) / `0987654321` (mobile)

### 2. **In-Content (Meio do Conteúdo)**
- **Componente:** `AdInContent`
- **Formato:** 728×90 ou Responsivo
- **Localização:** 3 posições estratégicas:
  - Após hero section
  - Após trending articles
  - Após AI news section
- **Slot IDs:** `5678901234`

### 3. **Sidebar (Lateral Direita)**
- **Componente:** `AdSidebar`
- **Formatos:**
  - Top: 300×250 (Medium Rectangle)
  - Bottom: 300×600 (Half Page)
- **Slot IDs:** `1111111111` (top) / `2222222222` (bottom)

## 🚀 Como Ativar

### Passo 1: Obter seu Client ID do AdSense

1. Acesse [Google AdSense](https://www.google.com/adsense/)
2. Faça login com sua conta Google
3. Clique em **"Começar"** e siga o processo de verificação
4. Após aprovação, vá para **Configurações → Conta**
5. Copie seu **ID de publicador** (formato: `ca-pub-XXXXXXXXXXXXXXXX`)

### Passo 2: Adicionar o Script AdSense

Edite `client/index.html` e adicione no `<head>`:

```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
```

Substitua `ca-pub-XXXXXXXXXXXXXXXX` pelo seu ID real.

### Passo 3: Ativar Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
VITE_ADSENSE_ENABLED=true
```

### Passo 4: Reiniciar o Servidor

```bash
npm run dev
# ou
pnpm dev
```

### Passo 5: Verificar

1. Abra o site em `http://localhost:3000`
2. Você deve ver anúncios reais no lugar dos placeholders
3. Verifique o console (F12) para erros

## 🔧 Customização de Slots

Cada anúncio tem um **Slot ID** único. Para customizar:

### Criar Novo Slot no AdSense

1. Acesse [Google AdSense Dashboard](https://adsense.google.com/)
2. Vá para **Anúncios → Unidades de anúncio**
3. Clique em **Novo**
4. Escolha o formato (Display, Native, etc.)
5. Copie o **Slot ID** gerado

### Atualizar Slot no Código

Edite `client/src/pages/Home.tsx`:

```tsx
// Trocar o slot do banner top
<AdBannerTop slot="SEU_NOVO_SLOT_ID" />

// Trocar slots do sidebar
<AdSidebar format="rectangle" slot="SEU_NOVO_SLOT_ID_1" />
<AdSidebar format="half-page" slot="SEU_NOVO_SLOT_ID_2" />
```

## 📊 Monitorar Performance

### Dashboard do AdSense

1. Acesse [Google AdSense](https://adsense.google.com/)
2. Veja estatísticas em tempo real:
   - **Impressões:** Quantas vezes o anúncio foi exibido
   - **Cliques:** Quantas vezes foi clicado
   - **CTR:** Taxa de clique (%)
   - **Ganhos:** Quanto você ganhou

### Otimizar Ganhos

**Aumentar Impressões:**
- Aumente tráfego do site
- Melhore SEO
- Compartilhe em redes sociais

**Aumentar CTR:**
- Experimente diferentes tamanhos
- Mude posição dos anúncios
- Use formatos nativos

**Aumentar CPM (ganho por mil impressões):**
- Atraia tráfego de países de alta renda
- Melhore qualidade do conteúdo
- Aumente tempo de permanência

## ⚠️ Políticas Importantes

### ✅ Permitido

- Colocar múltiplos anúncios por página
- Usar diferentes formatos
- Otimizar posicionamento
- Monitorar performance

### ❌ Proibido

- Clicar em seus próprios anúncios
- Encorajar cliques artificiais
- Usar bots para gerar tráfego
- Colocar anúncios em conteúdo ilegal
- Violar políticas de conteúdo do Google

**Violações podem resultar em suspensão da conta!**

## 🐛 Troubleshooting

### Anúncios não aparecem

**Solução:**
1. Verifique se o Client ID está correto
2. Confirme que `VITE_ADSENSE_ENABLED=true`
3. Aguarde 24-48h após ativar
4. Verifique console (F12) para erros
5. Limpe cache do navegador

### Vê "Anúncio AdSense" em vez de anúncios reais

**Solução:**
- Você ainda não ativou as variáveis de ambiente
- Siga o Passo 3 acima

### Anúncios aparecem mas não gera ganhos

**Solução:**
1. Verifique se a conta AdSense foi aprovada
2. Confirme que o site está verificado
3. Aguarde 24-48h para primeiros ganhos
4. Aumente tráfego do site

### Conta suspensa

**Solução:**
1. Revise as [Políticas do AdSense](https://support.google.com/adsense/answer/48182)
2. Verifique tráfego suspeito
3. Contate [Suporte Google AdSense](https://support.google.com/adsense)

## 📱 Responsividade

Os anúncios são **totalmente responsivos**:

- **Desktop:** Mostra leaderboard 728×90
- **Tablet:** Mostra versão responsiva
- **Mobile:** Mostra mobile banner 320×100

Nenhuma configuração adicional necessária!

## 🔐 Segurança

### Proteger seu Client ID

- **Nunca** compartilhe seu Client ID em público
- **Nunca** faça commit do `.env.local` no Git
- Use `.env.local` para desenvolvimento local
- Use variáveis de ambiente no servidor de produção

### Arquivo .gitignore

Certifique-se de que `.env.local` está no `.gitignore`:

```
.env.local
.env.*.local
```

## 📞 Suporte

- [Google AdSense Help Center](https://support.google.com/adsense)
- [AdSense Policies](https://support.google.com/adsense/answer/48182)
- [AdSense Community](https://support.google.com/adsense/community)

## 📝 Checklist de Implementação

- [ ] Criar conta no Google AdSense
- [ ] Verificar domínio no AdSense
- [ ] Obter Client ID
- [ ] Adicionar script no `client/index.html`
- [ ] Criar `.env.local` com variáveis
- [ ] Reiniciar servidor de desenvolvimento
- [ ] Testar anúncios no navegador
- [ ] Fazer deploy para produção
- [ ] Monitorar performance no dashboard
- [ ] Otimizar posicionamento conforme necessário

## 🎓 Próximas Etapas

1. **Aumentar Tráfego:** Implemente SEO, marketing social, etc.
2. **Otimizar Conteúdo:** Crie artigos de qualidade que atraiam leitores
3. **A/B Testing:** Teste diferentes tamanhos e posições de anúncios
4. **Análise:** Use Google Analytics para entender seu público
5. **Escalabilidade:** Quando ganhos aumentarem, considere outras monetizações (afiliados, produtos próprios, etc.)

---

**Dúvidas?** Consulte a [documentação oficial do AdSense](https://support.google.com/adsense).
