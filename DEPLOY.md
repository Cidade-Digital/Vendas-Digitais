# Deploy — Vendas Digitais (Vercel / institutohernandes.com.br)

Endereço: **https://novosnegocios.institutohernandes.com.br**

- Painel admin: `/admin`
- Landing CRM Família: `/lp/crm-familia`
- Landing + plano de negócio Lava-Jato Self-Service: `/lp/lava-jato-self-service`
- Plano 2 Lava-Jato enxuto (R$ 25 mil, pórtico locado): `/lp/lava-jato-enxuto`

## 1. Tem banco de dados? Onde fica?

**Hoje, não.** O app é 100% front-end (React + Vite). Todos os dados
(`produtos`, `pedidos`, `links`) vivem em `src/data/mock.ts` e ficam só na
memória do navegador (`useState`) — ao recarregar a página, tudo volta ao
estado inicial. Nada é salvo em lugar nenhum.

Para ter persistência de verdade (produtos editáveis, pedidos reais vindos
dos gateways, métricas acumuladas) existem 2 caminhos:

| Opção | Onde fica o banco | Quando usar |
|---|---|---|
| **Supabase** (recomendado) | PostgreSQL hospedado na Supabase (nuvem). Plano free serve para começar. | O front (estático na Vercel) fala direto com o banco via HTTPS. Webhooks dos gateways entram por uma Edge Function. |

O schema pronto para a opção Supabase está em [`db/schema.sql`](db/schema.sql)
(tabelas + view de métricas + RLS + seed dos 4 produtos, todos com 0 vendas).

> **Enquanto o banco não estiver conectado**, o deploy abaixo publica o app
> funcionando com os dados de exemplo (vendas zeradas). O botão
> "Simular venda (webhook)" continua servindo para demonstração.

---

## 2. Deploy na Vercel

Projeto Vercel: `vendas-digitais` (endereço provisório https://vendas-digitais-beta.vercel.app).

Por enquanto o deploy é feito pela linha de comando (`vercel deploy --prod`), porque a
Vercel ainda não tem acesso à organização `Cidade-Digital` no GitHub. Para ter deploy
automático a cada `git push` na `main`: GitHub → Settings da organização → GitHub Apps →
Vercel → liberar o repositório `Vendas-Digitais`; depois, na Vercel, projeto →
Settings → Git → conectar o repositório.

A Vercel detecta o Vite e roda `npm run build`, publicando `dist/`.
O [`vercel.json`](vercel.json) faz:
- rotas do SPA (`/admin`, `/lp/...`) caírem no `index.html`;
- cache longo dos arquivos em `/assets` (têm hash no nome).

Deploy pela linha de comando:
```bash
vercel --prod
```

### Variáveis de ambiente
Vercel → projeto → **Settings → Environment Variables**:

| Variável | Valor |
|---|---|
| `VITE_PUBLIC_BASE_URL` | `https://novosnegocios.institutohernandes.com.br` |
| `VITE_SUPABASE_URL` | (só quando conectar o banco) |
| `VITE_SUPABASE_ANON_KEY` | (só quando conectar o banco) |

---

## 3. Domínio

O domínio `institutohernandes.com.br` está na conta Vercel, mas o DNS fica no
Registro.br. O subdomínio já foi adicionado ao projeto; falta criar no
Registro.br (Painel → domínio → DNS → Editar zona) o registro:

| Tipo | Nome | Valor |
|---|---|---|
| A | `novosnegocios` | `76.76.21.21` |

(É o mesmo IP usado por `biblioteca.institutohernandes.com.br`.)

O SSL é emitido automaticamente pela Vercel depois que o DNS propaga.

O app roda na raiz do subdomínio (`base: "/"`). Para publicar numa subpasta,
defina `BASE_PATH=/pasta/` nas variáveis de ambiente do build.

---

## 5. Próximo passo: ligar o Supabase

1. Criar projeto em supabase.com → rodar [`db/schema.sql`](db/schema.sql) no SQL Editor.
2. `npm i @supabase/supabase-js`
3. Criar `src/lib/supabase.ts`:
   ```ts
   import { createClient } from "@supabase/supabase-js";
   export const supabase = createClient(
     import.meta.env.VITE_SUPABASE_URL,
     import.meta.env.VITE_SUPABASE_ANON_KEY
   );
   ```
4. Trocar `initialProducts` / `initialAffiliateLinks` por leituras do Supabase
   (`supabase.from("products").select()` etc.) em `AdminDashboard.tsx`.
5. Webhook dos gateways → Supabase **Edge Function** que valida a assinatura e
   faz `insert` em `orders` usando a `service_role` key (nunca no front).
   URL a cadastrar nos gateways: `https://<projeto>.functions.supabase.co/checkout-webhook`.
