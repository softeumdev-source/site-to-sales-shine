# Site da Softeum (www.softeum.com.br)

Site em Astro, publicado pela Vercel a partir do ramo `main` (ver `vercel.json` na raiz). O site anterior, em React, continua na raiz só como histórico e não é publicado.

- Títulos e descrições para o Google: `src/data/seo.mjs` (página nova entra ali para ir ao sitemap).
- Formulário: `src/components/Agendar.astro` envia para `../api/send-demo.ts`, que manda o e-mail pelo Resend e registra a conversão do Google Ads.
- `/privacy-policy` e `/terms` não podem mudar de endereço: o Google usa na autorização do Gmail.
