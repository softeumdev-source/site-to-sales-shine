import { M as MM, FAMILIAS as FF } from "./modulos.mjs";
import { N as NN, GRUPOS as GG, SOB as SS } from "./normas.mjs";
import JJ from "./normas.json";
import ICO from "./icones.json";

export type Cor = [string, string, string];
export const M = MM as Record<string, any>;
export const FAMILIAS = FF as [string, string[]][];
export const N = NN as Record<string, any>;
export const GRUPOS = GG as [string, string[]][];
export const SOB = SS as [string, [string, string, string, string[]][]][];
const J = JJ as Record<string, any>;
export const MK = FAMILIAS.flatMap(f => f[1]);
export const NK = GRUPOS.flatMap(g => g[1]);
export const norma = (k: string) => J[N[k].v[0]];
export const totalReq = NK.reduce((s, k) => s + norma(k).total, 0);
export const urlMod = (k: string) => "/modulos/" + M[k].slug + "/";
const extra: Record<string, string> = {
  sgi: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12.500 9 5 9-5M3 17l9 5 9-5"/>',
  vendas: '<path d="M3 4h18l-7 8.500V19l-4 2v-8.500z"/>',
  sign: '<path d="M4 20h16M5 16l1-4L16.500 1.500l3 3L9 15z"/>',
  fiscal: '<path d="M5.500 2.500h13v19l-3.250-2.200L12 21.500l-3.250-2.200-3.250 2.200z"/><path d="M9 8h6M9 12h6"/>',
  email: ICO.flow, whats: ICO.sac,
  ia: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4M9 13h.01M15 13h.01M9.500 16h5"/>',
};
export const icone = (k: string) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + (extra[k] ?? (ICO as any)[k] ?? "") + "</svg>";
export const COR: Record<string, Cor> = {
  casa: ["#b9adf0", "#4a4fb5", "#eeedfc"],
  sgi: ["#f79aba", "#a83a66", "#fdecf2"],
  flow: ["#8cc4f5", "#1f62a8", "#e6f2fd"],
  vendas: ["#bda9ee", "#6147a8", "#f0ebfc"],
  sign: ["#9aa8f2", "#3f4fb0", "#eaedfd"],
  fiscal: ["#cfe84a", "#55620a", "#f3f8d8"],
  email: ["#8cc4f5", "#1f62a8", "#e6f2fd"],
  whats: ["#7fd9b0", "#0b6e4a", "#e0f7ec"],
  ia: ["#d8a8ea", "#7e3f9e", "#f8ecfd"],
  ...Object.fromEntries(Object.entries(M).map(([k, m]) => [k, m.cor])),
};
// cor cheia do ícone de cada produto
const VIVA: Record<string, string> = { ecm: "#0284c7", eqm: "#059669", audit: "#6d4ae0", sac: "#e0560b", grc: "#d92d3a", bcm: "#a87400", aigov: "#9333ea", esg: "#4b8b16", eam: "#4a6079", ehsm: "#c2620a", lms: "#c026a3", bpm: "#0b8794", itsm: "#2563eb", ppm: "#db2777", sgi: "#c8326b", flow: "#1d6fd1", vendas: "#6941c6", sign: "#3f4fd0", fiscal: "#758600", email: "#1d6fd1", whats: "#0f8f5a", ia: "#a63fd0" };
export const est = (k: string) => { const c = COR[k]; return "--base:" + c[0] + ";--forte:" + c[1] + ";--suave:" + c[2] + ";--viva:" + (VIVA[k] ?? c[1]); };
export const WA = "https://wa.me/5547996592551";
export const SOL = [
  { k: "flow", u: "/flow/", n: "Softeum Flow", t: "Lê o pedido que chega por e-mail ou WhatsApp e lança no ERP." },
  { k: "sgi", u: "/sgi/", n: "Softeum SGI", t: "Qualidade, segurança, documentos e normas ISO em 14 módulos." },
  { k: "vendas", u: "/vendas/", n: "Softeum Vendas", t: "CRM com funil, conversas, agenda, propostas e contratos." },
  { k: "sign", u: "/assinatura/", n: "Softeum Sign", t: "Assinatura eletrônica de documentos, com prova de cada etapa." },
  { k: "fiscal", u: "/fiscal/", n: "Softeum Fiscal", t: "Busca, confere e emite notas fiscais, com alerta quando o imposto não bate." },
];
export const FMOD = [
  { k: "email", u: "/flow/email/", n: "Pedidos por e-mail", t: "Lê os arquivos de pedido que chegam na caixa da empresa." },
  { k: "whats", u: "/flow/whatsapp/", n: "Pedidos por WhatsApp", t: "Foto, áudio, texto ou arquivo viram pedido conferido." },
  { k: "ia", u: "/flow/vendedor-ia/", n: "Vendedor de IA", t: "Conversa com o cliente e monta o pedido com a sua tabela." },
];
export const INTERESSES = {
  "Soluções": ["Softeum Flow", "Softeum SGI completo", "Softeum Fiscal", "Softeum Vendas (CRM)", "Softeum Sign (assinatura)"],
  "Módulos do Flow": ["Flow: pedidos por e-mail", "Flow: pedidos por WhatsApp", "Flow: Vendedor de IA"],
  "Módulos do SGI": MK.map(k => M[k].nome as string),
};
export const IMPL: [string, string][] = [
  ["Demonstração", "Você conta como trabalha hoje e conhece as telas que resolvem a sua necessidade."],
  ["Configuração", "Cadastros, formulários, permissões e, quando for o caso, a integração com o ERP."],
  ["Treinamento", "As pessoas aprendem com as telas que vão usar, no computador e no celular."],
  ["Uso diário", "A equipe acompanha o início do uso e ajusta o que for preciso."],
];
export const CEL: Record<string, [string, string]> = {
  audit: ["Auditoria no celular", "A equipe baixa a auditoria, responde sem sinal e sincroniza na volta."],
  eam: ["Ordem de serviço no bolso", "O técnico baixa as ordens, trabalha sem rede e envia tudo depois."],
  ehsm: ["Relato em menos de um minuto", "Quem viu o risco escolhe o tipo, tira a foto e envia. Vale para qualquer pessoa da empresa."],
  eqm: ["Registro no posto de trabalho", "A leitura do ponto de controle é feita na linha, com o limite na tela, mesmo sem internet."],
  lms: ["A sala de cada pessoa", "Treinamentos por fazer, certificados e habilitações na palma da mão."],
  ecm: ["O documento certo, no celular", "A pessoa abre a versão vigente e confirma a leitura de onde estiver."],
};
const ERP: [string, string] = ["Funciona com o meu ERP?", "Sim. O Flow entrega por API, por aviso automático ou por arquivo, conforme o que o seu ERP aceita. A nossa equipe cuida da integração com a sua TI."];
export const FAQ_FLOW: [string, string][] = [ERP,
  ["E se a leitura errar?", "O pedido passa pelas conferências antes de seguir. O que estiver diferente do esperado espera a revisão de uma pessoa."],
  ["O sistema mexe nos meus e-mails?", "Não. Ele só lê os pedidos. Não apaga nem move mensagens."],
  ["Que arquivos ele não lê?", "Word antigo (.doc), mensagem salva do Outlook (.msg), arquivo compactado (.zip) e links do OneDrive ou do SharePoint. O pedido precisa vir no próprio arquivo."],
  ["O que a minha empresa precisa fornecer?", "As contas que recebem os pedidos, as planilhas de produtos, clientes e preços e uma pessoa da TI para a ligação com o ERP."],
  ["Posso revisar tudo no começo?", "Sim. Você libera o envio automático quando a equipe confiar."]];
export const FP: Record<string, any> = {
  email: { slug: "email", int: "Flow: pedidos por e-mail", h1: "O pedido chega na caixa de entrada e segue para o ERP", sub: "O vendedor encaminha ou o comprador manda direto. O Flow lê o anexo, confere e entrega.",
    f: [["Vários formatos", "PDF, PDF escaneado, Word, Excel, CSV, XML e foto."], ["Sem cadastrar layout", "Cada comprador continua mandando o pedido do jeito dele."], ["Um pedido por loja", "O documento com várias lojas vira um pedido para cada uma."], ["O seu código", "O código do cliente é convertido no código do seu cadastro."]],
    faq: [["O Flow apaga ou move mensagens?", "Não. Ele só lê os pedidos."], ERP] },
  whats: { slug: "whatsapp", int: "Flow: pedidos por WhatsApp", h1: "O pedido do WhatsApp conferido antes de virar venda", sub: "O comprador e o vendedor mandam no número da empresa, como já fazem hoje. O número responde, recebe e confirma o pedido.",
    chat: ["Conta comercial", [["eu", "Bom dia! Vou mandar o pedido da semana"], ["", "Olá! Envie o documento do pedido (PDF, planilha ou foto) ou um áudio com os itens."], ["eu", "📄 pedido_8841.pdf"], ["", "Pedido recebido. Nº 8841, 11 itens, R$ 9.482,30"]]],
    f: [["Foto e áudio", "A foto do papel é lida e o áudio é transcrito antes da conferência."], ["Resposta automática", "Pede o documento a quem escreve e confirma o que recebeu, com número e total."], ["Só quem é cadastrado", "O número de comprador ou vendedor é lido. Os outros ficam separados."], ["Pessoa antes do ERP", "Pedido por texto ou áudio passa pela revisão antes de seguir."]],
    faq: [["Preciso trocar o número da empresa?", "Isso depende de como o número é usado hoje. A nossa equipe avalia com você na demonstração."], ERP] },
  ia: { slug: "vendedor-ia", int: "Flow: Vendedor de IA", h1: "Um vendedor que atende a qualquer hora", sub: "Ele conversa no WhatsApp, acha o produto no catálogo, usa a tabela de cada cliente e só lança o pedido depois do “sim”.",
    chat: ["Assistente automático", [["eu", "Oi! Quero 10 rolos de cabo 2,5 mm e 6 caixas de disjuntor 20 A"], ["", "Achei no catálogo: cabo 2,5 mm a R$ 173,40 o rolo e disjuntor a R$ 78,90 a caixa. Mais algum item?"], ["eu", "Só isso"], ["", "Resumo: 10 rolos de cabo, 6 cx de disjuntor. Total de R$ 2.207,40. Confirma?"], ["eu", "Sim"], ["", "Pedido 31244 lançado. Obrigado!"]]],
    f: [["Produto do catálogo", "Só oferece o que está ativo no seu cadastro."], ["Preço da tabela", "O preço vem da tabela daquele cliente, nunca da IA."], ["Só lança com o “sim”", "Manda o resumo e espera a confirmação."], ["Passa para uma pessoa", "Chama a sua equipe quando o cliente pede ou quando não entende."]],
    faq: [["Funciona sozinho?", "Ele é contratado junto com o módulo de pedidos por WhatsApp."], ["A IA pode dar desconto?", "Não. Ela usa apenas os preços da tabela cadastrada para o cliente."]] },
};
