// ============================================================================
// DADOS DE INDICADORES POR ESPECIALIDADE / COMITE HOSPITALAR
// Sistema de Indicadores de Qualidade Hospitalar — EMSERH
//
// Fontes de referencia:
//   - ANVISA / Ministerio da Saude — Protocolos de Seguranca do Paciente
//   - RDC 36/2013 (NSP), Portaria 2616/1998 (CCIH), Portaria 2254/2010 (NHVE)
//   - SciELO / SECAD — Gestao de indicadores em fisioterapia na UTI
//   - CFF — Criterios e indicadores de farmacia hospitalar
//   - CFESS — Parametros para atuacao de assistentes sociais na saude
//   - CFP — Servicos de psicologia em hospitais gerais
//   - Anahp — Sistema de indicadores hospitalares
// ============================================================================

// ============================================================================
// CAMPOS COMPARTILHADOS — preenchidos uma unica vez pela unidade
// Usados como denominador/numerador por multiplas especialidades
// ============================================================================
const CAMPOS_COMPARTILHADOS = [
  { id: 'internados',          nome: 'Nº de pacientes internados',      grupo: 'Censo Geral' },
  { id: 'admissoes_periodo',   nome: 'Nº de admissões no período',      grupo: 'Censo Geral' },
  { id: 'altas_periodo',       nome: 'Nº de altas no período',          grupo: 'Censo Geral' },
  { id: 'obitos_periodo',      nome: 'Nº de óbitos no período',         grupo: 'Censo Geral' },
  { id: 'pacientes_dia',       nome: 'Nº de pacientes-dia no período',  grupo: 'Censo Geral' },
  { id: 'internacoes_periodo', nome: 'Nº de internações no período',    grupo: 'Censo Geral' },
];


const ESPECIALIDADES = {

  // ═══════════════════════════════════════════════════════════════════════════
  // 0. NUTRICAO CLINICA
  // ═══════════════════════════════════════════════════════════════════════════
  nutricao: {
    nome: 'Nutrição Clínica',
    descricao: 'Indicadores de triagem nutricional, terapia nutricional e acompanhamento do estado nutricional',
    tipo: 'especialidade',
    icone: 'nutricao',
    camposCompartilhados: ['internados'],

    CAMPOS: [
      // Triagem
      { id: 'triados_48h', nome: 'Nº de pacientes triados e admitidos nas primeiras 48h', grupo: 'Triagem' },
      { id: 'risco_nutricional', nome: 'Nº de pacientes com risco nutricional', grupo: 'Triagem' },
      // Perfil Demográfico
      { id: 'sexo_m', nome: 'Nº de pacientes do sexo masculino', grupo: 'Perfil Demográfico' },
      { id: 'sexo_f', nome: 'Nº de pacientes do sexo feminino', grupo: 'Perfil Demográfico' },
      { id: 'idade_0_11', nome: 'Faixa etária de 0 a 11 anos', grupo: 'Perfil Demográfico' },
      { id: 'idade_12_17', nome: 'Faixa etária de 12 a 17 anos', grupo: 'Perfil Demográfico' },
      { id: 'idade_18_59', nome: 'Faixa etária de 18 a 59 anos', grupo: 'Perfil Demográfico' },
      { id: 'idade_60_mais', nome: 'Faixa etária > 60 anos', grupo: 'Perfil Demográfico' },
      // Estado Nutricional
      { id: 'desnutridos', nome: 'Nº de pacientes desnutridos', grupo: 'Estado Nutricional' },
      { id: 'normonutridos', nome: 'Nº de pacientes normonutridos', grupo: 'Estado Nutricional' },
      // Perfil Clínico
      { id: 'oncologicos', nome: 'Nº de pacientes oncológicos', grupo: 'Perfil Clínico' },
      { id: 'cirurgicos', nome: 'Nº de pacientes cirúrgicos', grupo: 'Perfil Clínico' },
      { id: 'cardiologicos', nome: 'Nº de pacientes cardiológicos', grupo: 'Perfil Clínico' },
      { id: 'ortopedicos', nome: 'Nº de pacientes ortopédicos', grupo: 'Perfil Clínico' },
      { id: 'clinicos', nome: 'Nº de pacientes clínicos', grupo: 'Perfil Clínico' },
      // Nível de Atenção
      { id: 'primarios', nome: 'Nº de pacientes primários', grupo: 'Nível de Atenção' },
      { id: 'secundarios', nome: 'Nº de pacientes secundários', grupo: 'Nível de Atenção' },
      { id: 'terciarios', nome: 'Nº de pacientes terciários', grupo: 'Nível de Atenção' },
      // Acompanhamento
      { id: 'elegiveis_evolucao', nome: 'Nº de pacientes elegíveis para evolução nutricional', grupo: 'Acompanhamento' },
      { id: 'com_evolucao', nome: 'Nº de pacientes com evolução nutricional diária registrada', grupo: 'Acompanhamento' },
      { id: 'jejum_72h', nome: 'Nº de pacientes com tempo de jejum > 72h', grupo: 'Acompanhamento' },
      // Terapia Nutricional
      { id: 'prescricao_tno', nome: 'Nº de prescrições de terapia nutricional oral', grupo: 'Terapia Nutricional' },
      { id: 'prescricao_tne', nome: 'Nº de prescrições de terapia nutricional enteral', grupo: 'Terapia Nutricional' },
      { id: 'prescricao_tnp', nome: 'Nº de prescrições de terapia nutricional parenteral', grupo: 'Terapia Nutricional' },
      { id: 'pacientes_tne', nome: 'Nº de pacientes em terapia nutricional enteral', grupo: 'Terapia Nutricional' },
      { id: 'pacientes_tnp', nome: 'Nº de pacientes em terapia nutricional parenteral', grupo: 'Terapia Nutricional' },
      { id: 'acompanhados_emtn', nome: 'Nº de pacientes acompanhados pela EMTN', grupo: 'Terapia Nutricional' },
      { id: 'recuperaram_via_oral', nome: 'Nº de pacientes que recuperaram via oral pós NE e/ou NPT', grupo: 'Terapia Nutricional' },
      { id: 'prescrito_infundido', nome: 'Média de prescrito-infundido de pacientes em TNE (%)', grupo: 'Terapia Nutricional' },
      // Alta
      { id: 'elegiveis_orientacao_alta', nome: 'Nº de pacientes elegíveis para orientação nutricional de alta', grupo: 'Alta' },
      { id: 'receberam_orientacao_alta', nome: 'Nº de pacientes que receberam orientação nutricional de alta', grupo: 'Alta' },
    ],

    INDICADORES: [
      { id: 'ind_triagem_48h', nome: 'Percentual de pacientes triados nas primeiras 48h', formula: '(triados_48h / internados) × 100', numeradorId: 'triados_48h', denominadorId: 'internados', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Triagem', destaque: true },
      { id: 'ind_risco_nutricional', nome: 'Percentual de pacientes com risco nutricional', formula: '(risco_nutricional / internados) × 100', numeradorId: 'risco_nutricional', denominadorId: 'internados', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Triagem' },
      { id: 'ind_evolucao_nutricional', nome: 'Percentual de evolução nutricional diária', formula: '(com_evolucao / elegiveis_evolucao) × 100', numeradorId: 'com_evolucao', denominadorId: 'elegiveis_evolucao', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Acompanhamento' },
      { id: 'ind_orientacao_alta', nome: 'Percentual de orientação nutricional na alta', formula: '(receberam_orientacao_alta / elegiveis_orientacao_alta) × 100', numeradorId: 'receberam_orientacao_alta', denominadorId: 'elegiveis_orientacao_alta', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Alta' },
      { id: 'ind_prescrito_infundido', nome: 'Relação prescrito/infundido (TNE)', formula: 'Média mensal de prescrito-infundido', numeradorId: 'prescrito_infundido', denominadorId: null, meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', tipo: 'media', categoria: 'Terapia Nutricional' },
      { id: 'ind_desnutricao_intra', nome: 'Percentual de desnutrição intra-hospitalar', formula: '(desnutridos / internados) × 100', numeradorId: 'desnutridos', denominadorId: 'internados', meta: 0, metaLabel: '0%', polaridade: 'menor_melhor', categoria: 'Estado Nutricional', destaque: true },
      { id: 'ind_tne', nome: 'Percentual de pacientes em TNE', formula: '(pacientes_tne / internados) × 100', numeradorId: 'pacientes_tne', denominadorId: 'internados', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Terapia Nutricional' },
      { id: 'ind_transicao_oral', nome: 'Percentual de transição TNE/TNP para via oral', formula: '(recuperaram_via_oral / pacientes_tne) × 100', numeradorId: 'recuperaram_via_oral', denominadorId: 'pacientes_tne', meta: null, metaLabel: 'SEM META', polaridade: 'maior_melhor', categoria: 'Terapia Nutricional' },
      { id: 'ind_sexo_m', nome: 'Percentual de pacientes do sexo masculino', formula: '(sexo_m / internados) × 100', numeradorId: 'sexo_m', denominadorId: 'internados', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Perfil Demográfico' },
      { id: 'ind_sexo_f', nome: 'Percentual de pacientes do sexo feminino', formula: '(sexo_f / internados) × 100', numeradorId: 'sexo_f', denominadorId: 'internados', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Perfil Demográfico' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 1. FISIOTERAPIA
  // ═══════════════════════════════════════════════════════════════════════════
  fisioterapia: {
    nome: 'Fisioterapia',
    descricao: 'Indicadores de fisioterapia respiratória, mobilização precoce e reabilitação funcional',
    tipo: 'especialidade',
    icone: 'fisioterapia',
    camposCompartilhados: [],

    CAMPOS: [
      // Censo UTI
      { id: 'ft_pacientes_uti',              nome: 'Nº de pacientes internados em UTI',                           grupo: 'Censo UTI' },
      { id: 'ft_pacientes_vm',               nome: 'Nº de pacientes em ventilação mecânica',                      grupo: 'Censo UTI' },
      // Atendimentos
      { id: 'ft_atendimentos_realizados',    nome: 'Nº de atendimentos fisioterapêuticos realizados',             grupo: 'Atendimentos' },
      { id: 'ft_atendimentos_solicitados',   nome: 'Nº de atendimentos fisioterapêuticos solicitados',            grupo: 'Atendimentos' },
      { id: 'ft_avaliacoes_admissao',        nome: 'Nº de avaliações fisioterapêuticas na admissão',              grupo: 'Atendimentos' },
      { id: 'ft_admissoes_periodo',          nome: 'Nº de pacientes admitidos no período',                        grupo: 'Atendimentos' },
      // Mobilização Precoce
      { id: 'ft_elegiveis_mobilizacao',      nome: 'Nº de pacientes elegíveis para mobilização precoce',          grupo: 'Mobilização Precoce' },
      { id: 'ft_mobilizados_precoce',        nome: 'Nº de pacientes mobilizados precocemente (até 48h)',          grupo: 'Mobilização Precoce' },
      // Ventilação e Desmame
      { id: 'ft_testes_respiracao_espontanea', nome: 'Nº de testes de respiração espontânea (TRE) realizados',    grupo: 'Ventilação e Desmame' },
      { id: 'ft_desmames_iniciados',         nome: 'Nº de desmames ventilatórios iniciados',                      grupo: 'Ventilação e Desmame' },
      { id: 'ft_desmames_sucesso',           nome: 'Nº de desmames ventilatórios com sucesso',                    grupo: 'Ventilação e Desmame' },
      { id: 'ft_extubacoes_realizadas',      nome: 'Nº de extubações realizadas',                                 grupo: 'Ventilação e Desmame' },
      { id: 'ft_reintubacoes_48h',           nome: 'Nº de reintubações em até 48h pós-extubação',                 grupo: 'Ventilação e Desmame' },
      { id: 'ft_vm_dias',                    nome: 'Somatório de dias de ventilação mecânica dos pacientes',      grupo: 'Ventilação e Desmame' },
      // Avaliação Funcional
      { id: 'ft_avaliacoes_mrc',             nome: 'Nº de pacientes avaliados pela escala MRC na alta da UTI',    grupo: 'Avaliação Funcional' },
      { id: 'ft_pacientes_alta_uti',         nome: 'Nº de pacientes com alta da UTI no período',                  grupo: 'Avaliação Funcional' },
      { id: 'ft_mrc_menor_48',              nome: 'Nº de pacientes com escore MRC < 48 (fraqueza muscular)',     grupo: 'Avaliação Funcional' },
      // Complicações
      { id: 'ft_pav_diagnosticadas',         nome: 'Nº de PAV diagnosticadas',                                    grupo: 'Complicações' },
      { id: 'ft_atelectasias',               nome: 'Nº de pacientes com atelectasia pós-operatória',              grupo: 'Complicações' },
      { id: 'ft_cirurgias_realizadas',       nome: 'Nº de cirurgias realizadas no período',                       grupo: 'Complicações' },
    ],

    INDICADORES: [
      { id: 'ft_ind_cobertura_atendimento', nome: 'Taxa de cobertura de atendimento fisioterapêutico', formula: '(ft_atendimentos_realizados / ft_atendimentos_solicitados) × 100', numeradorId: 'ft_atendimentos_realizados', denominadorId: 'ft_atendimentos_solicitados', meta: 90, metaLabel: '≥ 90%', polaridade: 'maior_melhor', categoria: 'Atendimentos', destaque: true },
      { id: 'ft_ind_avaliacao_admissao', nome: 'Taxa de avaliação fisioterapêutica na admissão', formula: '(ft_avaliacoes_admissao / ft_admissoes_periodo) × 100', numeradorId: 'ft_avaliacoes_admissao', denominadorId: 'ft_admissoes_periodo', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Atendimentos' },
      { id: 'ft_ind_mobilizacao_precoce', nome: 'Taxa de mobilização precoce em UTI', formula: '(ft_mobilizados_precoce / ft_elegiveis_mobilizacao) × 100', numeradorId: 'ft_mobilizados_precoce', denominadorId: 'ft_elegiveis_mobilizacao', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Mobilização Precoce', destaque: true },
      { id: 'ft_ind_sucesso_desmame', nome: 'Taxa de sucesso no desmame ventilatório', formula: '(ft_desmames_sucesso / ft_desmames_iniciados) × 100', numeradorId: 'ft_desmames_sucesso', denominadorId: 'ft_desmames_iniciados', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Ventilação e Desmame' },
      { id: 'ft_ind_reintubacao', nome: 'Taxa de reintubação em 48h', formula: '(ft_reintubacoes_48h / ft_extubacoes_realizadas) × 100', numeradorId: 'ft_reintubacoes_48h', denominadorId: 'ft_extubacoes_realizadas', meta: 15, metaLabel: '≤ 15%', polaridade: 'menor_melhor', categoria: 'Ventilação e Desmame' },
      { id: 'ft_ind_avaliacao_mrc', nome: 'Taxa de avaliação funcional MRC na alta da UTI', formula: '(ft_avaliacoes_mrc / ft_pacientes_alta_uti) × 100', numeradorId: 'ft_avaliacoes_mrc', denominadorId: 'ft_pacientes_alta_uti', meta: 90, metaLabel: '≥ 90%', polaridade: 'maior_melhor', categoria: 'Avaliação Funcional' },
      { id: 'ft_ind_fraqueza_muscular', nome: 'Prevalência de fraqueza muscular adquirida na UTI (ICU-AW)', formula: '(ft_mrc_menor_48 / ft_avaliacoes_mrc) × 100', numeradorId: 'ft_mrc_menor_48', denominadorId: 'ft_avaliacoes_mrc', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Avaliação Funcional' },
      { id: 'ft_ind_atelectasia_pos_op', nome: 'Taxa de atelectasia pós-operatória', formula: '(ft_atelectasias / ft_cirurgias_realizadas) × 100', numeradorId: 'ft_atelectasias', denominadorId: 'ft_cirurgias_realizadas', meta: 10, metaLabel: '≤ 10%', polaridade: 'menor_melhor', categoria: 'Complicações' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 2. PSICOLOGIA
  // ═══════════════════════════════════════════════════════════════════════════
  psicologia: {
    nome: 'Psicologia',
    descricao: 'Indicadores de triagem psicológica, acompanhamento e suporte em saúde mental hospitalar',
    tipo: 'especialidade',
    icone: 'psicologia',
    camposCompartilhados: ['internados', 'admissoes_periodo', 'altas_periodo'],

    CAMPOS: [
      // Triagem e Avaliação
      { id: 'ps_triagens_realizadas',        nome: 'Nº de triagens psicológicas realizadas na admissão',          grupo: 'Triagem e Avaliação' },
      { id: 'ps_avaliacoes_risco',           nome: 'Nº de avaliações de risco emocional/psíquico realizadas',     grupo: 'Triagem e Avaliação' },
      { id: 'ps_rastreio_ansiedade_depressao', nome: 'Nº de pacientes rastreados para ansiedade/depressão (HADS)', grupo: 'Triagem e Avaliação' },
      { id: 'ps_casos_positivos_hads',       nome: 'Nº de casos positivos no rastreio HADS',                      grupo: 'Triagem e Avaliação' },
      // Acompanhamento
      { id: 'ps_atendimentos_individuais',   nome: 'Nº de atendimentos psicológicos individuais realizados',      grupo: 'Acompanhamento' },
      { id: 'ps_pacientes_acompanhados',     nome: 'Nº de pacientes em acompanhamento psicológico',               grupo: 'Acompanhamento' },
      { id: 'ps_encaminhamentos_saude_mental', nome: 'Nº de encaminhamentos para serviço de saúde mental pós-alta', grupo: 'Acompanhamento' },
      // Apoio a Famílias
      { id: 'ps_atendimentos_familiares',    nome: 'Nº de atendimentos a familiares/acompanhantes',               grupo: 'Apoio a Famílias' },
      { id: 'ps_familias_uti',               nome: 'Nº de famílias de pacientes de UTI no período',               grupo: 'Apoio a Famílias' },
      { id: 'ps_acolhimentos_obito',         nome: 'Nº de acolhimentos psicológicos pós-óbito',                   grupo: 'Apoio a Famílias' },
      { id: 'ps_obitos_periodo',             nome: 'Nº de óbitos no período (psicologia)',                         grupo: 'Apoio a Famílias' },
      // Interconsulta
      { id: 'ps_interconsultas_recebidas',   nome: 'Nº de interconsultas/pareceres psicológicos solicitados',     grupo: 'Interconsulta' },
      { id: 'ps_interconsultas_respondidas', nome: 'Nº de interconsultas respondidas em até 24h',                  grupo: 'Interconsulta' },
      { id: 'ps_participacoes_equipe_multi', nome: 'Nº de participações em reuniões de equipe multiprofissional',  grupo: 'Interconsulta' },
      { id: 'ps_reunioes_equipe_total',      nome: 'Nº de reuniões de equipe multiprofissional realizadas',        grupo: 'Interconsulta' },
    ],

    INDICADORES: [
      { id: 'ps_ind_triagem_admissao', nome: 'Taxa de triagem psicológica na admissão', formula: '(ps_triagens_realizadas / admissoes_periodo) × 100', numeradorId: 'ps_triagens_realizadas', denominadorId: 'admissoes_periodo', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Triagem e Avaliação', destaque: true },
      { id: 'ps_ind_rastreio_hads', nome: 'Taxa de rastreio de ansiedade e depressão (HADS)', formula: '(ps_rastreio_ansiedade_depressao / admissoes_periodo) × 100', numeradorId: 'ps_rastreio_ansiedade_depressao', denominadorId: 'admissoes_periodo', meta: 70, metaLabel: '≥ 70%', polaridade: 'maior_melhor', categoria: 'Triagem e Avaliação' },
      { id: 'ps_ind_prevalencia_sofrimento', nome: 'Prevalência de sofrimento psíquico (HADS positivo)', formula: '(ps_casos_positivos_hads / ps_rastreio_ansiedade_depressao) × 100', numeradorId: 'ps_casos_positivos_hads', denominadorId: 'ps_rastreio_ansiedade_depressao', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Triagem e Avaliação' },
      { id: 'ps_ind_cobertura_acompanhamento', nome: 'Taxa de cobertura de acompanhamento psicológico', formula: '(ps_pacientes_acompanhados / internados) × 100', numeradorId: 'ps_pacientes_acompanhados', denominadorId: 'internados', meta: 60, metaLabel: '≥ 60%', polaridade: 'maior_melhor', categoria: 'Acompanhamento', destaque: true },
      { id: 'ps_ind_encaminhamento_pos_alta', nome: 'Taxa de encaminhamento para saúde mental pós-alta', formula: '(ps_encaminhamentos_saude_mental / altas_periodo) × 100', numeradorId: 'ps_encaminhamentos_saude_mental', denominadorId: 'altas_periodo', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Acompanhamento' },
      { id: 'ps_ind_apoio_familias_uti', nome: 'Taxa de suporte psicológico a famílias de UTI', formula: '(ps_atendimentos_familiares / ps_familias_uti) × 100', numeradorId: 'ps_atendimentos_familiares', denominadorId: 'ps_familias_uti', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Apoio a Famílias' },
      { id: 'ps_ind_acolhimento_obito', nome: 'Taxa de acolhimento psicológico pós-óbito', formula: '(ps_acolhimentos_obito / ps_obitos_periodo) × 100', numeradorId: 'ps_acolhimentos_obito', denominadorId: 'ps_obitos_periodo', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Apoio a Famílias' },
      { id: 'ps_ind_resposta_interconsulta', nome: 'Taxa de resposta a interconsulta em até 24h', formula: '(ps_interconsultas_respondidas / ps_interconsultas_recebidas) × 100', numeradorId: 'ps_interconsultas_respondidas', denominadorId: 'ps_interconsultas_recebidas', meta: 90, metaLabel: '≥ 90%', polaridade: 'maior_melhor', categoria: 'Interconsulta' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 3. SERVICO SOCIAL
  // ═══════════════════════════════════════════════════════════════════════════
  servico_social: {
    nome: 'Serviço Social',
    descricao: 'Indicadores de vulnerabilidade social, planejamento de alta e orientação de direitos',
    tipo: 'especialidade',
    icone: 'servico_social',
    camposCompartilhados: ['internados', 'admissoes_periodo'],

    CAMPOS: [
      // Triagem Social
      { id: 'ss_triagens_sociais',           nome: 'Nº de triagens sociais realizadas na admissão',               grupo: 'Triagem Social' },
      { id: 'ss_vulnerabilidade_identificada', nome: 'Nº de pacientes com vulnerabilidade social identificada',    grupo: 'Triagem Social' },
      { id: 'ss_violencia_notificada',       nome: 'Nº de casos de violência/maus-tratos notificados',            grupo: 'Triagem Social' },
      { id: 'ss_criancas_adolescentes',      nome: 'Nº de crianças/adolescentes internados',                      grupo: 'Triagem Social' },
      { id: 'ss_busca_ativa_realizada',      nome: 'Nº de buscas ativas de vulnerabilidade social realizadas',    grupo: 'Triagem Social' },
      // Planejamento de Alta
      { id: 'ss_altas_com_plano_social',     nome: 'Nº de altas com plano social estruturado',                    grupo: 'Planejamento de Alta' },
      { id: 'ss_encaminhamentos_rede',       nome: 'Nº de encaminhamentos para rede socioassistencial (CRAS/CREAS)', grupo: 'Planejamento de Alta' },
      { id: 'ss_pacientes_alta_vulneravel',  nome: 'Nº de pacientes vulneráveis com alta no período',             grupo: 'Planejamento de Alta' },
      // Orientação de Direitos
      { id: 'ss_orientacoes_direitos',       nome: 'Nº de orientações sobre direitos sociais realizadas',         grupo: 'Orientação de Direitos' },
      { id: 'ss_auxilios_providenciados',    nome: 'Nº de auxílios/benefícios sociais providenciados (BPC, TFD, etc.)', grupo: 'Orientação de Direitos' },
      { id: 'ss_solicitacoes_beneficio',     nome: 'Nº de solicitações de benefício social recebidas',            grupo: 'Orientação de Direitos' },
      // Atendimentos
      { id: 'ss_atendimentos_realizados',    nome: 'Nº de atendimentos sociais realizados',                       grupo: 'Atendimentos' },
      { id: 'ss_atendimentos_familiares',    nome: 'Nº de atendimentos a familiares',                             grupo: 'Atendimentos' },
      { id: 'ss_participacoes_equipe_multi', nome: 'Nº de participações em reuniões multiprofissionais',           grupo: 'Atendimentos' },
      { id: 'ss_reunioes_equipe_total',      nome: 'Nº de reuniões multiprofissionais realizadas',                 grupo: 'Atendimentos' },
    ],

    INDICADORES: [
      { id: 'ss_ind_triagem_admissao', nome: 'Taxa de triagem social na admissão', formula: '(ss_triagens_sociais / admissoes_periodo) × 100', numeradorId: 'ss_triagens_sociais', denominadorId: 'admissoes_periodo', meta: 90, metaLabel: '≥ 90%', polaridade: 'maior_melhor', categoria: 'Triagem Social', destaque: true },
      { id: 'ss_ind_vulnerabilidade', nome: 'Percentual de pacientes com vulnerabilidade social identificada', formula: '(ss_vulnerabilidade_identificada / ss_triagens_sociais) × 100', numeradorId: 'ss_vulnerabilidade_identificada', denominadorId: 'ss_triagens_sociais', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Triagem Social' },
      { id: 'ss_ind_busca_ativa', nome: 'Taxa de busca ativa de vulnerabilidade social', formula: '(ss_busca_ativa_realizada / internados) × 100', numeradorId: 'ss_busca_ativa_realizada', denominadorId: 'internados', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Triagem Social' },
      { id: 'ss_ind_notificacao_violencia', nome: 'Taxa de notificação de violência (crianças/adolescentes)', formula: '(ss_violencia_notificada / ss_criancas_adolescentes) × 100', numeradorId: 'ss_violencia_notificada', denominadorId: 'ss_criancas_adolescentes', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Triagem Social' },
      { id: 'ss_ind_alta_com_plano', nome: 'Taxa de alta com plano social estruturado', formula: '(ss_altas_com_plano_social / ss_pacientes_alta_vulneravel) × 100', numeradorId: 'ss_altas_com_plano_social', denominadorId: 'ss_pacientes_alta_vulneravel', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Planejamento de Alta', destaque: true },
      { id: 'ss_ind_encaminhamento_rede', nome: 'Taxa de encaminhamento para rede socioassistencial', formula: '(ss_encaminhamentos_rede / ss_pacientes_alta_vulneravel) × 100', numeradorId: 'ss_encaminhamentos_rede', denominadorId: 'ss_pacientes_alta_vulneravel', meta: 90, metaLabel: '≥ 90%', polaridade: 'maior_melhor', categoria: 'Planejamento de Alta' },
      { id: 'ss_ind_orientacao_direitos', nome: 'Taxa de orientação sobre direitos sociais', formula: '(ss_orientacoes_direitos / internados) × 100', numeradorId: 'ss_orientacoes_direitos', denominadorId: 'internados', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Orientação de Direitos' },
      { id: 'ss_ind_resolutividade_beneficio', nome: 'Taxa de resolutividade de solicitações de benefício', formula: '(ss_auxilios_providenciados / ss_solicitacoes_beneficio) × 100', numeradorId: 'ss_auxilios_providenciados', denominadorId: 'ss_solicitacoes_beneficio', meta: 70, metaLabel: '≥ 70%', polaridade: 'maior_melhor', categoria: 'Orientação de Direitos' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 4. FARMACIA
  // ═══════════════════════════════════════════════════════════════════════════
  farmacia: {
    nome: 'Farmácia',
    descricao: 'Indicadores de farmácia clínica, reconciliação medicamentosa, farmacovigilância e análise de prescrições',
    tipo: 'especialidade',
    icone: 'farmacia',
    camposCompartilhados: ['admissoes_periodo'],

    CAMPOS: [
      // Reconciliação Medicamentosa
      { id: 'fm_reconciliacoes_realizadas',  nome: 'Nº de reconciliações medicamentosas realizadas na admissão',  grupo: 'Reconciliação Medicamentosa' },
      { id: 'fm_discrepancias_identificadas', nome: 'Nº de discrepâncias identificadas na reconciliação',          grupo: 'Reconciliação Medicamentosa' },
      { id: 'fm_discrepancias_resolvidas',   nome: 'Nº de discrepâncias resolvidas',                              grupo: 'Reconciliação Medicamentosa' },
      // Análise de Prescrição
      { id: 'fm_prescricoes_analisadas',     nome: 'Nº de prescrições médicas analisadas pelo farmacêutico',      grupo: 'Análise de Prescrição' },
      { id: 'fm_prescricoes_totais',         nome: 'Nº de prescrições médicas emitidas no período',                grupo: 'Análise de Prescrição' },
      { id: 'fm_intervencoes_realizadas',    nome: 'Nº de intervenções farmacêuticas realizadas',                  grupo: 'Análise de Prescrição' },
      { id: 'fm_intervencoes_aceitas',       nome: 'Nº de intervenções farmacêuticas aceitas pelo prescritor',     grupo: 'Análise de Prescrição' },
      { id: 'fm_erros_prescricao',           nome: 'Nº de erros de prescrição identificados',                     grupo: 'Análise de Prescrição' },
      // Farmacovigilância
      { id: 'fm_ram_notificadas',            nome: 'Nº de reações adversas a medicamentos (RAM) notificadas',     grupo: 'Farmacovigilância' },
      { id: 'fm_ram_graves',                 nome: 'Nº de RAM graves notificadas',                                 grupo: 'Farmacovigilância' },
      { id: 'fm_queixas_tecnicas',           nome: 'Nº de queixas técnicas de medicamentos notificadas',          grupo: 'Farmacovigilância' },
      // Antimicrobianos
      { id: 'fm_prescricoes_atb_analisadas', nome: 'Nº de prescrições de antimicrobianos analisadas',             grupo: 'Antimicrobianos' },
      { id: 'fm_prescricoes_atb_totais',     nome: 'Nº de prescrições de antimicrobianos emitidas',               grupo: 'Antimicrobianos' },
      { id: 'fm_devolutivas_atb',            nome: 'Nº de devolutivas de antimicrobianos realizadas',             grupo: 'Antimicrobianos' },
      { id: 'fm_ajustes_atb_aceitos',        nome: 'Nº de ajustes de antimicrobianos aceitos',                    grupo: 'Antimicrobianos' },
      // Dispensação
      { id: 'fm_doses_dispensadas',          nome: 'Nº de doses de medicamentos dispensadas',                      grupo: 'Dispensação' },
      { id: 'fm_erros_dispensacao',          nome: 'Nº de erros de dispensação identificados',                     grupo: 'Dispensação' },
      { id: 'fm_devolucoes_medicamentos',    nome: 'Nº de devoluções de medicamentos pelas unidades',             grupo: 'Dispensação' },
    ],

    INDICADORES: [
      { id: 'fm_ind_reconciliacao', nome: 'Taxa de reconciliação medicamentosa na admissão', formula: '(fm_reconciliacoes_realizadas / admissoes_periodo) × 100', numeradorId: 'fm_reconciliacoes_realizadas', denominadorId: 'admissoes_periodo', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Reconciliação Medicamentosa', destaque: true },
      { id: 'fm_ind_resolucao_discrepancias', nome: 'Taxa de resolução de discrepâncias de reconciliação', formula: '(fm_discrepancias_resolvidas / fm_discrepancias_identificadas) × 100', numeradorId: 'fm_discrepancias_resolvidas', denominadorId: 'fm_discrepancias_identificadas', meta: 90, metaLabel: '≥ 90%', polaridade: 'maior_melhor', categoria: 'Reconciliação Medicamentosa' },
      { id: 'fm_ind_analise_prescricao', nome: 'Taxa de análise farmacêutica de prescrições', formula: '(fm_prescricoes_analisadas / fm_prescricoes_totais) × 100', numeradorId: 'fm_prescricoes_analisadas', denominadorId: 'fm_prescricoes_totais', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Análise de Prescrição', destaque: true },
      { id: 'fm_ind_aceitacao_intervencao', nome: 'Taxa de aceitação das intervenções farmacêuticas', formula: '(fm_intervencoes_aceitas / fm_intervencoes_realizadas) × 100', numeradorId: 'fm_intervencoes_aceitas', denominadorId: 'fm_intervencoes_realizadas', meta: 75, metaLabel: '≥ 75%', polaridade: 'maior_melhor', categoria: 'Análise de Prescrição' },
      { id: 'fm_ind_erro_prescricao', nome: 'Taxa de erro de prescrição', formula: '(fm_erros_prescricao / fm_prescricoes_totais) × 100', numeradorId: 'fm_erros_prescricao', denominadorId: 'fm_prescricoes_totais', meta: 5, metaLabel: '≤ 5%', polaridade: 'menor_melhor', categoria: 'Análise de Prescrição' },
      { id: 'fm_ind_cobertura_atb', nome: 'Taxa de análise farmacêutica de antimicrobianos', formula: '(fm_prescricoes_atb_analisadas / fm_prescricoes_atb_totais) × 100', numeradorId: 'fm_prescricoes_atb_analisadas', denominadorId: 'fm_prescricoes_atb_totais', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Antimicrobianos' },
      { id: 'fm_ind_notificacao_ram', nome: 'Número de notificações de RAM (reações adversas)', formula: 'Contagem de fm_ram_notificadas', numeradorId: 'fm_ram_notificadas', denominadorId: null, meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Farmacovigilância' },
      { id: 'fm_ind_erro_dispensacao', nome: 'Taxa de erro de dispensação', formula: '(fm_erros_dispensacao / fm_doses_dispensadas) × 100', numeradorId: 'fm_erros_dispensacao', denominadorId: 'fm_doses_dispensadas', meta: 1, metaLabel: '≤ 1%', polaridade: 'menor_melhor', categoria: 'Dispensação' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 5. NSP — NUCLEO DE SEGURANCA DO PACIENTE
  // ═══════════════════════════════════════════════════════════════════════════
  nsp: {
    nome: 'NSP - Núcleo de Segurança do Paciente',
    descricao: 'Indicadores das 6 metas internacionais de segurança do paciente (ANVISA/OMS)',
    tipo: 'nucleo',
    icone: 'nsp',
    camposCompartilhados: ['pacientes_dia'],

    CAMPOS: [
      // Identificação do Paciente
      { id: 'nsp_pulseiras_conferidas',      nome: 'Nº de pulseiras de identificação conferidas corretamente',    grupo: 'Identificação do Paciente' },
      { id: 'nsp_pulseiras_avaliadas',       nome: 'Nº de pulseiras avaliadas (auditoria)',                        grupo: 'Identificação do Paciente' },
      { id: 'nsp_erros_identificacao',       nome: 'Nº de eventos de erro de identificação do paciente',          grupo: 'Identificação do Paciente' },
      // Comunicação Efetiva
      { id: 'nsp_passagens_plantao_completas', nome: 'Nº de passagens de plantão com protocolo completo',          grupo: 'Comunicação Efetiva' },
      { id: 'nsp_passagens_plantao_total',   nome: 'Nº de passagens de plantão avaliadas',                        grupo: 'Comunicação Efetiva' },
      // Segurança Medicamentosa
      { id: 'nsp_erros_medicacao',           nome: 'Nº de erros de medicação notificados',                         grupo: 'Segurança Medicamentosa' },
      { id: 'nsp_near_miss_medicacao',       nome: 'Nº de near miss de medicação notificados',                    grupo: 'Segurança Medicamentosa' },
      { id: 'nsp_medicamentos_alta_vigilancia_conferidos', nome: 'Nº de medicamentos de alta vigilância conferidos com dupla checagem', grupo: 'Segurança Medicamentosa' },
      { id: 'nsp_medicamentos_alta_vigilancia_dispensados', nome: 'Nº de medicamentos de alta vigilância dispensados', grupo: 'Segurança Medicamentosa' },
      // Cirurgia Segura
      { id: 'nsp_checklists_completos',      nome: 'Nº de checklists de cirurgia segura preenchidos completamente', grupo: 'Cirurgia Segura' },
      { id: 'nsp_cirurgias_realizadas',      nome: 'Nº de cirurgias realizadas no período',                       grupo: 'Cirurgia Segura' },
      { id: 'nsp_eventos_cirurgicos_adversos', nome: 'Nº de eventos adversos cirúrgicos notificados',              grupo: 'Cirurgia Segura' },
      // Prevenção de Quedas
      { id: 'nsp_avaliacoes_risco_queda',    nome: 'Nº de avaliações de risco de queda realizadas (Morse/Braden)', grupo: 'Prevenção de Quedas' },
      { id: 'nsp_quedas_notificadas',        nome: 'Nº de quedas notificadas',                                     grupo: 'Prevenção de Quedas' },
      { id: 'nsp_quedas_com_dano',           nome: 'Nº de quedas com dano ao paciente',                            grupo: 'Prevenção de Quedas' },
      // Lesão por Pressão
      { id: 'nsp_avaliacoes_risco_lpp',      nome: 'Nº de avaliações de risco de lesão por pressão (Braden)',     grupo: 'Lesão por Pressão' },
      { id: 'nsp_lpp_notificadas',           nome: 'Nº de lesões por pressão notificadas (estágio ≥ 2)',          grupo: 'Lesão por Pressão' },
      // Higiene das Mãos
      { id: 'nsp_oportunidades_hm_observadas', nome: 'Nº de oportunidades de higiene das mãos observadas',         grupo: 'Higiene das Mãos' },
      { id: 'nsp_acoes_hm_corretas',         nome: 'Nº de ações de higiene das mãos realizadas corretamente',     grupo: 'Higiene das Mãos' },
      // Eventos Adversos
      { id: 'nsp_eventos_adversos_total',    nome: 'Nº total de eventos adversos notificados',                    grupo: 'Eventos Adversos' },
      { id: 'nsp_eventos_never',             nome: 'Nº de never events notificados',                               grupo: 'Eventos Adversos' },
    ],

    INDICADORES: [
      { id: 'nsp_ind_conformidade_identificacao', nome: 'Taxa de conformidade da identificação do paciente', formula: '(nsp_pulseiras_conferidas / nsp_pulseiras_avaliadas) × 100', numeradorId: 'nsp_pulseiras_conferidas', denominadorId: 'nsp_pulseiras_avaliadas', meta: 95, metaLabel: '≥ 95%', polaridade: 'maior_melhor', categoria: 'Identificação do Paciente', destaque: true },
      { id: 'nsp_ind_adesao_checklist_cirurgico', nome: 'Taxa de adesão ao checklist de cirurgia segura', formula: '(nsp_checklists_completos / nsp_cirurgias_realizadas) × 100', numeradorId: 'nsp_checklists_completos', denominadorId: 'nsp_cirurgias_realizadas', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Cirurgia Segura' },
      { id: 'nsp_ind_adesao_higiene_maos', nome: 'Taxa de adesão à higiene das mãos', formula: '(nsp_acoes_hm_corretas / nsp_oportunidades_hm_observadas) × 100', numeradorId: 'nsp_acoes_hm_corretas', denominadorId: 'nsp_oportunidades_hm_observadas', meta: 70, metaLabel: '≥ 70%', polaridade: 'maior_melhor', categoria: 'Higiene das Mãos', destaque: true },
      { id: 'nsp_ind_densidade_quedas', nome: 'Densidade de incidência de quedas', formula: '(nsp_quedas_notificadas / pacientes_dia) × 1000', numeradorId: 'nsp_quedas_notificadas', denominadorId: 'pacientes_dia', meta: 1.5, metaLabel: '≤ 1.5‰', polaridade: 'menor_melhor', categoria: 'Prevenção de Quedas' },
      { id: 'nsp_ind_quedas_com_dano', nome: 'Proporção de quedas com dano', formula: '(nsp_quedas_com_dano / nsp_quedas_notificadas) × 100', numeradorId: 'nsp_quedas_com_dano', denominadorId: 'nsp_quedas_notificadas', meta: 30, metaLabel: '≤ 30%', polaridade: 'menor_melhor', categoria: 'Prevenção de Quedas' },
      { id: 'nsp_ind_incidencia_lpp', nome: 'Densidade de incidência de lesão por pressão', formula: '(nsp_lpp_notificadas / pacientes_dia) × 1000', numeradorId: 'nsp_lpp_notificadas', denominadorId: 'pacientes_dia', meta: 2.0, metaLabel: '≤ 2.0‰', polaridade: 'menor_melhor', categoria: 'Lesão por Pressão' },
      { id: 'nsp_ind_erros_medicacao', nome: 'Densidade de incidência de erros de medicação', formula: '(nsp_erros_medicacao / pacientes_dia) × 1000', numeradorId: 'nsp_erros_medicacao', denominadorId: 'pacientes_dia', meta: null, metaLabel: 'SEM META', polaridade: 'menor_melhor', categoria: 'Segurança Medicamentosa' },
      { id: 'nsp_ind_dupla_checagem_mav', nome: 'Taxa de dupla checagem de medicamentos de alta vigilância', formula: '(nsp_medicamentos_alta_vigilancia_conferidos / nsp_medicamentos_alta_vigilancia_dispensados) × 100', numeradorId: 'nsp_medicamentos_alta_vigilancia_conferidos', denominadorId: 'nsp_medicamentos_alta_vigilancia_dispensados', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Segurança Medicamentosa' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 6. NHVE — NUCLEO HOSPITALAR DE VIGILANCIA EPIDEMIOLOGICA
  // ═══════════════════════════════════════════════════════════════════════════
  nhve: {
    nome: 'NHVE - Vigilância Epidemiológica',
    descricao: 'Indicadores de vigilância epidemiológica hospitalar, notificação compulsória e investigação de agravos',
    tipo: 'nucleo',
    icone: 'nhve',
    camposCompartilhados: ['internacoes_periodo'],

    CAMPOS: [
      // Notificação
      { id: 'nhve_dnc_detectadas',           nome: 'Nº de casos de DNC detectados',                               grupo: 'Notificação' },
      { id: 'nhve_notificacoes_realizadas',  nome: 'Nº de notificações compulsórias realizadas no SINAN',          grupo: 'Notificação' },
      { id: 'nhve_notificacoes_oportuna',    nome: 'Nº de notificações realizadas em até 24h da detecção',         grupo: 'Notificação' },
      { id: 'nhve_busca_ativa_prontuarios',  nome: 'Nº de prontuários com busca ativa de DNC realizada',          grupo: 'Notificação' },
      { id: 'nhve_prontuarios_revisados',    nome: 'Nº de prontuários revisados (busca ativa)',                    grupo: 'Notificação' },
      // Investigação
      { id: 'nhve_investigacoes_iniciadas',  nome: 'Nº de investigações epidemiológicas iniciadas',                grupo: 'Investigação' },
      { id: 'nhve_investigacoes_encerradas', nome: 'Nº de investigações epidemiológicas encerradas no prazo',      grupo: 'Investigação' },
      { id: 'nhve_investigacoes_total',      nome: 'Nº total de investigações no período',                         grupo: 'Investigação' },
      // Vigilância de Óbitos
      { id: 'nhve_obitos_investigados',      nome: 'Nº de óbitos com causa mal definida investigados',            grupo: 'Vigilância de Óbitos' },
      { id: 'nhve_obitos_causa_mal_definida', nome: 'Nº de óbitos com causa mal definida',                         grupo: 'Vigilância de Óbitos' },
      { id: 'nhve_obitos_maternos_investigados', nome: 'Nº de óbitos maternos investigados',                       grupo: 'Vigilância de Óbitos' },
      { id: 'nhve_obitos_maternos',          nome: 'Nº de óbitos maternos notificados',                            grupo: 'Vigilância de Óbitos' },
      { id: 'nhve_obitos_infantis_investigados', nome: 'Nº de óbitos infantis investigados',                        grupo: 'Vigilância de Óbitos' },
      { id: 'nhve_obitos_infantis',          nome: 'Nº de óbitos infantis notificados',                             grupo: 'Vigilância de Óbitos' },
      // Educação
      { id: 'nhve_capacitacoes_realizadas',  nome: 'Nº de capacitações em vigilância epidemiológica realizadas',   grupo: 'Educação' },
    ],

    INDICADORES: [
      { id: 'nhve_ind_completude_notificacao', nome: 'Taxa de completude de notificação compulsória', formula: '(nhve_notificacoes_realizadas / nhve_dnc_detectadas) × 100', numeradorId: 'nhve_notificacoes_realizadas', denominadorId: 'nhve_dnc_detectadas', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Notificação', destaque: true },
      { id: 'nhve_ind_oportunidade_notificacao', nome: 'Taxa de oportunidade de notificação (em 24h)', formula: '(nhve_notificacoes_oportuna / nhve_notificacoes_realizadas) × 100', numeradorId: 'nhve_notificacoes_oportuna', denominadorId: 'nhve_notificacoes_realizadas', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Notificação', destaque: true },
      { id: 'nhve_ind_busca_ativa', nome: 'Taxa de busca ativa em prontuários', formula: '(nhve_busca_ativa_prontuarios / nhve_prontuarios_revisados) × 100', numeradorId: 'nhve_busca_ativa_prontuarios', denominadorId: 'nhve_prontuarios_revisados', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Notificação' },
      { id: 'nhve_ind_encerramento_investigacao', nome: 'Taxa de encerramento oportuno de investigações', formula: '(nhve_investigacoes_encerradas / nhve_investigacoes_total) × 100', numeradorId: 'nhve_investigacoes_encerradas', denominadorId: 'nhve_investigacoes_total', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Investigação' },
      { id: 'nhve_ind_investigacao_obito_mal_definido', nome: 'Taxa de investigação de óbitos com causa mal definida', formula: '(nhve_obitos_investigados / nhve_obitos_causa_mal_definida) × 100', numeradorId: 'nhve_obitos_investigados', denominadorId: 'nhve_obitos_causa_mal_definida', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Vigilância de Óbitos' },
      { id: 'nhve_ind_investigacao_obito_materno', nome: 'Taxa de investigação de óbitos maternos', formula: '(nhve_obitos_maternos_investigados / nhve_obitos_maternos) × 100', numeradorId: 'nhve_obitos_maternos_investigados', denominadorId: 'nhve_obitos_maternos', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Vigilância de Óbitos' },
      { id: 'nhve_ind_investigacao_obito_infantil', nome: 'Taxa de investigação de óbitos infantis', formula: '(nhve_obitos_infantis_investigados / nhve_obitos_infantis) × 100', numeradorId: 'nhve_obitos_infantis_investigados', denominadorId: 'nhve_obitos_infantis', meta: 100, metaLabel: '100%', polaridade: 'maior_melhor', categoria: 'Vigilância de Óbitos' },
      { id: 'nhve_ind_dnc_detectada', nome: 'Taxa de detecção de DNC sobre internações', formula: '(nhve_dnc_detectadas / internacoes_periodo) × 100', numeradorId: 'nhve_dnc_detectadas', denominadorId: 'internacoes_periodo', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Notificação' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 7. CCIH — COMISSAO DE CONTROLE DE INFECCAO HOSPITALAR
  // ═══════════════════════════════════════════════════════════════════════════
  ccih: {
    nome: 'CCIH - Controle de Infecção Hospitalar',
    descricao: 'Indicadores de IRAS (infecções relacionadas à assistência à saúde), conforme ANVISA / Portaria 2616/1998',
    tipo: 'comissao',
    icone: 'ccih',
    camposCompartilhados: [],

    CAMPOS: [
      // Censo UTI
      { id: 'ccih_pacientes_dia_uti',        nome: 'Nº de pacientes-dia na UTI',                                   grupo: 'Censo UTI' },
      { id: 'ccih_cvc_dia',                  nome: 'Nº de cateter venoso central-dia (CVC-dia)',                   grupo: 'Censo UTI' },
      { id: 'ccih_svd_dia',                  nome: 'Nº de sonda vesical de demora-dia (SVD-dia)',                  grupo: 'Censo UTI' },
      { id: 'ccih_vm_dia',                   nome: 'Nº de ventilação mecânica-dia (VM-dia)',                       grupo: 'Censo UTI' },
      // Censo Geral
      { id: 'ccih_pacientes_dia_geral',      nome: 'Nº de pacientes-dia geral do hospital',                        grupo: 'Censo Geral' },
      { id: 'ccih_saidas_periodo',           nome: 'Nº de saídas (altas + óbitos) no período',                     grupo: 'Censo Geral' },
      { id: 'ccih_cirurgias_limpas',         nome: 'Nº de cirurgias limpas realizadas',                            grupo: 'Censo Geral' },
      // IPCS
      { id: 'ccih_ipcs_cvc',                 nome: 'Nº de IPCSL associadas a CVC',                                 grupo: 'IPCS' },
      // ITU
      { id: 'ccih_itu_svd',                  nome: 'Nº de ITU associadas a SVD',                                   grupo: 'ITU' },
      // PAV
      { id: 'ccih_pav',                      nome: 'Nº de PAV',                                                     grupo: 'PAV' },
      // ISC
      { id: 'ccih_isc_limpa',               nome: 'Nº de ISC em cirurgias limpas',                                grupo: 'ISC' },
      { id: 'ccih_isc_total',               nome: 'Nº total de infecções de sítio cirúrgico',                     grupo: 'ISC' },
      { id: 'ccih_cirurgias_total',          nome: 'Nº total de cirurgias realizadas',                             grupo: 'ISC' },
      // IRAS Geral
      { id: 'ccih_iras_total',               nome: 'Nº total de IRAS diagnosticadas',                              grupo: 'IRAS Geral' },
      { id: 'ccih_pacientes_com_iras',       nome: 'Nº de pacientes com IRAS no período',                          grupo: 'IRAS Geral' },
      { id: 'ccih_obitos_com_iras',          nome: 'Nº de óbitos em pacientes com IRAS',                           grupo: 'IRAS Geral' },
      // Microbiologia
      { id: 'ccih_hemoculturas_coletadas',   nome: 'Nº de hemoculturas coletadas antes do início do ATB',         grupo: 'Microbiologia' },
      { id: 'ccih_pacientes_atb_iniciado',   nome: 'Nº de pacientes que iniciaram antimicrobiano',                 grupo: 'Microbiologia' },
      { id: 'ccih_consumo_alcool_gel_litros', nome: 'Consumo de álcool gel em litros no período',                   grupo: 'Higiene das Mãos' },
    ],

    INDICADORES: [
      { id: 'ccih_ind_di_ipcs_cvc', nome: 'Densidade de incidência de IPCS associada a CVC (UTI)', formula: '(ccih_ipcs_cvc / ccih_cvc_dia) × 1000', numeradorId: 'ccih_ipcs_cvc', denominadorId: 'ccih_cvc_dia', meta: 5.0, metaLabel: '≤ 5.0‰', polaridade: 'menor_melhor', categoria: 'IPCS', destaque: true },
      { id: 'ccih_ind_di_itu_svd', nome: 'Densidade de incidência de ITU associada a SVD (UTI)', formula: '(ccih_itu_svd / ccih_svd_dia) × 1000', numeradorId: 'ccih_itu_svd', denominadorId: 'ccih_svd_dia', meta: 5.0, metaLabel: '≤ 5.0‰', polaridade: 'menor_melhor', categoria: 'ITU' },
      { id: 'ccih_ind_di_pav', nome: 'Densidade de incidência de PAV (UTI)', formula: '(ccih_pav / ccih_vm_dia) × 1000', numeradorId: 'ccih_pav', denominadorId: 'ccih_vm_dia', meta: 10.0, metaLabel: '≤ 10.0‰', polaridade: 'menor_melhor', categoria: 'PAV' },
      { id: 'ccih_ind_taxa_isc_limpa', nome: 'Taxa de ISC em cirurgias limpas', formula: '(ccih_isc_limpa / ccih_cirurgias_limpas) × 100', numeradorId: 'ccih_isc_limpa', denominadorId: 'ccih_cirurgias_limpas', meta: 3.0, metaLabel: '≤ 3.0%', polaridade: 'menor_melhor', categoria: 'ISC' },
      { id: 'ccih_ind_taxa_utilizacao_cvc', nome: 'Taxa de utilização de CVC (UTI)', formula: '(ccih_cvc_dia / ccih_pacientes_dia_uti) × 100', numeradorId: 'ccih_cvc_dia', denominadorId: 'ccih_pacientes_dia_uti', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'IPCS' },
      { id: 'ccih_ind_taxa_utilizacao_svd', nome: 'Taxa de utilização de SVD (UTI)', formula: '(ccih_svd_dia / ccih_pacientes_dia_uti) × 100', numeradorId: 'ccih_svd_dia', denominadorId: 'ccih_pacientes_dia_uti', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'ITU' },
      { id: 'ccih_ind_taxa_iras_geral', nome: 'Taxa global de IRAS', formula: '(ccih_pacientes_com_iras / ccih_saidas_periodo) × 100', numeradorId: 'ccih_pacientes_com_iras', denominadorId: 'ccih_saidas_periodo', meta: 5.0, metaLabel: '≤ 5.0%', polaridade: 'menor_melhor', categoria: 'IRAS Geral', destaque: true },
      { id: 'ccih_ind_hemocultura_pre_atb', nome: 'Taxa de coleta de hemocultura antes do antimicrobiano', formula: '(ccih_hemoculturas_coletadas / ccih_pacientes_atb_iniciado) × 100', numeradorId: 'ccih_hemoculturas_coletadas', denominadorId: 'ccih_pacientes_atb_iniciado', meta: 80, metaLabel: '≥ 80%', polaridade: 'maior_melhor', categoria: 'Microbiologia' },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // 8. NIR — NUCLEO INTERNO DE REGULACAO
  // ═══════════════════════════════════════════════════════════════════════════
  nir: {
    nome: 'NIR - Regulação Interna',
    descricao: 'Indicadores de gestão de leitos, ocupação, permanência e fluxo de pacientes',
    tipo: 'nucleo',
    icone: 'nir',
    camposCompartilhados: ['internacoes_periodo', 'obitos_periodo', 'altas_periodo'],

    CAMPOS: [
      // Leitos
      { id: 'nir_leitos_operacionais',       nome: 'Nº de leitos operacionais',                                    grupo: 'Leitos' },
      { id: 'nir_leitos_ocupados',           nome: 'Nº de leitos ocupados (média no período)',                     grupo: 'Leitos' },
      { id: 'nir_leitos_bloqueados',         nome: 'Nº de leitos bloqueados',                                      grupo: 'Leitos' },
      // Fluxo
      { id: 'nir_transferencias_externas',   nome: 'Nº de transferências externas realizadas',                     grupo: 'Fluxo de Pacientes' },
      // Permanência
      { id: 'nir_total_pacientes_dia',       nome: 'Nº de pacientes-dia no período',                               grupo: 'Permanência' },
      { id: 'nir_saidas_periodo',            nome: 'Nº total de saídas (altas + óbitos + transferências)',          grupo: 'Permanência' },
      { id: 'nir_pacientes_longa_permanencia', nome: 'Nº de pacientes com permanência > 15 dias',                   grupo: 'Permanência' },
      // Regulação
      { id: 'nir_solicitacoes_leito',        nome: 'Nº de solicitações de leito recebidas',                        grupo: 'Regulação' },
      { id: 'nir_solicitacoes_atendidas',    nome: 'Nº de solicitações de leito atendidas',                        grupo: 'Regulação' },
      { id: 'nir_tempo_espera_leito_horas',  nome: 'Somatório de horas de espera por leito',                       grupo: 'Regulação' },
      { id: 'nir_pacientes_aguardando_leito', nome: 'Nº de pacientes que aguardaram leito no período',             grupo: 'Regulação' },
      { id: 'nir_altas_antes_meio_dia',      nome: 'Nº de altas realizadas antes das 12h',                         grupo: 'Regulação' },
    ],

    INDICADORES: [
      { id: 'nir_ind_taxa_ocupacao', nome: 'Taxa de ocupação hospitalar', formula: '(nir_leitos_ocupados / nir_leitos_operacionais) × 100', numeradorId: 'nir_leitos_ocupados', denominadorId: 'nir_leitos_operacionais', meta: 85, metaLabel: '≤ 85%', polaridade: 'menor_melhor', categoria: 'Leitos', destaque: true },
      { id: 'nir_ind_media_permanencia', nome: 'Tempo médio de permanência (dias)', formula: 'nir_total_pacientes_dia / nir_saidas_periodo', numeradorId: 'nir_total_pacientes_dia', denominadorId: 'nir_saidas_periodo', meta: 7, metaLabel: '≤ 7 dias', polaridade: 'menor_melhor', tipo: 'divisao_simples', categoria: 'Permanência', destaque: true },
      { id: 'nir_ind_giro_leito', nome: 'Índice de giro de leito (renovação)', formula: 'nir_saidas_periodo / nir_leitos_operacionais', numeradorId: 'nir_saidas_periodo', denominadorId: 'nir_leitos_operacionais', meta: 4, metaLabel: '≥ 4', polaridade: 'maior_melhor', tipo: 'divisao_simples', categoria: 'Leitos' },
      { id: 'nir_ind_taxa_mortalidade', nome: 'Taxa de mortalidade institucional', formula: '(obitos_periodo / nir_saidas_periodo) × 100', numeradorId: 'obitos_periodo', denominadorId: 'nir_saidas_periodo', meta: null, metaLabel: 'SEM META', polaridade: 'informativo', categoria: 'Fluxo de Pacientes' },
      { id: 'nir_ind_atendimento_solicitacao_leito', nome: 'Taxa de atendimento de solicitações de leito', formula: '(nir_solicitacoes_atendidas / nir_solicitacoes_leito) × 100', numeradorId: 'nir_solicitacoes_atendidas', denominadorId: 'nir_solicitacoes_leito', meta: 90, metaLabel: '≥ 90%', polaridade: 'maior_melhor', categoria: 'Regulação' },
      { id: 'nir_ind_tempo_espera_leito', nome: 'Tempo médio de espera por leito (horas)', formula: 'nir_tempo_espera_leito_horas / nir_pacientes_aguardando_leito', numeradorId: 'nir_tempo_espera_leito_horas', denominadorId: 'nir_pacientes_aguardando_leito', meta: 6, metaLabel: '≤ 6h', polaridade: 'menor_melhor', tipo: 'divisao_simples', categoria: 'Regulação' },
      { id: 'nir_ind_alta_precoce', nome: 'Taxa de alta antes das 12h', formula: '(nir_altas_antes_meio_dia / altas_periodo) × 100', numeradorId: 'nir_altas_antes_meio_dia', denominadorId: 'altas_periodo', meta: 50, metaLabel: '≥ 50%', polaridade: 'maior_melhor', categoria: 'Regulação' },
      { id: 'nir_ind_longa_permanencia', nome: 'Percentual de pacientes em longa permanência (> 15 dias)', formula: '(nir_pacientes_longa_permanencia / nir_leitos_ocupados) × 100', numeradorId: 'nir_pacientes_longa_permanencia', denominadorId: 'nir_leitos_ocupados', meta: 20, metaLabel: '≤ 20%', polaridade: 'menor_melhor', categoria: 'Permanência' },
    ],
  },

};
