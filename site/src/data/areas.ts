// Funções por área (textos em funcoes.mjs) com as telas que ilustram cada área, na mesma ordem.
import { F as FF } from "./funcoes.mjs";
import { M } from "./site";
import { PROPRIA } from "./detalhes";
export const F = FF as Record<string, any>;
const TELAS: Record<string, string[]> = {
  ecm: ["documentos revisoes", "", "temporalidade assistente", "protocolos", "conformidade lgpd"], eqm: ["ncs", "rastreabilidade", "engenharia", "fornecedores", "calibracao analise", ""],
  audit: ["programa cobertura", "roteiros", "", "constatacoes relatorios", "fornecedores"], sac: ["caixa", "", "recall", "tendencias satisfacao", "clientes bots"],
  grc: ["mapa metodo", "controles", "denuncias", "soa", "lgpd"], bcm: ["bia", "dependencias", "simulador", "planos crise", "exercicios programa"], bpm: ["arquitetura", "instancias", "portal", "mineracao", "robos"],
  eam: ["ativos", "os", "calibracao", "estoque", "oee reformar"], ehsm: ["incidentes", "pt perigos", "epi", "esocial", "residuos obrigacoes"], lms: ["turmas", "matriz", "gap", "ninebox gamificacao", "portal"],
  itsm: ["fila", "calendario", "sla catalogo", "cmdb", ""], aigov: ["inventario", "impacto", "ciclo", "monitoramento", "soa suite"], ppm: ["portfolio", "demandas", "cronograma kanban", "custos", "licoes"], esg: ["inventario descarbonizacao", "verificacao", "energia", "materialidade", "relatorios"],
  sgi: ["nucleo-inicio nucleo-tarefas", "nucleo-analytics", "nucleo-norma-9001 nucleo-comparar", "", ""], flow: ["tela-whatsapp", "", "tela-conferencia", "tela-revisao", "tela-pedidos", "tela-tabela tela-indicadores tela-volume", ""],
  vendas: ["funil", "", "card", "conversas", "", "agenda", ""], sign: ["prep", "", "ass", "docs doc", "", ""], fiscal: ["documentos", "alertas", "", "", "painel analises"],
};
export const areas = (p: any) => F[p.k].areas.map(([t, d, l]: any, i: number) => ({ t, d, l, im: (TELAS[p.k]?.[i] ?? "").split(" ").filter(Boolean).map(n => {
  if (!M[p.k]) { const x = p.telas.find((y: any) => y.src.endsWith("/" + n + ".webp")); if (!x) throw new Error("Tela não encontrada: " + p.k + " " + n); return x; }
  const q = M[p.k].telas.find((y: string[]) => y[0] === n) ?? Object.values(PROPRIA[p.k]).find(y => y[0] === n); if (!q) throw new Error("Tela não encontrada: " + p.k + " " + n);
  return { src: "/img/telas/" + p.k + "-" + n + ".webp", t: q[1], d: q[2], w: 2160, h: 1350 }; }) }));
