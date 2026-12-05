# Site institucional Softeum

Site em React + Vite (deploy na Vercel) com as funções serverless em `api/`.

## Variáveis de ambiente

Configure todas em **Vercel > Settings > Environment Variables** (Production,
Preview e Development) e refaça o deploy. Localmente, crie um `.env` a partir do
`.env.example`.

| Variável | Onde é usada | Para quê |
|---|---|---|
| `RESEND_API_KEY` | `api/send-demo.ts` | Envio do e-mail do formulário de demonstração para `comercial@softeum.com.br`. |

O site não usa banco de dados: cada contato do formulário chega por e-mail.

## Diagnóstico

`GET /api/health` responde o estado da chave da Resend e do domínio remetente —
sem devolver nenhuma chave.

## Scripts

```sh
npm install
npm run dev      # ambiente local
npm run lint
npm run test     # vitest
npm run build
```
