// O que cada solução faz, por área. Só entra aqui o que existe no sistema.
// Fontes: menus dos módulos do SGI, anexo técnico do contrato do Flow, manual do Softeum Vendas e do Softeum Sign.
// Formato: "# chave", "+ quem usa: para quê", "! o que acontece sozinho", "= Área | resumo", "- Função: explicação".
const T = `
# ecm
+ Quem elabora: Escreve a partir de um modelo e envia para aprovação.
+ Quem aprova: Compara com a revisão anterior e assina.
+ Quem executa: Lê a versão vigente no celular ou pelo QR Code.
+ Controle de documentos: Acompanha vencimentos, leituras e prazos de guarda.
! A revisão anterior sai de circulação quando a nova é publicada.
! A leitura vira tarefa para cada pessoa do cargo.
! Documento perto de vencer gera aviso ao responsável.
! O prazo de guarda é contado pela tabela de temporalidade.
= Criação e revisão | Do rascunho à versão vigente, com histórico completo.
- Modelos e blocos de texto: trechos padrão reaproveitados em vários documentos.
- Comparação de revisões: mostra o que entrou, o que saiu e a mudança crítica.
- Lista mestra: todos os documentos com código, revisão, situação e responsável.
- Revalidação periódica: confirma que o documento continua válido.
- Solicitações: qualquer pessoa pede um documento novo ou uma alteração.
- Aprovação em bloco: vários documentos revisados no mesmo pacote.
- Documentos externos: normas, manuais e desenhos de clientes sob controle.
- Formulários: registros preenchidos direto no sistema.
= Distribuição e leitura | A pessoa certa recebe, lê e confirma.
- Distribuição por cargo e área: cada um vê o que precisa seguir.
- Leitura obrigatória com perguntas: comprova que o conteúdo foi entendido.
- Portal de leitura: tela simples para quem só consulta.
- QR Code: abre sempre a revisão vigente no posto de trabalho.
- Cópias controladas: registra quem tem papel impresso e recolhe na troca.
- Compartilhamento por link: envia a alguém de fora com controle.
= Arquivo e guarda | O registro certo, pelo tempo certo.
- Digitalização: o texto da imagem é reconhecido e passa a ser pesquisável.
- Busca no conteúdo: encontra a palavra dentro do arquivo.
- Tabela de temporalidade: prazo de guarda e destino de cada tipo de registro.
- Eliminação documentada: avaliação, aprovação e termo assinado.
- Bloqueio judicial: impede eliminar o que está em processo.
- Arquivo físico: caixas, etiquetas, empréstimos e devoluções.
= Protocolo e assinatura | Entrada, saída e aprovação com prova.
- Protocolo: numeração, prazo e andamento do que entra e do que sai.
- Guias de remessa: comprovam a entrega entre áreas e unidades.
- Assinatura eletrônica: gera um código que pode ser conferido.
- Dossiês: reúnem os documentos de um cliente, produto ou processo.
= Conformidade e privacidade | Documentos ligados às normas e à LGPD.
- Matriz de normas: cada requisito com o documento que o atende.
- Dados pessoais: identificação, retenção e anonimização.
- Cópias com tarja: escondem o que não pode ser mostrado.
- Revisão de acessos: confere de tempos em tempos quem pode ver o quê.
- Trilha de auditoria: quem abriu, alterou, aprovou e quando.
# eqm
+ Operação: Registra a medição e o desvio no posto de trabalho.
+ Qualidade: Conduz a causa, o plano e a verificação da eficácia.
+ Compras: Acompanha a nota e as pendências de cada fornecedor.
+ Direção: Recebe a análise crítica com a pauta montada.
! Medição fora do limite crítico retém o lote e abre a não conformidade.
! Instrumento reprovado mostra os lotes medidos por ele.
! Ação sem eficácia comprovada reabre o caso.
! A nota do fornecedor muda conforme as entregas e as ocorrências.
= Não conformidades | Do registro à prova de que funcionou.
- Eventos com triagem: separa o que é desvio do que é só observação.
- Contenção: segura o produto antes de investigar.
- Análise de causa: 5 porquês, Ishikawa ou 8D, conforme a gravidade.
- Plano de ação 5W2H: o que fazer, quem, quando e quanto custa.
- Eficácia assinada: alguém confere o resultado depois do prazo.
- Biblioteca de causas e defeitos: aproveita o que já foi aprendido.
= Inspeção e laboratório | Recebimento, processo e produto final.
- Planos de amostragem: indicam quantas peças conferir e o critério de aceite.
- Fichas de inspeção: medidas, fotos e resultado no celular, mesmo sem internet.
- Liberação de lotes: aprovar, reter ou rejeitar com assinatura.
- Rastreabilidade: do insumo ao cliente e do cliente ao insumo.
- Laudos e especificações: resultado comparado com o limite do produto.
- Amostras e vida útil: controle de retenção e estudos de validade.
= Engenharia da qualidade | Ferramentas para quem controla processo.
- FMEA: falhas possíveis com prioridade de ação.
- Plano de controle: o que medir, com qual instrumento e frequência.
- Controle estatístico: cartas e capacidade do processo (CEP e Cpk).
- Estudo da medição: diz se o instrumento e o operador são confiáveis (MSA).
- APQP e PPAP: etapas e entregas de um produto novo.
= Fornecedores e clientes | Quem fornece e quem compra, no mesmo sistema.
- Homologação: documentos, questionário e situação do fornecedor.
- Índice de qualidade: nota com a fórmula na tela.
- Portal do fornecedor: responde à não conformidade por link.
- Requisitos de clientes: exigências específicas de cada um.
- Percepção dos clientes: pesquisas e resultados ligados à qualidade.
= Medição e gestão | O sistema de gestão da qualidade em dia.
- Calibração: agenda, certificados e situação de cada instrumento.
- Riscos e mudanças: avaliação antes de alterar processo ou produto.
- Planos e ciclo PDCA: objetivos, metas e andamento.
- Análise crítica: pauta preenchida com os dados do período.
- ISO 9001 de 2026: guia de transição a partir da edição de 2015.
= Para o setor de alimentos | Área à parte, usada só por quem precisa.
- APPCC: perigos, limites e monitoramento.
- Higiene e pré-requisitos: rotinas de limpeza, pragas e água.
- Fraude e defesa: avaliação de vulnerabilidade.
# audit
+ Quem planeja: Monta o programa do ano e escolhe a equipe.
+ Auditor: Responde o roteiro em campo e anexa as provas.
+ Área auditada: Recebe a constatação e devolve o plano de ação.
+ Fornecedor: Responde por link, sem precisar de usuário.
! O sistema confere se o auditor é qualificado e independente da área.
! As auditorias que se repetem são criadas na data prevista.
! Constatação grave pode virar não conformidade.
! O mapa mostra os requisitos que ainda não foram auditados.
= Programa do ano | O que auditar, quando e por quê.
- Programa por risco: o que é mais crítico é auditado mais vezes.
- Auditorias internas, de fornecedor e de certificação: no mesmo calendário.
- Auditorias recorrentes: repetem no intervalo escolhido.
- Capacidade da equipe: horas disponíveis de cada auditor.
- Qualificação e independência: quem pode auditar cada área.
- Aprovação do programa: em sequência ou em paralelo, com assinatura.
= Roteiros e testes | Perguntas prontas e critérios iguais para todos.
- Roteiros a partir das normas: perguntas com peso e item crítico.
- Modelos próprios: listas reaproveitadas por setor ou processo.
- Escala de avaliação: configurada pela sua empresa.
- Requisitos por planilha: importação de exigências de clientes.
- Teste por amostra: o sistema sorteia os itens a conferir.
= Execução em campo | Tudo registrado na hora da visita.
- Uso no celular: funciona sem internet e envia depois.
- Fotos e arquivos por pergunta: a prova fica no item certo.
- Notas e observações: registradas ao lado de cada requisito.
- Atividades e custos: acompanhamento da execução da auditoria.
= Constatações e relatório | O achado não termina no relatório.
- Constatações classificadas: não conformidade, observação ou melhoria.
- Plano de ação: responsável, prazo e verificação de eficácia.
- Relatório em PDF: montado com respostas, fotos e resultado.
- Distribuição com ciência: mostra quem recebeu e leu.
- Mapa de cobertura: requisitos auditados e pendentes por norma.
= Fornecedores | Avaliação sem trocar planilhas.
- Autoavaliação por link: o fornecedor responde e anexa documentos.
- Documentos com validade: licenças e certificados acompanhados.
- Resposta às constatações: o plano do fornecedor entra no sistema.
# sac
+ Atendente: Vê o histórico, responde e encaminha.
+ Qualidade: Investiga o lote e confirma a causa.
+ Supervisão: Acompanha prazos, filas e a nota do atendimento.
+ Cliente: Abre e consulta o caso pelo portal.
! A reclamação recebe categoria, prioridade e prazo ao entrar.
! O número do lote é localizado no texto da mensagem.
! Sinais de risco à saúde ganham destaque.
! Casos parecidos do mesmo lote são agrupados.
= Atendimento | Todos os casos na mesma fila.
- Caixa de entrada: casos separados por canal, prazo e responsável.
- Ficha da reclamação: produto, lote, fotos, conversa e andamento.
- Dois prazos: o que a lei pede e o que a empresa combinou.
- Respostas prontas e etiquetas: agilizam o que se repete.
- Ligações de retorno: agenda e registro do contato.
- Monitoria: avaliação da qualidade do atendimento.
- Contatos: histórico completo de cada pessoa.
= Solução do caso | Da investigação ao retorno ao cliente.
- Investigação técnica: encaminhada para a área responsável.
- Ressarcimento: troca ou devolução com limite de aprovação.
- Retorno registrado: o que foi respondido, quando e por quem.
- Não conformidade: a reclamação procedente segue para a Qualidade.
= Lotes e recall | Quando o problema passa de um cliente.
- Reclamações por lote: mostra a concentração em um mesmo dia ou linha.
- Recall: etapas, prazos e documentos em rascunho.
- Reconciliação: compara o que foi vendido com o que voltou.
- Simulação anual: treina o recolhimento antes de precisar dele.
= Tendências e satisfação | O que os clientes estão dizendo.
- Principais motivos: gráfico por produto, região e período.
- Reclamações por milhão de unidades: compara produtos de volumes diferentes.
- Pesquisas CSAT, CES e NPS: satisfação, esforço e indicação.
- Questionários próprios: seções, condições e vários idiomas.
= Portal e autoatendimento | O cliente resolve sem esperar.
- Portal do cliente: abre, acompanha e consulta casos.
- Base de conhecimento: artigos com as dúvidas mais comuns.
- Assistente virtual: responde pela base e passa a conversa a uma pessoa.
- Empresas clientes: contatos, documentos exigidos e avaliação periódica.
- Regras sem código: definem quem recebe cada tipo de caso.
# grc
+ Dono do risco: Avalia, trata e atualiza a situação.
+ Compliance: Cuida de obrigações, terceiros e denúncias.
+ Segurança e privacidade: Mantém controles, ativos e dados pessoais.
+ Comitê e direção: Definem o limite aceitável e aprovam.
! O risco é recalculado quando o teste muda a nota do controle.
! Indicador fora do limite gera alerta para o dono do risco.
! Obrigação perto do vencimento aparece como tarefa.
! Um mesmo controle conta para todas as normas ligadas a ele.
= Riscos | O que pode dar errado e o que está sendo feito.
- Matriz 5x5: probabilidade e impacto, antes e depois dos controles.
- Mapa de calor: mostra onde estão os riscos mais altos.
- Limite aceitável: apetite e tolerância aprovados pela direção.
- Planos de tratamento: ações com dono, prazo e custo.
- Indicadores de risco: sinais que avisam antes do problema.
- Risco em reais: estimativa de perda pelo método FAIR.
- Oportunidades: também registradas e acompanhadas.
= Controles | Provar que a proteção funciona.
- Biblioteca de controles: responsável, frequência e normas ligadas.
- Testes de eficácia: amostra, evidência e resultado.
- Autoavaliação: o dono do controle responde e comprova.
- Achados e exceções: o que falhou e o que foi aceito, com prazo.
= Integridade | Regras, terceiros e canal de denúncias.
- Obrigações legais: prazos, responsáveis e comprovantes.
- Canal de denúncias: aceita relato anônimo e gera um protocolo.
- Relato protegido: texto cifrado e registro de cada leitura.
- Avaliação de terceiros: questionário, documentos e nota de integridade.
- Brindes e conflitos de interesse: declaração e aprovação.
- Ciência de políticas: quem leu e aceitou.
= Segurança da informação | Base para a ISO 27001.
- Declaração de Aplicabilidade: 93 controles com justificativa e versões.
- Ativos de informação: sistemas, bases e responsáveis.
- Incidentes de segurança: registro, resposta e lições.
- Acessos e funções: aponta permissões que não deveriam estar juntas.
= LGPD | Dados pessoais sob controle.
- Registro dos tratamentos: finalidade, base legal e prazo.
- Pedidos dos titulares: recebimento, prazo e resposta.
- Consentimentos: registro e revogação.
- Avaliação de impacto: análise dos tratamentos de maior risco.
- Incidentes com dados: apuração e comunicação documentadas.
# bcm
+ Dono da atividade: Responde quanto tempo ela pode parar.
+ Continuidade: Monta os planos e organiza os testes.
+ Equipe de crise: Decide e registra tudo na sala de crise.
+ Direção: Aprova prioridades e recursos.
! O sistema sugere o tempo máximo de parada pelas respostas.
! Aponta quando a recuperação demora mais do que o negócio suporta.
! A contagem regressiva começa quando a crise é aberta.
! Plano sem teste ou revisão no prazo aparece como pendência.
= Análise de impacto | O que não pode parar e por quanto tempo.
- Impacto ao longo do tempo: financeiro, cliente, legal e imagem.
- Tempo máximo de parada e tempo de recuperação: MTPD e RTO por atividade.
- Perda aceitável de dados: RPO dos sistemas envolvidos.
- Épocas de pico: o limite muda nos meses mais fortes.
- Campanhas: envia a análise às áreas e acompanha as respostas.
= Dependências | O que sustenta cada atividade.
- Mapa de dependências: pessoas, sistemas, máquinas e fornecedores.
- Ponto único de falha: destaca o que não tem alternativa.
- Lacunas: a diferença entre o necessário e o que existe hoje.
- Fornecedores críticos: situação e plano de cada um.
= Riscos e estratégias | Escolher a saída antes de precisar.
- Riscos de parada: causas, probabilidade e prevenção.
- Estratégias: alternativas de local, equipe, sistema e fornecedor.
- Simulador: escolha o que caiu e veja as atividades afetadas.
- Ordem de recuperação: o que precisa voltar primeiro.
= Planos e resposta | O que fazer na hora.
- Planos por cenário: passos, responsáveis e recursos.
- Versão de bolso: pode ser usada sem o sistema.
- Acionamento: lista de chamada com confirmação de cada pessoa.
- Sala de crise: decisões, tarefas e relógio na mesma tela.
- Estou bem: confirma a situação das pessoas.
- Sinistros e seguros: apólices, ocorrências e documentos.
= Testes e programa | Treinar, medir e melhorar.
- Exercícios: cenários prontos, participantes, provas e resultado.
- Ações de melhoria: o que falhou vira tarefa.
- Programa ISO 22301: requisitos, documentos e situação.
- Resiliência digital: registros para quem segue a DORA.
# bpm
+ Dono do processo: Desenha, publica e acompanha o resultado.
+ Quem executa: Recebe a tarefa com formulário e prazo.
+ Quem solicita: Abre o pedido pelo portal e vê o andamento.
+ Gestão: Enxerga gargalos, atrasos e custos.
! Cada etapa concluída cria a tarefa da próxima.
! A regra decide o caminho conforme o que foi preenchido.
! Tarefa atrasada é escalada para o responsável definido.
! Quem está ausente é substituído na distribuição das tarefas.
= Desenho dos processos | Como a empresa trabalha, em um só mapa.
- Cadeia de valor: visão geral até chegar a cada processo.
- Ficha do processo: entradas, saídas, donos, riscos e indicadores.
- Modelador no navegador: desenho no padrão BPMN.
- Modelos prontos: ponto de partida para processos comuns.
- Versões aprovadas: teste, assinatura e histórico.
- Ciência: confirma que as pessoas conheceram a mudança.
= Execução | O desenho vira trabalho de verdade.
- Minhas tarefas: o que fazer, com prazo e informações.
- Monitor: onde está cada solicitação agora.
- Quadro Kanban e cronograma: duas formas de acompanhar.
- Carga de trabalho: mostra quem está sobrecarregado.
- Agendamentos: iniciam processos em datas definidas.
- Operação em lote: resolve vários casos de uma vez.
= Aplicativos sem programação | Telas próprias para a sua rotina.
- Formulários: campos, regras, anexos e cálculos.
- Tabelas de decisão: regras escritas em linhas, fáceis de alterar.
- Portal de solicitações: catálogo, favoritos e acompanhamento.
- Link externo com QR Code: quem é de fora também solicita.
- Assistente do portal: ajuda a encontrar o pedido certo.
= Análise e melhoria | O que emperra e quanto custa.
- Mineração: mostra o caminho real, com desvios e esperas.
- Simulação: testa filas, equipe e custo antes de mudar.
- Análise Lean: separa o que agrega valor do desperdício.
- Desempenho: metas e indicadores por processo.
- Maturidade: situação atual e próximos passos.
= Automação | Menos trabalho repetido.
- Robôs: executam passos repetitivos dentro do fluxo.
- Sinais e eventos: um processo inicia ou libera outro.
- Integrações por API: trocam dados com outros sistemas.
- Avisos por webhook: informam outro sistema quando algo acontece.
# eam
+ Operador: Lê o QR Code e avisa sobre o problema.
+ Técnico: Recebe a ordem no celular e registra o serviço.
+ Planejamento: Organiza preventivas, paradas e peças.
+ Gestão: Compara custo, disponibilidade e investimento.
! A prioridade é calculada por criticidade, impacto e risco.
! A preventiva é gerada por data, horas de uso ou condição.
! Técnico sem habilitação válida não recebe a ordem.
! Instrumento reprovado fica bloqueado para uso.
= Cadastro de ativos | Cada máquina com a sua história.
- Árvore de ativos: planta, linha, máquina e componente.
- Criticidade: define o que merece mais atenção.
- QR Code na máquina: abre a ficha e a solicitação.
- Inventário: confere o que existe, onde está e em que estado.
- Garantias e contratos: vencimentos e coberturas.
- Frota: veículos com uso e manutenção.
- NR-12 e NR-13: segurança de máquinas, caldeiras e vasos de pressão.
= Ordens e planejamento | Do pedido ao serviço encerrado.
- Solicitação sem login: descrição e foto pelo celular.
- Ordem de serviço: passos, peças, horas e fotos.
- Planos preventivos: por tempo, horímetro ou condição.
- Cronograma: distribuição das ordens entre técnicos.
- Rotas de inspeção: pontos de verificação em sequência.
- Paradas programadas: escopo, equipe e prazo.
- Passagem de turno: o que ficou pendente para o próximo.
- Aplicativo de campo: funciona sem internet.
= Medição e calibração | Instrumentos confiáveis.
- Agenda de calibração: vencimentos e responsáveis.
- Certificados: resultados, erro e critério de aceite.
- Leituras de condição: temperatura, vibração e outros sinais.
= Peças e ferramentas | O que falta não atrasa o reparo.
- Estoque: saldo, mínimo e localização.
- Reservas: a peça fica separada para a ordem.
- Cotações: comparação entre fornecedores.
- Ferramentaria: empréstimo e devolução.
= Desempenho e custos | Decidir com números.
- MTBF e MTTR: tempo entre falhas e tempo de reparo.
- OEE: disponibilidade, ritmo e qualidade do equipamento.
- Análise de falhas: causas, FMEA e confiabilidade.
- Custos por ativo: mão de obra, peças e serviços.
- Reformar ou substituir: comparação do custo ao longo da vida.
- Plano de investimentos: prioridades e valores.
- ISO 55001: plano estratégico e registros da gestão de ativos.
# ehsm
+ Qualquer pessoa: Relata um risco em três toques no celular.
+ Segurança do trabalho: Investiga, inspeciona e libera atividades.
+ Saúde ocupacional: Cuida de exames e restrições com sigilo.
+ Meio ambiente: Controla licenças, resíduos e medições.
! A permissão de trabalho só libera com treinamento e exame em dia.
! Licença e condicionante viram tarefa antes do prazo.
! O relato segue para o responsável pela área.
! Taxas de frequência e gravidade são calculadas com a fórmula na tela.
= Relatos e incidentes | Agir antes do acidente e aprender com ele.
- Relato rápido: tipo, foto e local, inclusive sem se identificar.
- Investigação: linha do tempo, causas e ações.
- Inspeções e checklists: por área, com foto e responsável.
- Práticas seguras: observações e índice por equipe.
- Pirâmide de acidentes: relaciona desvios, incidentes e acidentes.
= Riscos do trabalho | O PGR vivo, e não só no papel.
- Inventário de riscos: perigo, exposição, controle e plano.
- Permissão de trabalho: altura, espaço confinado, serviço a quente e outros.
- Bloqueio de energia: pontos, etiquetas e liberação.
- Análise preliminar de risco: modelos por atividade.
- Higiene ocupacional: ruído, calor e agentes químicos medidos.
- Ergonomia e riscos psicossociais: avaliação e ações.
- Gestão de mudanças: avalia a segurança antes de alterar.
- Emergências: planos, equipes e simulados.
= Pessoas e saúde | Proteção registrada por pessoa.
- EPI: entrega assinada, validade e troca.
- Exames ocupacionais: agenda, aptidão e restrições.
- Prontuário com sigilo: acesso só da equipe de saúde.
- Retorno ao trabalho: acompanhamento após o afastamento.
- CIPA: eleição, reuniões e atas.
- Conversas de segurança: tema, presença e assinatura.
- Contratadas: documentos, treinamento e liberação de acesso.
= eSocial | Os eventos de segurança montados e conferidos.
- S-2210: comunicação de acidente de trabalho.
- S-2220: monitoramento da saúde do trabalhador.
- S-2240: exposição a agentes nocivos.
- Conferência: aponta o que falta antes do envio.
- PPP: confere os dados do perfil profissional.
= Meio ambiente | Licenças, resíduos e impactos.
- Aspectos e impactos: avaliação por atividade.
- Licenças: validade, renovação e condicionantes.
- Resíduos: geração, armazenamento, transporte e destino.
- Produtos químicos: aprovação, ficha de segurança e local.
- Monitoramentos: efluentes, emissões e outros limites.
- Obrigações legais: requisitos, provas e situação.
- Objetivos e metas: planos e indicadores.
# lms
+ Colaborador: Faz o curso, a prova e baixa o certificado.
+ Líder: Vê quem está em dia e quem precisa de treino.
+ Instrutor: Conduz a turma e registra a presença.
+ RH: Planeja o ano e acompanha o desenvolvimento.
! A matriz aponta o que falta para cada cargo.
! Treinamento com validade entra na lista de reciclagem.
! O certificado é gerado com QR Code para conferência.
! Pessoa nova recebe os treinamentos do cargo.
= Cursos e turmas | Presencial, online ou na prática.
- Catálogo: cursos com carga horária, conteúdo e validade.
- Cursos online: vídeos, materiais e pacotes SCORM ou xAPI.
- Trilhas: sequência de cursos por função.
- Turmas: datas, vagas e inscrições.
- Presença assinada: pelo celular, na própria turma.
- Provas: perguntas sorteadas e nota mínima.
- Salas e instrutores: agenda e recursos reservados.
- Plano anual: necessidades, turmas e orçamento.
= Obrigatórios | Quem pode fazer o quê, com prova.
- Matriz por cargo e pessoa: exigido, feito e vencido.
- Normas regulamentadoras: treinamentos das NRs com validade.
- Habilitações: autorização para atividades específicas.
- Reciclagens: lista do que vence nos próximos meses.
- Observação prática: avalia a pessoa no posto de trabalho.
- Eficácia: verifica se o treinamento mudou o resultado.
= Competências | O que cada pessoa sabe e precisa saber.
- Mapeamento: competências e nível esperado por cargo.
- Lacunas: diferença entre o esperado e o atual.
- Avaliação 360: a própria pessoa, o líder, os pares e a equipe.
- Plano de desenvolvimento: ações, prazos e acompanhamento.
- Polivalência: quem cobre cada posto.
- Feedbacks: registro das conversas.
= Talentos e engajamento | Preparar os próximos líderes.
- Nine Box: desempenho e potencial na mesma matriz.
- Sucessão: candidatos para as funções críticas.
- Pontos e recompensas: incentivo por participação.
- Fórum: dúvidas e troca entre alunos.
= Portal do aluno | Uma sala para cada pessoa.
- Minha sala: cursos em andamento, prazos e provas.
- Certificados: todos no mesmo lugar para baixar.
- Solicitações: pedido de curso com aprovação do líder.
- Celular: estudo, prova e presença de onde estiver.
# itsm
+ Quem pede ajuda: Abre o chamado e acompanha pelo portal.
+ Atendente: Trabalha na fila com prazo e histórico.
+ Gestor de TI: Aprova mudanças e acompanha os níveis de serviço.
+ RH, Facilities e Financeiro: Atendem no mesmo portal.
! O portal sugere artigos enquanto a pessoa descreve o problema.
! A prioridade sai do impacto e da urgência.
! O prazo é contado e escalado antes de estourar.
! Mudanças marcadas para o mesmo período são apontadas.
= Atendimento | Do pedido à solução confirmada.
- Portal de serviços: catálogo, formulários e situação do pedido.
- Incidentes: o que parou, com prioridade e prazo.
- Requisições: pedidos de acesso, equipamento e serviço, com aprovação.
- Incidente grave: sala própria, comunicado e revisão depois.
- Quadro Kanban: distribuição visual do trabalho.
- Plantão: escala e responsável do momento.
- Respostas prontas e automações: regras para o que se repete.
- Folha de horas: tempo gasto por chamado e cliente.
= Problemas e mudanças | Resolver a causa sem criar outra.
- Problemas: junta incidentes e procura a origem comum.
- Árvore de falhas: organiza as causas possíveis.
- Mudanças: risco, impacto, plano e aprovação.
- Calendário: o que muda e quando.
- Comitê de mudanças: reunião, votos e ata assinada.
- Liberações: versões e entregas planejadas.
= Níveis de serviço | O combinado com cada área.
- Acordos: tempo de resposta e de solução.
- Disponibilidade: tempo no ar por serviço.
- Fornecedores: contratos e desempenho.
- Relatório mensal: resultado por serviço.
= Equipamentos e softwares | O que a TI mantém.
- Mapa de dependências: qual serviço cai se um item parar.
- Inventário: computadores, softwares e etiquetas com QR Code.
- Licenças: quantidade comprada, usada e vencimento.
- Reservas: empréstimo de equipamentos.
- Entrada e saída de pessoas: acessos e itens a entregar ou devolver.
= Conhecimento e resultado | Menos chamados repetidos.
- Base de conhecimento: artigos com aprovação e validade.
- Pesquisa de satisfação: enviada ao fim do atendimento.
- Desempenho da equipe: volume, prazo e reabertura.
- Custos: valor por serviço e área.
- ISO/IEC 20000-1: registros por requisito.
# aigov
+ Quem quer usar IA: Faz o pedido e informa a finalidade.
+ Dono do sistema: Mantém fichas, testes e indicadores.
+ Jurídico e privacidade: Avaliam impacto e obrigações.
+ Comitê: Aprova cada etapa com assinatura.
! A classificação de risco explica o motivo do resultado.
! A etapa só avança com os documentos exigidos para o risco.
! Desvio ou viés acima do limite abre um incidente.
! As atestações anuais entram na agenda dos responsáveis.
= Inventário | Quais IAs a empresa usa.
- Sistemas próprios e de fornecedores: finalidade, dono e situação.
- Uso não autorizado: registro de ferramentas adotadas sem aviso.
- Fichas de modelo e de dados: origem, limites e versão.
- Modelos e instruções: histórico das versões em uso.
- Pedidos de uso: solicitação, análise e resposta.
= Risco e impacto | Quanto cuidado cada uso exige.
- Três réguas: regra europeia, projeto de lei brasileiro e critério interno.
- Avaliação de impacto: efeitos sobre pessoas, com parecer.
- Testes: robustez, viés e tentativas de ataque.
- Riscos: causas, controles e responsáveis.
- Revisão de decisões: uma pessoa reavalia o resultado da IA.
= Ciclo de vida | Da ideia à desativação.
- Etapas com aprovação: exigências conforme o nível de risco.
- Fornecedores: avaliação e documentos.
- Agentes: ferramentas permitidas e parada de emergência.
- Documentos: tudo o que comprova a decisão.
= Monitoramento | A IA continua se comportando bem?
- Desempenho e desvio: comparação com o período de referência.
- Viés por grupo: diferença de resultado entre pessoas.
- Amostra de conversas: revisão das respostas de IA generativa.
- Incidentes: registro, causa e correção.
- Custo e tempo de resposta: por sistema.
= Conformidade | Pronto para mostrar a quem perguntar.
- Declaração de Aplicabilidade: 38 controles da ISO/IEC 42001.
- Mapa de conformidade: exigências e provas por lei.
- Radar regulatório: novidades e prazos.
- Política de uso: regras, leitura e aceite.
- Letramento: treinamento sobre uso responsável.
- IA da própria suíte: desligada por padrão, com permissão e limite mensal.
- Relatórios: valor, riscos e situação para a direção.
# ppm
+ Quem propõe: Envia a ideia e acompanha a decisão.
+ Líder do projeto: Cuida de prazo, custo, riscos e equipe.
+ Equipe: Atualiza tarefas e lança horas.
+ Direção: Escolhe a carteira e decide em cada fase.
! Mover uma tarefa ajusta as que dependem dela.
! O custo e a previsão final são calculados pelas horas e despesas.
! A pontuação ordena as demandas por prioridade.
! O benefício é cobrado depois que o projeto termina.
= Carteira e estratégia | Escolher os projetos certos.
- Pontuação por critérios: pesos definidos pela sua empresa.
- Linha de corte: o que cabe no orçamento e na equipe.
- Cenários: comparação de alternativas lado a lado.
- Programas e roteiro: projetos agrupados no tempo.
- Dependências: quando um projeto espera outro.
- OKR e BSC: ligação com os objetivos da empresa.
- Benefícios: prometido e medido.
= Demandas | Da ideia ao projeto aprovado.
- Formulário de ideias: aberto às áreas.
- Funil: análise, pontuação e decisão.
- Portões de fase: continuar, mudar, suspender ou encerrar.
- Caso de negócio: custo, retorno e justificativa.
= Planejamento e execução | Quem faz o quê, até quando.
- Cronograma Gantt: dependências e caminho crítico.
- Linha de base: compara o plano com o realizado.
- Quadro ágil: tarefas, etapas e previsão de entrega.
- Minhas tarefas: a lista de cada pessoa.
- Riscos e mudanças: avaliação e aprovação.
- Reuniões: pauta, presença, ata assinada e ações.
- Status semanal: situação, próximos passos e alertas.
= Equipe e custos | Capacidade e dinheiro à vista.
- Alocação: quem está livre e quem passou do limite.
- Horas: lançamento e aprovação.
- Despesas: registro e aprovação dos gastos do projeto.
- Valor agregado: mostra se o gasto acompanha a entrega.
- Contas do projeto: fontes de recurso, a pagar e a receber.
- Contratos: valores, prazos e medições.
= Governança | Aprender e repetir o que funciona.
- Lições aprendidas: consulta antes de começar outro projeto.
- Painel próprio: cada pessoa monta o seu.
- Automações: regras para avisos e mudanças de etapa.
- Campos próprios: informações específicas da empresa.
# esg
+ Quem informa os dados: Lança o consumo e anexa a conta.
+ Sustentabilidade: Confere, calcula e acompanha as metas.
+ Fornecedor: Responde ao questionário por link.
+ Direção: Aprova os números e o relatório.
! A coleta é aberta para cada responsável, com prazo.
! Valor muito diferente do histórico gera alerta.
! A emissão é calculada com o fator correspondente.
! Meta fora da trajetória fica em destaque.
= Emissões e clima | Quanto a empresa emite e como reduzir.
- Escopos 1, 2 e 3: diretas, energia comprada e cadeia de valor.
- Fatores brasileiros: os do Programa Brasileiro GHG Protocol.
- Memória de cálculo: a conta de cada número fica à vista.
- Pegada de produtos: emissão por item.
- Metas de redução: trajetória, custo e simulador de iniciativas.
- Compensações e I-REC: certificados e saldo.
- Mercado regulado de carbono: acompanhamento do SBCE.
- Riscos climáticos: efeitos físicos e de transição.
= Coleta de dados | Número com dono e comprovante.
- Minhas coletas: o que informar, até quando.
- Evidência anexada: conta, nota ou relatório.
- Aprovação assinada: outra pessoa confere antes de valer.
- Faturas de energia: consumo e custo por unidade.
= Ambiental e social | Além do carbono.
- Energia e água: consumo, metas e comparação.
- Resíduos e materiais: quantidade e destino.
- Diversidade e pessoas: indicadores por grupo.
- Cadeia de valor: questionário e situação dos fornecedores.
= Estratégia | O que importa para a empresa e para a sociedade.
- Materialidade dupla: impacto no mundo e efeito no negócio.
- Consulta às partes interessadas: pesquisas e respostas.
- Objetivos e políticas: metas, donos e revisão.
- Requisitos legais: obrigações e comprovantes.
- Maturidade: situação conforme a ABNT PR 2030.
= Relatórios e verificação | Publicar com prova.
- Relatório de sustentabilidade: montado com os dados aprovados.
- Índice GRI e IFRS S2: aponta onde está cada informação.
- Painéis para partes interessadas: mostram só o que foi liberado.
- Calendário de divulgação: prazos de cada publicação.
- Verificação: histórico para auditoria interna ou externa.
# sgi
= Dia a dia | O que cada pessoa vê ao entrar.
- Início: pendências de todos os módulos contratados em uma tela.
- Central de tarefas: aprovações, leituras e ações por prazo.
- Busca geral: encontra registros de qualquer módulo.
- Avisos: prazos, aprovações e mudanças de situação.
- Trabalho no celular: telas de campo que funcionam sem internet.
= Ações e indicadores | Do problema ao resultado medido.
- Plano de ação 5W2H: responsável, prazo e custo.
- Quadro Kanban: andamento das ações por etapa.
- Verificação de eficácia: confirma se a ação resolveu.
- Indicadores: metas, séries mensais e responsáveis.
- Análise cruzada: compara números de módulos diferentes.
= Normas | O que falta para atender cada requisito.
- Nota por norma: calculada pelos registros do sistema.
- Provas por requisito: mostra de onde veio cada comprovação.
- Troca de versão: compara duas edições da mesma norma.
- Análise crítica: reúne os dados para a reunião da direção.
= Segurança | Cada um acessa só o que pode.
- Permissões por papel: definidas por módulo.
- Verificação em duas etapas: confirmação extra na entrada.
- Assinatura eletrônica: código que pode ser conferido em página pública.
- Trilha de auditoria: quem fez, o que mudou e quando.
= Conexões | Com quem está fora e com outros sistemas.
- Portal externo: fornecedores e clientes respondem por link.
- Chaves de API: outros sistemas consultam e enviam dados.
- Assistentes de IA: conexão pelo padrão MCP, com permissão.
- Três idiomas: português, inglês e espanhol.
- Modo claro ou escuro: cada pessoa escolhe.
# flow
+ Vendas: Vê os próprios pedidos e encaminha o que recebe.
+ Faturamento: Decide só o que ficou em dúvida.
+ Gestão: Acompanha volume, produtos e clientes parados.
+ TI: Cuida da ligação com o ERP, sem ver os pedidos.
! O pedido certo segue para o ERP sem ninguém clicar.
! O mesmo pedido enviado duas vezes fica retido.
! O documento com várias lojas vira um pedido por loja.
! Se o ERP estiver fora do ar, o Flow tenta de novo depois.
= Recebimento | O cliente continua mandando do jeito dele.
- E-mail: até 50 contas do Outlook ou do Microsoft 365, só para leitura.
- WhatsApp: no número da empresa, com documento, foto, texto ou áudio.
- Só remetentes cadastrados: os outros ficam separados até você decidir.
- Lançamento manual: quem revisa também pode digitar um pedido no painel.
= Leitura | Sem cadastrar um modelo para cada cliente.
- PDF, Word e PDF escaneado: até 60 páginas por documento.
- Excel, CSV e XML: os valores saem direto das células e dos campos.
- Foto: o papel é lido e, se houver dúvida, vai para a revisão.
- Dados do pedido: comprador, itens, quantidades, preços e datas.
- Condições: frete, pagamento, entrega e observações, quando constam.
- Prova da leitura: o que a IA lê é conferido com o próprio documento.
= Conferência | Tudo comparado com os seus cadastros.
- Cliente: pelo CNPJ, pelo contato de quem enviou, pelo código ou pelo nome.
- Produto: pelo EAN, pelo código do cliente ou pelo nome no catálogo.
- Preço: comparado com a tabela válida, dentro da tolerância que você define.
- Unidade: converte caixa e unidade conforme a embalagem cadastrada.
- Soma: os itens precisam fechar com o total impresso.
- Valor alto: acima do limite escolhido, sempre passa por uma pessoa.
= Revisão | A pessoa decide, com tudo na mesma tela.
- Documento ao lado do pedido: mostra de onde saiu cada linha.
- Motivo da dúvida: explica o que não bateu.
- Escolha do produto: fica guardada para os próximos pedidos.
- Preço: seguir com o do pedido ou usar o da tabela.
- Recusa com motivo: o pedido recusado nunca vai ao ERP.
- Automático ou manual: comece revisando tudo e libere quando confiar.
= Entrega ao ERP | Três formas, conforme o seu sistema.
- API: o ERP busca os pedidos prontos e confirma o recebimento.
- Aviso automático: o Flow envia o pedido ao endereço do ERP.
- Arquivo: gravado em uma pasta segura, no formato que o ERP já importa.
- Teste antes de usar: cada forma é conferida com um pedido de teste.
- Reenvio: o pedido com erro sai de novo, sem digitar nada.
= Cadastros e painel | A base da conferência e os resultados.
- Produtos, compradores e vendedores: por planilha ou enviados pelo ERP.
- Tabelas de preço: geral, por região, por estado ou por cliente, com validade.
- Códigos equivalentes: ligam o código do cliente ao seu.
- Indicadores: pedidos por período, produtos e principais compradores.
- Quem parou de comprar: lista para a equipe retomar o contato.
- Histórico: quem fez o quê em cada pedido.
= Segurança | Dados separados por empresa.
- Perfis de acesso: seis tipos, do administrador à consulta.
- Entrada por convite: cada pessoa com o próprio usuário.
- Banco de dados e arquivos: ficam no Brasil. A leitura por IA usa o Google.
- Uso dos dados: os pedidos não são usados para treinar a IA.
# email
= Conexão | A sua conta, com permissão só para ler.
- Outlook e Microsoft 365: ligação pelo login da Microsoft, sem informar a senha ao Flow.
- Várias contas: até 50 por empresa.
- Usa Gmail ou outro: crie uma conta do Outlook e encaminhe os pedidos para ela.
- Lixo eletrônico: também é verificado para vendedores cadastrados.
= O que é lido | Os arquivos que chegam na mensagem.
- PDF, Word, Excel, CSV e XML: com um ou vários pedidos por e-mail.
- Foto e PDF escaneado: a imagem precisa estar legível.
- Documento com várias lojas: vira um pedido para cada uma.
- E-mail anexado: a mensagem é aberta e os arquivos dela são lidos.
- Pedido só no texto do e-mail: fica registrado com aviso, mas não é lançado.
= Controle | Nada se perde na caixa de entrada.
- E-mails recebidos: o que virou pedido, o que não virou e o motivo.
- Remetente desconhecido: fica retido até você liberar ou descartar.
- Cadastro na hora: ao cadastrar o contato, os e-mails dos últimos 7 dias são lidos.
- Conta desconectada: ao religar, a leitura continua de onde parou, até 30 dias para trás.
# whats
= Recebimento | O cliente escreve para o número da empresa.
- Documento e planilha: lidos como os que chegam por e-mail.
- Foto: uma ou várias imagens do mesmo pedido.
- Áudio: transcrito, com as quantidades em números.
- Texto: a lista escrita na conversa também é lida.
- Mensagens seguidas: formam um único pedido.
= Respostas | O número confirma sem ninguém digitar.
- Pede o que falta: solicita o documento ou um áudio com os itens.
- Confirma a chegada: informa número, itens e total.
- Só para cadastrados: contatos desconhecidos não recebem resposta automática.
= Controle | A equipe acompanha tudo no painel.
- Mensagens do WhatsApp: o que virou pedido e o que ficou de fora.
- Cadastro na própria tela: inclua o número novo e as mensagens recentes são lidas.
- Áudio na revisão: ouça a gravação ao lado do texto.
- Conta na Meta: o número fica na conta da sua empresa, e as tarifas são pagas a ela.
# ia
= Conversa | Atende como a sua equipe atenderia.
- Texto ou áudio: o cliente pede com as próprias palavras.
- Catálogo: encontra o produto ativo mesmo com outro nome.
- Cliente e vendedor: os dois podem fazer o pedido.
- Identificação: apresenta-se como assistente automático da empresa.
= Pedido | Nada é lançado sem confirmação.
- Resumo: itens, quantidades, preços, total, entrega e pagamento.
- Mudança de ideia: qualquer alteração gera um resumo novo.
- Número do pedido: informado ao cliente depois do “sim”.
- Documento no meio da conversa: é lido sem gerar pedido em dobro.
= Limites | O que ele não faz.
- Não inventa: preço e produto vêm sempre do cadastro.
- Não negocia: desconto fora da tabela fica com a equipe.
- Não faz propaganda: só responde a quem escreveu.
- Não prende o cliente: passa a conversa para uma pessoa.
= Acompanhamento | A equipe continua no comando.
- Conversas no painel: leitura de cada atendimento.
- Assumir: uma pessoa entra na conversa quando quiser.
- Pausar: a IA para de responder naquele contato.
- Mesma conferência: o pedido passa pelas regras do Flow antes do ERP.
# vendas
! Quem responde sai da sequência de mensagens na hora.
! Contato repetido não entra duas vezes na base.
! Agendar uma apresentação move o negócio de etapa.
! Negócio sem próxima tarefa aparece com aviso.
= Funil de vendas | Onde está cada negócio e o que fazer agora.
- Etapas: nome, cor e ordem editáveis.
- Valor por etapa: total em reais no topo de cada coluna.
- Próxima tarefa no cartão: em destaque quando atrasa.
- Temperatura e chance de fechar: ajudam a escolher por onde começar.
- Ganho ou perdido: com motivo registrado e opção de reabrir.
= Painel | O resumo do dia antes de começar.
- Quem respondeu e aguarda você: abre direto na conversa.
- Tarefas de hoje e atrasadas: a lista do que fazer primeiro.
- Resultados: taxa de resposta, negócios em andamento e fechados.
- Últimos 14 dias: evolução dos envios e das respostas.
= Ficha do cliente | Tudo sobre o negócio em um lugar.
- Resumo: contato, empresa, valor, previsão e qualificação.
- Conversa: mensagens de WhatsApp e e-mails trocados.
- Tarefas: ligação, reunião, demonstração e retorno.
- Produtos: itens do catálogo que formam o valor.
- Arquivos: propostas, contratos e anexos.
- Histórico: notas, contatos e mudanças de etapa.
= Conversas | Responder sem trocar de tela.
- Caixa única: WhatsApp e e-mail juntos.
- Quem espera resposta: aviso de mensagem não lida.
- Assinatura e anexos: o e-mail sai pelo Gmail da empresa.
- Modelos de mensagem: textos prontos com o nome do cliente.
= Prospecção | Primeiro contato em sequência, sem exagero.
- Base de contatos: importação por planilha ou lista de números.
- Lotes: escolha quantos contatos entram por vez.
- Cadências: só WhatsApp, só e-mail ou os dois.
- Intervalos: dias entre uma mensagem e outra.
- Não enviar: quem pede para sair não recebe mais.
- E-mail devolvido: os próximos envios são cancelados.
= Agenda | Compromissos ligados ao negócio.
- Dia, semana, mês ou lista: com filtros por tipo.
- Convite de calendário: o cliente responde sim, talvez ou não.
- Remarcação: a mudança é enviada ao cliente.
- Tarefas na agenda: visitas, ligações e retornos no mesmo lugar.
= Propostas e contratos | Do acordo ao documento, sem redigitar.
- Apresentação e propostas: PDF com os dados do cliente.
- Numeração e validade: controladas em cada proposta.
- Contrato: sai conforme os itens contratados, em PDF ou Word.
- Conferência: aponta os dados obrigatórios que faltam.
- Quem assina: representantes e testemunhas no mesmo cadastro.
# fiscal
+ Recebimento: Confere se a nota chegou e se está certa.
+ Fiscal: Resolve os alertas e responde às notas recebidas.
+ Financeiro: Acompanha valores por fornecedor e período.
+ Contabilidade: Baixa os arquivos XML e a planilha do período.
! A nota importada é conferida assim que entra.
! O erro no imposto vira alerta com a conta explicada.
! O cancelamento importado muda a situação da nota.
! O certificado perto do vencimento gera aviso.
= Recebimento | Notas de vários tipos no mesmo lugar.
- Tipos de nota: NF-e, CT-e, MDF-e e NFS-e.
- Importação de XML: um ou vários arquivos de uma vez.
- NFS-e em PDF: leitura dos dados quando o PDF tem texto.
- Caixa de e-mail: as notas recebidas entram sem ninguém digitar.
- Várias empresas: matriz e filiais, com troca no topo da tela.
= Conferência | O erro aparece antes de chegar ao ERP.
- Assinatura digital: mostra se o arquivo foi alterado depois de assinado.
- Chave de acesso e CNPJ: os dígitos são conferidos.
- ICMS: base vezes alíquota, soma dos itens e alíquota interestadual.
- Situação da nota: aponta a que foi cancelada depois.
- Alerta em português: explica o valor da nota e o valor esperado.
= Consulta e arquivos | Achar uma nota sem abrir pasta por pasta.
- Filtros: tipo, período, empresa, fornecedor e situação.
- Busca com perguntas: escreva como falaria com um colega.
- Ficha da nota: itens, impostos e linha do tempo.
- DANFE: visualização para imprimir ou salvar em PDF.
- Download em lote: XML compactado ou planilha CSV.
= Resposta e emissão | O que a empresa devolve e o que ela emite.
- Manifestação: ciência, confirmação ou recusa da nota recebida.
- Emissão: preenchimento com conferência antes do envio.
- Pedido do ERP: a venda chega e vira nota.
- Contingência: caminho previsto para quando a SEFAZ está fora do ar.
- Cancelamento e carta de correção: feitos a partir da ficha da nota.
= Painel, análises e ERP | O resumo do período e a entrega ao seu sistema.
- Total recebido: valor, quantidade e últimas notas.
- Fornecedores: maiores valores e variação.
- Impostos: resumo por tipo e período.
- Certificados: um por CNPJ, com a data de vencimento.
- Entrega ao ERP: pelo arquivo XML em uma pasta.
# sign
+ Quem envia: Sobe o PDF, escolhe as pessoas e acompanha.
+ Quem assina: Abre o link e assina no celular ou no computador.
+ Quem aprova: Confere antes de o documento seguir.
+ Quem recebe cópia: Fica com a via final, sem precisar assinar.
! A próxima pessoa é avisada quando chega a sua vez.
! Quem ainda não assinou recebe lembrete.
! Documento vencido deixa de aceitar assinaturas.
! A via final é enviada a todos quando a última pessoa assina.
= Preparar | Do PDF ao envio em três passos.
- Arquivo: PDF de até 25 MB, com assunto e mensagem.
- Papéis: quem assina, quem aprova e quem recebe cópia.
- Ordem: um depois do outro, em grupos ou todos juntos.
- Eu também assino: inclua a sua assinatura no mesmo envio.
- Prazo: data limite para assinar.
- Rascunho: salve e continue depois.
= Campos no documento | Cada pessoa sabe onde preencher.
- Assinatura e rubrica: arraste para o lugar certo.
- Data, nome e e-mail: preenchidos na hora da assinatura.
- Texto e caixa de seleção: para informações e aceites.
- Uma cor por pessoa: mostra de quem é cada campo.
- Folha de assinaturas: usada quando nenhum campo é posicionado.
= Assinar | Sem conta, sem instalar nada.
- Digitada: quatro estilos de letra.
- Desenhada: com o dedo ou o mouse.
- Por imagem: envio de uma assinatura pronta.
- Botão Próximo: leva de um campo a outro.
- Código de acesso: proteção opcional, combinada com a pessoa.
- Recusa: com o motivo informado a quem enviou.
= Acompanhar | O que falta e com quem está.
- Pastas: minha vez, aguardando outros, vencendo e concluídos.
- Progresso em tempo real: visto, assinado ou recusado.
- Lembrete: automático ou enviado na hora.
- Corrigir pessoa: o link antigo deixa de valer.
- Adicionar pessoa: mesmo depois do envio.
- Cancelar: os links param de funcionar.
- Usar novamente: cria outro envio a partir do anterior.
= Comprovar | O documento final e a sua prova.
- PDF final: campos preenchidos e identificação em cada página.
- Certificado: pessoas, horários, endereço IP e dispositivo.
- Histórico: cada abertura, assinatura e recusa.
- Verificação pública: confere se o arquivo continua igual ao original.
= Equipe | Todos veem os documentos da empresa.
- Convite por e-mail: cada pessoa cria a própria senha.
- Nome da empresa: aparece para quem assina e no certificado.
- Envio pelo Gmail: os convites podem sair da caixa da empresa.
- Painel: tempo até concluir, taxa de conclusão e próximos vencimentos.
`;
export const F = {};
let a = null;
const par = s => { const i = s.indexOf(': '); if (i < 0) throw new Error('Linha sem dois-pontos: ' + s); return [s.slice(0, i), s[i + 2].toUpperCase() + s.slice(i + 3)]; };
T.trim().split('\n').forEach(l => { const s = l.slice(2);
  if (l[0] === '#') F[a = s] = { quem: [], auto: [], areas: [] };
  else if (l[0] === '+') F[a].quem.push(par(s));
  else if (l[0] === '!') F[a].auto.push(s);
  else if (l[0] === '=') F[a].areas.push([...s.split(' | '), []]);
  else F[a].areas.at(-1)[2].push(par(s)); });
