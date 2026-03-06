# Contexto LLM — Módulo de Indicadores EMSERH

## Visão Geral do Projeto

**Sistema:** Módulo de Indicadores de Qualidade Hospitalar
**Organização:** EMSERH (Empresa Maranhense de Serviços Hospitalares)
**Stack de Produção:** Laravel (backend) + Vue.js (frontend)
**MVP Atual:** HTML/CSS/JS standalone com Tailwind CSS + Alpine.js + Chart.js
**Objetivo:** Coleta diária de dados pelas unidades hospitalares, cálculo automático de indicadores e visualização em dashboards pela Diretoria de Qualidade (DECLIN).

---

## Arquitetura de Regra de Negócio

### Dois Perfis de Acesso

| Perfil | Descrição | Funcionalidades |
|--------|-----------|-----------------|
| **Unidade** | Profissionais da unidade hospitalar (nutricionistas, enfermeiros, etc.) | Alimentar dados diários, visualizar resultados da própria unidade |
| **Qualidade** | Equipe da Diretoria Clínica / Qualidade (DECLIN) | Dashboard consolidado, comparativos entre unidades, configuração de indicadores |

### Fluxo Operacional

```
1. QUALIDADE configura indicadores (fórmulas, metas, polaridade, campos de coleta)
2. UNIDADE alimenta dados diários/retroativos (32 campos por dia para nutrição)
3. SISTEMA calcula indicadores automaticamente em tempo real
4. QUALIDADE visualiza dashboards, comparativos e evolução histórica
```

---

## Estrutura de Dados

### Unidades Hospitalares

```
UNIDADES = [
  { id, nome, sigla, tipo: "Hospital" | "UPA" }
]
```

Exemplos: UPA Parque Vitória (UPA-PV), Hospital Djalma Marques (HMDM), Hospital da Criança (HC), UPA Cidade Operária (UPA-CO), Hospital Carlos Macieira (HCM). No sistema real são ~39 unidades (28 hospitais + 11 UPAs).

### Campos de Coleta Diária (Nutrição Clínica)

32 campos agrupados em 8 categorias. Cada campo é preenchido diariamente pela unidade:

```
CAMPOS_DIARIOS = [
  { id: string, nome: string, grupo: string }
]
```

**Grupos e seus campos:**

1. **Censo** (1 campo)
   - `internados` — Nº de pacientes internados

2. **Triagem** (2 campos)
   - `triados_48h` — Nº de pacientes triados e admitidos nas primeiras 48h
   - `risco_nutricional` — Nº de pacientes com risco nutricional

3. **Perfil Demográfico** (6 campos)
   - `sexo_m`, `sexo_f` — Por sexo
   - `idade_0_11`, `idade_12_17`, `idade_18_59`, `idade_60_mais` — Por faixa etária

4. **Estado Nutricional** (2 campos)
   - `desnutridos`, `normonutridos`

5. **Perfil Clínico** (5 campos)
   - `oncologicos`, `cirurgicos`, `cardiologicos`, `ortopedicos`, `clinicos`

6. **Nível de Atenção** (3 campos)
   - `primarios`, `secundarios`, `terciarios`

7. **Acompanhamento** (3 campos)
   - `elegiveis_evolucao`, `com_evolucao`, `jejum_72h`

8. **Terapia Nutricional** (8 campos)
   - `prescricao_tno`, `prescricao_tne`, `prescricao_tnp`
   - `pacientes_tne`, `pacientes_tnp`
   - `acompanhados_emtn`, `recuperaram_via_oral`
   - `prescrito_infundido` (este campo é percentual, calcula-se MÉDIA ao invés de SOMA)

9. **Alta** (2 campos)
   - `elegiveis_orientacao_alta`, `receberam_orientacao_alta`

### Indicadores Calculados (Nutrição Clínica)

10 indicadores derivados dos campos diários. Cada indicador tem:

```
INDICADOR = {
  id: string,
  nome: string,
  formula: string,           // Descrição da fórmula
  numeradorId: string,       // ID do campo numerador
  denominadorId: string|null, // ID do campo denominador (null se tipo "media")
  meta: number|null,         // Valor da meta (null = SEM META)
  metaLabel: string,         // "100%", "≥ 80%", "0%", "SEM META"
  polaridade: "maior_melhor" | "menor_melhor" | "informativo",
  unidade: "%",
  tipo?: "media",            // Se presente, calcula média ao invés de taxa
  categoria: string          // Agrupamento visual
}
```

**Tabela completa de indicadores:**

| # | Indicador | Fórmula | Meta | Polaridade |
|---|-----------|---------|------|------------|
| 1 | Percentual de pacientes triados nas primeiras 48h | (triados_48h / internados) × 100 | 100% | ↑ Maior melhor |
| 2 | Percentual de pacientes com risco nutricional | (risco_nutricional / internados) × 100 | SEM META | Informativo |
| 3 | Percentual de evolução nutricional diária | (com_evolucao / elegiveis_evolucao) × 100 | 100% | ↑ Maior melhor |
| 4 | Percentual de orientação nutricional na alta | (receberam_orientacao_alta / elegiveis_orientacao_alta) × 100 | 100% | ↑ Maior melhor |
| 5 | Relação prescrito/infundido (TNE) | Média mensal de prescrito-infundido | ≥ 80% | ↑ Maior melhor |
| 6 | Percentual de desnutrição intra-hospitalar | (desnutridos / internados) × 100 | 0% | ↓ Menor melhor |
| 7 | Percentual de pacientes em TNE | (pacientes_tne / internados) × 100 | SEM META | Informativo |
| 8 | Percentual de transição TNE/TNP para via oral | (recuperaram_via_oral / pacientes_tne) × 100 | SEM META | ↑ Maior melhor |
| 9 | Percentual de pacientes do sexo masculino | (sexo_m / internados) × 100 | SEM META | Informativo |
| 10 | Percentual de pacientes do sexo feminino | (sexo_f / internados) × 100 | SEM META | Informativo |

---

## Regras de Cálculo

### Tipo Taxa (padrão)
```
resultado = (SOMA(numerador todos os dias) / SOMA(denominador todos os dias)) × 100
```

### Tipo Média (campo `prescrito_infundido`)
```
resultado = SOMA(valores diários com valor > 0) / CONTAGEM(dias com valor > 0)
```

### Polaridade e Status da Meta
```
se meta === null → status = "informativo" (sem avaliação)
se polaridade === "menor_melhor" → atingida = valor <= meta
se polaridade === "maior_melhor" → atingida = valor >= meta
```

### Alimentação Retroativa
- O usuário da unidade seleciona MÊS/ANO + DIA INÍCIO + DIA FIM
- O sistema gera uma grade (tabela) com linhas = campos, colunas = dias selecionados
- Totais são calculados automaticamente por linha
- Indicadores são recalculados em tempo real conforme preenchimento
- É possível preencher períodos passados (retroativo)

---

## Design System

### Tokens de Design

```css
/* Cores */
--bg: #F6F7FB;
--surface: #FFFFFF;
--surface-alt: #F0F2F8;
--border: #E2E5F0;
--border-light: #ECEEF5;
--primary: #2D5BFF;
--primary-light: #EEF2FF;
--primary-dark: #1A3FCC;
--success: #0DAA6D;
--success-light: #ECFDF5;
--warning: #E5930B;
--warning-light: #FFF8EB;
--danger: #E5453B;
--danger-light: #FEF2F2;
--text: #1A1D2B;
--text-secondary: #6B7194;
--text-muted: #9CA0B8;

/* Tipografia */
--font: 'DM Sans', sans-serif;
--font-mono: 'JetBrains Mono', monospace;

/* Bordas e Sombras */
--radius: 12px;
--radius-sm: 8px;
--radius-xs: 6px;
--shadow: 0 1px 3px rgba(26,29,43,0.06), 0 1px 2px rgba(26,29,43,0.04);
--shadow-md: 0 4px 12px rgba(26,29,43,0.08);
--shadow-lg: 0 8px 24px rgba(26,29,43,0.1);
```

### Componentes Reutilizáveis

| Componente | Uso |
|------------|-----|
| **Card** | Container principal, com hover opcional |
| **Badge** | Status/tags (default, success, warning, danger, primary) |
| **Button** | Ações (primary, secondary, ghost, success, danger) × (sm, md, lg) |
| **StatCard** | KPI com ícone, valor, sufixo, tendência |
| **Modal** | Detalhes de indicador, sticky header, largura configurável |
| **Toast** | Notificações temporárias (success, error, info) |
| **Accordion** | Grupos de campos colapsáveis no grid de alimentação |
| **DataGrid** | Tabela de preenchimento com inputs numéricos por dia/campo |

### Ícones

Lucide-style SVG inline: dashboard, input, config, plus, check, arrowUp, arrowDown, hospital, chart, target, calendar, info, close, eye, chevDown, chevRight, clock, filter.

---

## Telas do MVP

### 1. Dashboard (Qualidade/Unidade)
- 4 StatCards: Indicadores ativos, dentro da meta, unidades monitoradas, campos diários
- Gráfico de evolução temporal (Area Chart) — indicador principal com linha de meta
- Gráfico pizza de status das metas (atingida vs pendente)
- Gráfico de barras comparativo por unidade (colorido por meta)
- Tabela resumo de todos indicadores com último valor, meta, status e badge

### 2. Indicadores (Qualidade)
- Grid 2 colunas com cards por indicador
- Cada card mostra: nome, categoria, último valor, meta, sparkline, fórmula
- Clique abre modal de detalhe

### 3. Configurar (Qualidade)
- Resumo dos campos de coleta por grupo
- Lista de indicadores com fórmula, polaridade, meta, categoria
- Badges visuais de polaridade (↓ Menor, ↑ Maior, Info)

### 4. Alimentar Dados (Unidade)
- Seletor de período retroativo: mês/ano + dia início + dia fim
- Barra de progresso de preenchimento
- Accordion por grupo de campos
- Grid tabular: linhas = campos, colunas = dias, com input numérico
- Coluna TOTAL automática (soma ou média dependendo do campo)
- Painel de indicadores calculados em tempo real (aparece quando há dados)
- Barra sticky inferior com botões Limpar/Salvar

### 5. Modal de Detalhe do Indicador
- 3 cards: último valor, meta, status
- Bloco de fórmula com destaque visual
- Gráfico de evolução histórica (Area + Line de meta)
- Gráfico comparativo entre unidades (Bar com cores por meta)
- Tabela de configuração (numerador, denominador, polaridade, categoria)

---

## Stack Técnica do MVP

| Camada | Tecnologia | CDN |
|--------|-----------|-----|
| CSS Framework | Tailwind CSS 3.x | cdn.tailwindcss.com |
| Reatividade | Alpine.js 3.x | cdn.jsdelivr.net/npm/alpinejs |
| Gráficos | Chart.js 4.x | cdn.jsdelivr.net/npm/chart.js |
| Tipografia | DM Sans + JetBrains Mono | Google Fonts |
| Ícones | Lucide SVG inline | — |

---

## Considerações para Produção (Laravel + Vue.js)

### Backend (Laravel)
- **Models:** Unidade, CampoIndicador, Indicador, LancamentoDiario, ConfiguracaoIndicador
- **API REST:** CRUD indicadores, lançamentos por unidade/período, cálculos agregados
- **Permissões:** Middleware por perfil (qualidade vs unidade), scope por unidade
- **Validações:** Impedir lançamento futuro, validar campos obrigatórios, checar duplicatas

### Frontend (Vue.js)
- **Componentes Vue** equivalentes: Card, Badge, Button, StatCard, Modal, Toast, DataGrid, Accordion
- **Vuex/Pinia** para estado global (perfil, unidade selecionada, dados do grid)
- **Vue Router** para navegação entre telas
- **Gráficos:** vue-chartjs ou ApexCharts via vue3-apexcharts

### Banco de Dados Sugerido

```sql
-- Unidades
unidades (id, nome, sigla, tipo, ativo)

-- Campos de coleta
campos_indicadores (id, nome, grupo, tipo_calculo, ordem, ativo)

-- Indicadores calculados
indicadores (id, nome, formula_descricao, numerador_campo_id, denominador_campo_id,
             meta, polaridade, unidade, tipo_calculo, categoria, ativo)

-- Lançamentos diários
lancamentos (id, unidade_id, campo_id, data, valor, usuario_id, created_at)

-- Unique constraint: (unidade_id, campo_id, data) para evitar duplicatas
```

---

## Glossário

| Termo | Significado |
|-------|-------------|
| TNE | Terapia Nutricional Enteral |
| TNP | Terapia Nutricional Parenteral |
| TNO | Terapia Nutricional Oral |
| EMTN | Equipe Multiprofissional de Terapia Nutricional |
| DECLIN | Diretoria Clínica |
| Prescrito-Infundido | Relação percentual entre o que foi prescrito e efetivamente infundido na TNE |
| Polaridade | Define se o indicador é melhor quando menor (ex: desnutrição) ou maior (ex: triagem) |
| Meta | Valor alvo que o indicador deve atingir |
| SEM META | Indicador informativo, sem avaliação de desempenho |
