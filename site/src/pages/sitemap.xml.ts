import { SITE, SEO } from "@/data/seo.mjs";
const hoje = new Date().toISOString().slice(0, 10);
export const GET = () => new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + Object.keys(SEO).map(u => "  <url><loc>" + SITE + u + "</loc><lastmod>" + hoje + "</lastmod></url>").join("\n") + "\n</urlset>\n", { headers: { "Content-Type": "application/xml" } });
