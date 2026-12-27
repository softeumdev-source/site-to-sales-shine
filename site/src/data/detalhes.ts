// Complementos das páginas: itens de cada aba, telas que ilustram cada aba e glossário.
import { M } from "./site";
// Para cada módulo, qual tela (posição em "telas") ilustra cada função
const TELA: Record<string, number[][]> = {
  ecm: [[1, 3], [2], [4], [0], [0], [1]], eqm: [[1], [4], [0], [2], [3], [0], [0]], audit: [[1], [2], [3], [4], [0], [1]], sac: [[1], [2], [3], [4], [0], [1]],
  grc: [[1], [2], [4], [3], [0], [0]], bcm: [[1, 2], [3], [0], [4], [0], [0]], bpm: [[1], [3], [4], [2], [0]], eam: [[1], [2], [3], [0], [4], [0]],
  ehsm: [[1], [3, 2], [4], [0], [0], [0]], lms: [[4], [1], [2], [3], [0], [0]], itsm: [[1], [3], [4], [2], [0]], aigov: [[1], [0], [4], [2], [3], [0]],
  ppm: [[1], [0], [2, 4], [3], [0]], esg: [[1, 3], [0], [2], [0], [4]],
};
// Listas escritas à mão, onde separar o texto por vírgula ficaria estranho
const LISTA: Record<string, string> = {
  ecm5: "Busca e resumo com IA|Roda no próprio ambiente, sem enviar os documentos para fora", eqm1: "Inspeção de recebimento, de processo e final|Plano de amostragem|Liberação de lotes|Rastreabilidade|Registro pelo celular, inclusive sem internet",
  eqm5: "Calibração de instrumentos|O instrumento reprovado mostra os lotes medidos por ele", audit0: "Programa anual por risco|Auditorias internas, de fornecedor e de certificação|Qualificação dos auditores|Checagem de independência",
  audit1: "Perguntas geradas das normas, com peso|Testes de controle com população e amostra sorteada|Requisitos por planilha", audit2: "Celular com modo sem internet|Fotos e evidências por item", audit4: "Autoavaliação e resposta por link, sem licença|Documentos com validade controlada", audit5: "Aprovação em sequência ou em paralelo|Várias auditorias de uma vez",
  sac1: "Recolhimento de produto por lote|Cronômetros de prazo|Documentos em rascunho|Reconciliação do que voltou|Simulação anual", sac3: "CSAT, CES e NPS|Questionários próprios|Condições e seções|Vários idiomas", sac5: "Respondem pela base de conhecimento|Passam a conversa para uma pessoa",
  grc5: "Critérios, fórmulas e apetite configuráveis|Aprovação da diretoria", bcm2: "Planos estruturados com aprovação assinada|Versão de bolso para usar sem sistema", bcm4: "Testes e simulados|Evidência e relatório de cada exercício", bcm5: "Programa ISO 22301|Resiliência digital (DORA)",
  ehsm3: "Eventos de acidente (S-2210)|Eventos de exames (S-2220)|Eventos de agentes nocivos (S-2240)|Gerados e validados pelo sistema", lms5: "Cursos de cada pessoa|Provas|Certificados", itsm4: "RH, Facilities e Financeiro no mesmo portal|Cada área com o seu catálogo",
  aigov0: "Sistemas internos e de fornecedores|IA generativa|Uso não autorizado|Fichas de dados e de modelo", aigov1: "Classificação em três réguas|Avaliação de impacto|Testes de robustez e viés|Ataque simulado", aigov5: "Desligada por padrão|Permissão por papel|Limite mensal de uso", ppm1: "Funil com pontuação|Portões de fase com decisão assinada",
};
const itens = (k: string, i: number, d: string) => LISTA[k + i]?.split("|") ?? d.replace(/\.$/, "").split(/, |\. /).map(s => s[0].toUpperCase() + s.slice(1));
// Telas próprias das abas que antes repetiam o painel: módulo, posição da aba, [arquivo, título, legenda]
export const PROPRIA: Record<string, Record<number, string[]>> = {
  ecm: { 3: ["protocolos","Protocolo","O que entrou e saiu, com prazo e quem precisa responder."], 4: ["lgpd","Dados pessoais","Onde há CPF, e-mail ou telefone nos documentos."], 5: ["assistente","Assistente","Pergunte aos documentos e veja de onde veio a resposta."] },
  eqm: { 2: ["engenharia","Engenharia da qualidade","Os modos de falha, com nota, ação e responsável."], 5: ["calibracao","Calibração","Cada instrumento com faixa, validade e situação."], 6: ["analise","Análise crítica","A pauta da reunião já montada com os dados do período."] },
  audit: { 4: ["fornecedores","Auditorias de fornecedor","Nota, classe e documentos a vencer de cada fornecedor."], 5: ["relatorios","Relatórios","O que foi aprovado, quando e quem já deu ciência."] },
  sac: { 4: ["clientes","Clientes B2B","Satisfação, documentos e pendências de cada cliente."], 5: ["bots","Chatbots","Cada assistente com as conversas e as que foram para uma pessoa."] },
  grc: { 4: ["lgpd","Privacidade e LGPD","Tratamentos de dados, pedidos de titulares e incidentes."], 5: ["metodo","Método e apetite","Quanto risco a empresa aceita em cada categoria."] },
  bcm: { 2: ["planos","Planos de continuidade","Cada plano com dono, aprovação e último teste."], 4: ["exercicios","Exercícios e testes","O calendário do ano e o que ficou abaixo da meta."], 5: ["programa","Programa","A aderência à ISO 22301, cláusula por cláusula."] },
  bpm: { 4: ["robos","Robôs","Horas economizadas, execuções e o que parou por erro."] },
  eam: { 3: ["estoque","Almoxarifado","Saldo, ponto de pedido e compras das peças."], 5: ["reformar","Reformar ou substituir","O custo de cada caminho nos próximos anos."] },
  ehsm: { 3: ["esocial","eSocial","Os eventos S-2210, S-2220 e S-2240 com a situação de cada um."], 4: ["residuos","Resíduos","Quanto foi gerado no mês e para onde foi."], 5: ["obrigacoes","Obrigações legais","Cada exigência com prazo e situação de atendimento."] },
  lms: { 4: ["gamificacao","Gamificação","Pontos, desafios e classificação da equipe."], 5: ["portal","Portal do aluno","Os cursos e as exigências do cargo de cada pessoa."] },
  itsm: { 4: ["catalogo","Catálogo de serviços","O que cada área oferece, com meta e responsável."] },
  aigov: { 1: ["impacto","Avaliação de impacto","Classificação, pareceres e validade de cada avaliação."], 5: ["suite","IA da suíte","Quem pode usar, em quê e com qual limite por mês."] },
  ppm: { 1: ["demandas","Demandas","Da ideia ao projeto, com pontuação e decisão."], 4: ["licoes","Lições aprendidas","O que deu certo e o que evitar no próximo projeto."] },
  esg: { 1: ["energia","Energia","Consumo por fonte e mês a mês."], 3: ["verificacao","Verificação","A amostra conferida e o parecer de quem verifica."] },
};
const propria = (k: string, i: number) => { const p = PROPRIA[k]?.[i]; return p && [{ src: "/img/telas/" + k + "-" + p[0] + ".webp", t: p[1], d: p[2], w: 2160, h: 1350 }]; };
export const abas = (k: string, telas: any[]) => M[k].funcoes.map(([t, d]: string[], i: number) => ({ t, l: itens(k, i, d), im: propria(k, i) ?? TELA[k][i].map(n => telas[n]) }));

const erp = [["ERP", "Sistema que concentra vendas, estoque e faturamento da empresa."], ["API", "Caminho seguro para dois sistemas trocarem dados sem ninguém digitar."], ["OCR", "Leitura do texto que está dentro de uma foto ou de um papel escaneado."]];
export const GLOSS: Record<string, string[][]> = {
  ecm: [["Lista mestra", "Relação de todos os documentos em vigor, com a revisão de cada um."], ["Cópia controlada", "Cópia registrada, que precisa ser trocada quando o documento muda."], ["Temporalidade", "Prazo em que cada registro fica guardado e o que acontece depois dele."]],
  eqm: [["Não conformidade", "Quando um produto, serviço ou processo não atende ao que foi definido."], ["FMEA", "Método que lista o que pode falhar, dá uma nota ao risco e define a ação."], ["Diagrama de Ishikawa", "Desenho em forma de espinha de peixe que organiza as causas possíveis de um problema."]],
  audit: [["Constatação", "Resultado da comparação entre a evidência encontrada e o critério da auditoria."], ["Evidência", "Registro, fato ou informação que pode ser verificado."], ["Independência", "Condição de quem audita sem ter responsabilidade pela área auditada."]],
  sac: [["Recall", "Recolhimento de um produto que pode oferecer risco ao consumidor."], ["SLA", "Prazo combinado para responder ou resolver um atendimento."], ["NPS", "Nota que mede o quanto o cliente recomendaria a empresa."]],
  grc: [["Risco residual", "O risco que sobra depois que os controles são aplicados."], ["Apetite a risco", "Quanto risco a empresa aceita correr para chegar aos seus objetivos."], ["Due diligence", "Verificação prévia de um parceiro ou fornecedor antes de fechar negócio."]],
  bcm: [["Análise de impacto (BIA)", "Estudo do que acontece com a empresa quando uma atividade para."], ["RTO", "Tempo definido para colocar uma atividade de volta em funcionamento."], ["Simulado", "Exercício que testa o plano antes de uma emergência de verdade."]],
  bpm: [["BPMN", "Padrão internacional de símbolos para desenhar processos."], ["SIPOC", "Quadro com fornecedores, entradas, processo, saídas e clientes."], ["RACI", "Matriz que mostra quem executa, quem responde, quem é consultado e quem é informado."]],
  eam: [["MTBF", "Tempo médio entre uma falha e a seguinte."], ["MTTR", "Tempo médio para reparar um equipamento."], ["OEE", "Índice que junta disponibilidade, desempenho e qualidade de um equipamento."]],
  ehsm: [["PGR", "Programa de Gerenciamento de Riscos, previsto na NR-1."], ["CIPA", "Comissão Interna de Prevenção de Acidentes e de Assédio."], ["Permissão de trabalho", "Autorização por escrito para uma atividade de risco, com os cuidados exigidos."]],
  lms: [["Matriz de treinamento", "Quadro que mostra quais treinamentos cada cargo precisa ter."], ["Polivalência", "Capacidade de uma pessoa atuar em mais de um posto."], ["Nine Box", "Quadro de nove posições que cruza desempenho e potencial."]],
  itsm: [["Incidente", "Interrupção ou queda de qualidade de um serviço."], ["Requisição", "Pedido de algo já previsto, como um acesso ou um equipamento."], ["Base de configuração", "Cadastro dos itens de TI e de como um depende do outro. Também chamada de CMDB."]],
  aigov: [["Viés", "Resultado que favorece ou prejudica um grupo de forma injusta."], ["Desvio", "Queda de qualidade da IA quando os dados reais mudam com o tempo."], ["Declaração de Aplicabilidade", "Documento que lista os controles adotados e o motivo de cada escolha."]],
  ppm: [["EAP", "Divisão do projeto em partes menores e mais fáceis de controlar."], ["Valor agregado", "Método que compara o que foi feito com o prazo e o custo previstos."], ["OKR", "Objetivos com resultados que podem ser medidos."]],
  esg: [["Escopos 1, 2 e 3", "Emissões próprias, da energia comprada e do restante da cadeia de valor."], ["Materialidade dupla", "Olha o impacto da empresa no mundo e o do mundo nas finanças da empresa."], ["GRI", "Conjunto de normas internacionais para relatórios de sustentabilidade."]],
  sgi: [["SGI", "Sistema de gestão integrado: qualidade, segurança, meio ambiente e outras áreas juntas."], ["Requisito", "O que a norma pede que a empresa cumpra."], ["5W2H", "Plano de ação que responde o quê, por quê, onde, quando, quem, como e quanto custa."]],
  flow: erp, email: erp, whats: erp, ia: erp,
  vendas: [["CRM", "Sistema que reúne clientes, conversas e negociações."], ["Funil de vendas", "As etapas de uma negociação, do primeiro contato ao fechamento."], ["Cadência", "Sequência planejada de mensagens e contatos com um possível cliente."]],
  fiscal: [["XML", "Arquivo que é a nota fiscal de verdade. O PDF é só a representação dela."], ["Manifestação do destinatário", "Resposta oficial da empresa sobre uma nota emitida contra o seu CNPJ."], ["Contingência", "Forma prevista de emitir a nota quando a SEFAZ está fora do ar."]],
  sign: [["Envelope", "Conjunto de documentos e pessoas enviado para assinatura."], ["Trilha de auditoria", "Histórico de quem fez o quê, e quando, em cada documento."], ["ICP-Brasil", "Estrutura oficial que emite certificados digitais no Brasil."]],
};
