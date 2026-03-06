function app() {
  return {
    // State
    perfil: 'qualidade',
    viewId: 'dashboard',
    especialidadeId: 'visao_geral',
    unidadeSelId: 1,
    periodoFiltro: '6m',
    modalOpen: false,
    modalInd: null,
    toastShow: false, toastMsg: '', toastType: 'success',

    // CRUD State
    crudModalOpen: false,
    crudMode: 'add', // 'add' | 'edit'
    crudForm: { id:'', nome:'', formula:'', numeradorId:'', denominadorId:'', meta:'', metaLabel:'', polaridade:'maior_melhor', tipo:'taxa', categoria:'' },
    crudEditIndex: -1,
    confirmDeleteOpen: false,
    confirmDeleteIndex: -1,
    campoModalOpen: false,
    campoForm: { id:'', nome:'', grupo:'' },
    formulaLibOpen: false,
    formulaLibSearch: '',
    formulaLibTab: 'biblioteca', // 'biblioteca' | 'existentes'
    mesAlimentar: (() => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`; })(),
    diaInicio: 1,
    diaFim: new Date().getDate(),
    dadosGrid: {},
    grupoExpandido: null,
    indicadoresCalc: [],
    _mockCache: {},
    _charts: {},

    // Data
    UNIDADES: [
      {id:1,nome:'Hospital Universitário Presidente Dutra',tipo:'Hospital',municipio:'São Luís'},
      {id:2,nome:'Hospital Dr. Carlos Macieira',tipo:'Hospital',municipio:'São Luís'},
      {id:3,nome:'Hospital da Criança',tipo:'Hospital',municipio:'São Luís'},
      {id:4,nome:'Hospital Djalma Marques (Socorrão I)',tipo:'Hospital',municipio:'São Luís'},
      {id:5,nome:'Hospital e Clínica Ortopédica (Socorrão II)',tipo:'Hospital',municipio:'São Luís'},
      {id:6,nome:'Hospital de Referência de Urgência e Emergência',tipo:'Hospital',municipio:'São Luís'},
      {id:7,nome:'Hospital Genésio Rêgo',tipo:'Hospital',municipio:'São Luís'},
      {id:8,nome:'Hospital Nina Rodrigues',tipo:'Hospital',municipio:'São Luís'},
      {id:9,nome:'Hospital Aquiles Lisboa',tipo:'Hospital',municipio:'São Luís'},
      {id:10,nome:'Maternidade de Alta Complexidade do Maranhão',tipo:'Hospital',municipio:'São Luís'},
      {id:11,nome:'Hospital do Servidor Público Estadual',tipo:'Hospital',municipio:'São Luís'},
      {id:12,nome:'Hospital São Luís',tipo:'Hospital',municipio:'São Luís'},
      {id:13,nome:'Hospital Regional de Caxias',tipo:'Hospital',municipio:'Caxias'},
      {id:14,nome:'Hospital Regional de Imperatriz',tipo:'Hospital',municipio:'Imperatriz'},
      {id:15,nome:'Hospital Macrorregional de Coroatá',tipo:'Hospital',municipio:'Coroatá'},
      {id:16,nome:'Hospital Regional Materno Infantil de Imperatriz',tipo:'Hospital',municipio:'Imperatriz'},
      {id:17,nome:'Hospital Municipal de Governador Nunes Freire',tipo:'Hospital',municipio:'Gov. Nunes Freire'},
      {id:18,nome:'Hospital Municipal de Godofredo Viana',tipo:'Hospital',municipio:'Godofredo Viana'},
      {id:19,nome:'Hospital Municipal de Carutapera',tipo:'Hospital',municipio:'Carutapera'},
      {id:20,nome:'Hospital Municipal de Cândido Mendes',tipo:'Hospital',municipio:'Cândido Mendes'},
      {id:21,nome:'Hospital Municipal de Turiaçu',tipo:'Hospital',municipio:'Turiaçu'},
      {id:22,nome:'Hospital Municipal de Bacabal',tipo:'Hospital',municipio:'Bacabal'},
      {id:23,nome:'Hospital Municipal de Santa Luzia',tipo:'Hospital',municipio:'Santa Luzia'},
      {id:24,nome:'Hospital Municipal de Barra do Corda',tipo:'Hospital',municipio:'Barra do Corda'},
      {id:25,nome:'Hospital Municipal de Presidente Dutra',tipo:'Hospital',municipio:'Presidente Dutra'},
      {id:26,nome:'Hospital Municipal de Colinas',tipo:'Hospital',municipio:'Colinas'},
      {id:27,nome:'Hospital Municipal de Açailândia',tipo:'Hospital',municipio:'Açailândia'},
      {id:28,nome:'Hospital Municipal de Barreirinhas',tipo:'Hospital',municipio:'Barreirinhas'},
      {id:29,nome:'UPA Parque Vitória',tipo:'UPA',municipio:'São Luís'},
      {id:30,nome:'UPA Cidade Operária',tipo:'UPA',municipio:'São Luís'},
      {id:31,nome:'UPA Vila Luizão',tipo:'UPA',municipio:'São Luís'},
      {id:32,nome:'UPA Vinhais',tipo:'UPA',municipio:'São Luís'},
      {id:33,nome:'UPA Itaqui-Bacanga',tipo:'UPA',municipio:'São Luís'},
      {id:34,nome:'UPA Araçagy',tipo:'UPA',municipio:'São José de Ribamar'},
      {id:35,nome:'UPA Paço do Lumiar',tipo:'UPA',municipio:'Paço do Lumiar'},
      {id:36,nome:'UPA Timon',tipo:'UPA',municipio:'Timon'},
      {id:37,nome:'UPA Imperatriz',tipo:'UPA',municipio:'Imperatriz'},
      {id:38,nome:'UPA Codó',tipo:'UPA',municipio:'Codó'},
      {id:39,nome:'UPA Bacabal',tipo:'UPA',municipio:'Bacabal'},
    ],

    // Dynamic data from selected specialty
    get espAtual() {
      if (this.especialidadeId === 'visao_geral') return { nome: 'Visão Geral', descricao: 'Indicadores-chave de todas as áreas', tipo: 'geral', CAMPOS: [], INDICADORES: [] };
      return ESPECIALIDADES[this.especialidadeId] || ESPECIALIDADES.nutricao;
    },
    get CAMPOS() {
      if (this.especialidadeId === 'visao_geral') return [];
      const shared = (this.espAtual.camposCompartilhados || []).map(id => CAMPOS_COMPARTILHADOS.find(c => c.id === id)).filter(Boolean);
      return [...shared, ...(this.espAtual.CAMPOS || [])];
    },
    get INDICADORES() {
      if (this.especialidadeId === 'visao_geral') return this._indicadoresDestaque;
      return this.espAtual.INDICADORES || [];
    },
    get _indicadoresDestaque() {
      const result = [];
      Object.entries(ESPECIALIDADES).forEach(([key, esp]) => {
        (esp.INDICADORES || []).filter(i => i.destaque).forEach(ind => {
          result.push({ ...ind, _area: key, _areaNome: esp.nome, _areaTipo: esp.tipo });
        });
      });
      return result;
    },
    get _allIndicadoresDestaque() {
      return this._indicadoresDestaque;
    },

    // Area icons (small SVGs for sidebar)
    areaIcon(key) {
      const map = {
        nutricao: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>',
        fisioterapia: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></svg>',
        psicologia: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2a3 3 0 00-3 3v4a3 3 0 006 0V5a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
        servico_social: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>',
        farmacia: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
        nsp: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        nhve: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
        ccih: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
        nir: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
      };
      return map[key] || '';
    },

    especialidadesFiltradas(...tipos) {
      return Object.entries(ESPECIALIDADES).filter(([_, e]) => tipos.includes(e.tipo));
    },

    selectEspecialidade(key) {
      this.especialidadeId = key;
      this._mockCache = {};
      this.dadosGrid = {};
      this.indicadoresCalc = [];
      this.grupoExpandido = null;
      if (key === 'visao_geral') {
        this.viewId = 'dashboard';
      }
      this.recalcIndicadores();
      if (this.viewId === 'dashboard') {
        this.$nextTick(() => this.renderDashboardCharts());
      }
    },

    // Icons
    icons: {
      dashboard: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
      input: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4z"/></svg>',
      config: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>',
      chart: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
      eye: '<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
      chevDown(c='currentColor') { return `<svg class="w-4 h-4" fill="none" stroke="${c}" stroke-width="2" viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>`; },
      chevRight(c='currentColor') { return `<svg class="w-4 h-4" fill="none" stroke="${c}" stroke-width="2" viewBox="0 0 24 24"><polyline points="9 6 15 12 9 18"/></svg>`; },
      arrowUpSm(c) { return `<svg class="w-3.5 h-3.5" fill="none" stroke="${c}" stroke-width="2" viewBox="0 0 24 24"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`; },
      arrowDownSm(c) { return `<svg class="w-3.5 h-3.5" fill="none" stroke="${c}" stroke-width="2" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></svg>`; },
    },

    iconColored(name, color) {
      const map = {
        calendar: `<svg class="w-4 h-4" fill="none" stroke="${color}" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
        chart: `<svg class="w-4 h-4" fill="none" stroke="${color}" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
        target: `<svg class="w-4 h-4" fill="none" stroke="${color}" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
        hospital: `<svg class="w-4 h-4" fill="none" stroke="${color}" stroke-width="2" viewBox="0 0 24 24"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/></svg>`,
        input: `<svg class="w-4 h-4" fill="none" stroke="${color}" stroke-width="2" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 013 3L7 19l-4 1 1-4z"/></svg>`,
        info: `<svg class="w-4 h-4" fill="none" stroke="${color}" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
        clock: `<svg class="w-4 h-4" fill="none" stroke="${color}" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
      };
      return map[name] || '';
    },

    // Computed
    get unidadeSel() { return this.UNIDADES.find(u=>u.id===this.unidadeSelId) || this.UNIDADES[0]; },
    get menuItems() {
      if (this.especialidadeId === 'visao_geral') return [{id:'dashboard',icon:'dashboard',label:'Visão Geral'}];
      return this.perfil==='qualidade'
        ? [{id:'dashboard',icon:'dashboard',label:'Dashboard'},{id:'indicadores',icon:'chart',label:'Indicadores'},{id:'configurar',icon:'config',label:'Configurar'}]
        : [{id:'alimentar',icon:'input',label:'Alimentar Dados'},{id:'dashboard',icon:'eye',label:'Meus Resultados'}];
    },
    get gruposCampos() {
      const g = {};
      this.CAMPOS.forEach(c => { if (!g[c.grupo]) g[c.grupo]=[]; g[c.grupo].push(c); });
      return g;
    },
    get diasNoMes() { const [y,m]=this.mesAlimentar.split('-').map(Number); return new Date(y,m,0).getDate(); },
    get diasNoMesArr() { return Array.from({length:this.diasNoMes},(_,i)=>i+1); },
    get diasSelecionados() { const d=[]; for(let i=this.diaInicio;i<=this.diaFim;i++) d.push(i); return d; },
    get nomeMes() { const [y,m]=this.mesAlimentar.split('-').map(Number); return new Date(y,m-1).toLocaleDateString('pt-BR',{month:'long',year:'numeric'}); },
    get preenchidos() { return Object.values(this.dadosGrid).filter(v=>v&&v!==''&&v!=='0').length; },
    get totalCells() { return this.CAMPOS.length * this.diasSelecionados.length; },
    get temDados() { return Object.values(this.dadosGrid).some(v=>v&&parseFloat(v)>0); },
    get dashMetas() {
      const comMeta = this.INDICADORES.filter(i=>i.meta!==null);
      const acima = comMeta.filter(i=> { const v=this.mockVal(i); return i.polaridade==='menor_melhor'?v<=i.meta:v>=i.meta; }).length;
      return { acima, abaixo: comMeta.length-acima };
    },
    dashUniIndSel: 0,
    get dashStatsQualidade() {
      const comMeta = this.INDICADORES.filter(i=>i.meta!==null).length;
      return [
        {label:'Indicadores Ativos',value:this.INDICADORES.length,icon:'chart',color:'#2D5BFF'},
        {label:'Dentro da Meta',value:this.dashMetas.acima,suffix:'/'+comMeta,icon:'target',color:'#0DAA6D',trend:5.2,trendLabel:'vs mês anterior'},
        {label:'Unidades Monitoradas',value:this.UNIDADES.length,icon:'hospital',color:'#E5930B'},
        {label:'Taxa Média Geral',value:this._mediaGeral,suffix:'%',icon:'chart',color:'#2D5BFF',trend:2.1,trendLabel:'vs mês anterior'},
      ];
    },
    get dashStatsUnidade() {
      const comMeta = this.INDICADORES.filter(i=>i.meta!==null);
      const acima = comMeta.filter(i=> { const v=this.mockVal(i); return i.polaridade==='menor_melhor'?v<=i.meta:v>=i.meta; }).length;
      const pctMeta = comMeta.length>0 ? Math.round((acima/comMeta.length)*100) : 0;
      const corPct = pctMeta>=80?'#0DAA6D':pctMeta>=50?'#E5930B':'#E5453B';
      return [
        {label:'Metas Atingidas',value:acima,suffix:'/'+comMeta.length,icon:'target',color:'#0DAA6D',valueColor:'#1A1D2B',sub:'de '+comMeta.length+' indicadores com meta'},
        {label:'Conformidade Geral',value:pctMeta+'%',icon:'chart',color:corPct,valueColor:corPct,sub:pctMeta>=80?'Bom desempenho':'Necessita atenção'},
        {label:'Indicador Destaque',value:this._melhorIndicador.valor,suffix:'%',icon:'target',color:'#0DAA6D',valueColor:'#0DAA6D',sub:this._melhorIndicador.nome},
        {label:'Maior Oportunidade',value:this._piorIndicador.valor,suffix:'%',icon:'hospital',color:'#E5453B',valueColor:'#E5453B',sub:this._piorIndicador.nome},
      ];
    },
    get _mediaGeral() {
      if(this.INDICADORES.length===0) return 0;
      return +(this.INDICADORES.reduce((s,i)=>s+this.mockVal(i),0)/this.INDICADORES.length).toFixed(1);
    },
    get _melhorIndicador() {
      const comMeta = this.INDICADORES.filter(i=>i.meta!==null);
      if(comMeta.length===0) return {nome:'—',valor:0};
      let best=comMeta[0], bestGap=-Infinity;
      comMeta.forEach(i=>{
        const v=this.mockVal(i), gap=i.polaridade==='menor_melhor'?i.meta-v:v-i.meta;
        if(gap>bestGap){bestGap=gap;best=i;}
      });
      return {nome:best.nome.substring(0,30),valor:this.mockVal(best)};
    },
    get _piorIndicador() {
      const comMeta = this.INDICADORES.filter(i=>i.meta!==null);
      if(comMeta.length===0) return {nome:'—',valor:0};
      let worst=comMeta[0], worstGap=Infinity;
      comMeta.forEach(i=>{
        const v=this.mockVal(i), gap=i.polaridade==='menor_melhor'?i.meta-v:v-i.meta;
        if(gap<worstGap){worstGap=gap;worst=i;}
      });
      return {nome:worst.nome.substring(0,30),valor:this.mockVal(worst)};
    },
    get indAbaixoMeta() {
      return this.INDICADORES.filter(i=>i.meta!==null).filter(i=>{
        const v=this.mockVal(i);
        return !(i.polaridade==='menor_melhor'?v<=i.meta:v>=i.meta);
      }).sort((a,b)=>{
        const gA=a.polaridade==='menor_melhor'?this.mockVal(a)-a.meta:a.meta-this.mockVal(a);
        const gB=b.polaridade==='menor_melhor'?this.mockVal(b)-b.meta:b.meta-this.mockVal(b);
        return gB-gA;
      });
    },
    get indAcimaMeta() {
      return this.INDICADORES.filter(i=>i.meta!==null).filter(i=>{
        const v=this.mockVal(i);
        return i.polaridade==='menor_melhor'?v<=i.meta:v>=i.meta;
      });
    },
    indGapMeta(ind) {
      const v=this.mockVal(ind);
      const gap=ind.polaridade==='menor_melhor'?v-ind.meta:v-ind.meta;
      return (gap>=0?'+':'')+gap.toFixed(1)+'%';
    },

    // Visão Geral computeds
    get _resumoAreas() {
      const cores = { especialidade:'#2D5BFF', nucleo:'#E5930B', comissao:'#9333EA' };
      const tipoLabels = { especialidade:'Especialidade', nucleo:'Núcleo', comissao:'Comissão' };
      return Object.entries(ESPECIALIDADES).map(([key, esp]) => {
        const inds = esp.INDICADORES || [];
        const comMeta = inds.filter(i=>i.meta!==null);
        const acima = comMeta.filter(i=>{ const v=this.mockVal(i); return i.polaridade==='menor_melhor'?v<=i.meta:v>=i.meta; }).length;
        const pct = comMeta.length>0 ? Math.round((acima/comMeta.length)*100) : 0;
        return {
          key, nome: esp.nome, tipo: esp.tipo, tipoLabel: tipoLabels[esp.tipo]||esp.tipo,
          cor: cores[esp.tipo]||'#2D5BFF', totalInd: inds.length,
          metasAtingidas: acima, metasTotal: comMeta.length,
          pctMeta: pct, corBarra: pct>=80?'#0DAA6D':pct>=50?'#E5930B':'#E5453B'
        };
      });
    },
    get _destaqueAgrupado() {
      const map = {};
      this._indicadoresDestaque.forEach(ind => {
        if(!map[ind._area]) map[ind._area] = { key:ind._area, nome:ind._areaNome, tipo:ind._areaTipo==='especialidade'?'Especialidade':ind._areaTipo==='nucleo'?'Núcleo':'Comissão', indicadores:[] };
        map[ind._area].indicadores.push(ind);
      });
      return Object.values(map);
    },
    get _visaoMetasGeral() {
      const all = [];
      Object.values(ESPECIALIDADES).forEach(esp => { (esp.INDICADORES||[]).forEach(i=>all.push(i)); });
      const comMeta = all.filter(i=>i.meta!==null);
      const acima = comMeta.filter(i=>{ const v=this.mockVal(i); return i.polaridade==='menor_melhor'?v<=i.meta:v>=i.meta; }).length;
      return { acima, abaixo: comMeta.length-acima };
    },

    get modalStatusColor() {
      if (!this.modalInd) return '#9CA0B8';
      const v=this.mockVal(this.modalInd); const m=this.modalInd.meta;
      if (m===null) return '#2D5BFF';
      const ok = this.modalInd.polaridade==='menor_melhor' ? v<=m : v>=m;
      return ok ? '#0DAA6D' : '#E5453B';
    },
    get modalStatusBg() {
      if (!this.modalInd) return '#F0F2F8';
      const c = this.modalStatusColor;
      return c==='#0DAA6D'?'#ECFDF5':c==='#E5453B'?'#FEF2F2':'#EEF2FF';
    },
    get modalStatusText() {
      if (!this.modalInd) return '';
      if (this.modalInd.meta===null) return 'Informativo';
      const v=this.mockVal(this.modalInd); const m=this.modalInd.meta;
      const ok = this.modalInd.polaridade==='menor_melhor' ? v<=m : v>=m;
      return ok ? 'Meta Atingida' : 'Abaixo da Meta';
    },
    get modalConfig() {
      if (!this.modalInd) return [];
      const ind=this.modalInd;
      return [
        ['Numerador', this.CAMPOS.find(c=>c.id===ind.numeradorId)?.nome||'–'],
        ['Denominador', ind.denominadorId ? (this.CAMPOS.find(c=>c.id===ind.denominadorId)?.nome||'–') : 'N/A (média)'],
        ['Polaridade', ind.polaridade==='menor_melhor'?'Menor é melhor':ind.polaridade==='maior_melhor'?'Maior é melhor':'Informativo'],
        ['Categoria', ind.categoria],
      ];
    },

    // Methods
    switchPerfil(p) {
      this.perfil=p;
      this.viewId = p==='qualidade' ? 'dashboard' : 'alimentar';
    },

    mockVal(ind) {
      if (!ind) return 0;
      const cacheKey = this.especialidadeId + ':' + ind.id;
      if (!this._mockCache[cacheKey]) {
        const base = ind.meta ?? 50;
        this._mockCache[cacheKey] = +(base*(0.6+Math.random()*0.6)).toFixed(1);
        if (this._mockCache[cacheKey] > 100) this._mockCache[cacheKey] = +(95+Math.random()*5).toFixed(1);
      }
      return this._mockCache[cacheKey];
    },

    metaStatus(ind) {
      if (ind.meta===null) return {text:'Info',class:'bg-surface-alt text-txt-sec'};
      const v = this.mockVal(ind);
      const ok = ind.polaridade==='menor_melhor' ? v<=ind.meta : v>=ind.meta;
      return ok ? {text:'Atingida',class:'bg-ok-light text-ok'} : {text:'Abaixo',class:'bg-err-light text-err'};
    },

    totalCampo(campo) {
      return this.diasSelecionados.reduce((s,d)=>s+(parseFloat(this.dadosGrid[campo.id+':'+d])||0),0);
    },
    mediaCampo(campo) {
      const vals = this.diasSelecionados.map(d=>parseFloat(this.dadosGrid[campo.id+':'+d])||0).filter(v=>v>0);
      return vals.length>0 ? vals.reduce((a,b)=>a+b,0)/vals.length : 0;
    },
    camposComDados(campos) {
      return campos.filter(c=>this.diasSelecionados.some(d=>this.dadosGrid[c.id+':'+d]&&this.dadosGrid[c.id+':'+d]!=='0')).length;
    },

    recalcIndicadores() {
      const totais = {};
      this.CAMPOS.forEach(c => {
        totais[c.id] = this.diasSelecionados.reduce((s,d)=>s+(parseFloat(this.dadosGrid[c.id+':'+d])||0),0);
      });
      this.indicadoresCalc = this.INDICADORES.map(ind => {
        let valor = null;
        if (ind.tipo==='media') {
          const vals = this.diasSelecionados.map(d=>parseFloat(this.dadosGrid[ind.numeradorId+':'+d]||0)).filter(v=>v>0);
          valor = vals.length>0 ? vals.reduce((a,b)=>a+b,0)/vals.length : null;
        } else {
          const num=totais[ind.numeradorId]||0, den=totais[ind.denominadorId]||0;
          valor = den>0 ? (num/den)*100 : null;
        }
        return {...ind, valorCalculado: valor!==null ? +valor.toFixed(1) : null};
      });
    },

    indCalcColor(ind) {
      if (ind.valorCalculado===null) return '#9CA0B8';
      if (ind.meta===null) return '#2D5BFF';
      const ok = ind.polaridade==='menor_melhor' ? ind.valorCalculado<=ind.meta : ind.valorCalculado>=ind.meta;
      return ok ? '#0DAA6D' : '#E5453B';
    },

    showToast(msg, type='success') {
      this.toastMsg=msg; this.toastType=type; this.toastShow=true;
      setTimeout(()=>this.toastShow=false, 3000);
    },

    openModal(ind) {
      this.modalInd=ind;
      this.modalOpen=true;
      this.$nextTick(()=>this.renderModalCharts());
    },

    // CRUD Computed
    get categoriasExistentes() {
      return [...new Set(this.INDICADORES.map(i=>i.categoria).filter(Boolean))];
    },

    // Formula Library Data
    get formulaLibCategorias() {
      return [
        {
          nome: 'Taxas e Percentuais',
          formulas: [
            { id:'lib_taxa_percentual', nome:'Taxa percentual básica', formula:'(numerador / denominador) × 100', polaridade:'maior_melhor', metaLabel:'>= 80%', tipo:'taxa' },
            { id:'lib_taxa_cobertura', nome:'Taxa de cobertura', formula:'(atendidos / total_elegíveis) × 100', polaridade:'maior_melhor', metaLabel:'>= 90%', tipo:'taxa' },
            { id:'lib_taxa_conformidade', nome:'Taxa de conformidade / adesão', formula:'(conformes / avaliados) × 100', polaridade:'maior_melhor', metaLabel:'>= 95%', tipo:'taxa' },
            { id:'lib_taxa_incidencia', nome:'Taxa de incidência de evento', formula:'(eventos / expostos) × 100', polaridade:'menor_melhor', metaLabel:'<= 5%', tipo:'taxa' },
            { id:'lib_prevalencia', nome:'Prevalência', formula:'(casos_existentes / população) × 100', polaridade:'informativo', metaLabel:'SEM META', tipo:'taxa' },
          ]
        },
        {
          nome: 'Densidades (por 1.000)',
          formulas: [
            { id:'lib_densidade_incidencia', nome:'Densidade de incidência', formula:'(eventos / pacientes_dia) × 1000', polaridade:'menor_melhor', metaLabel:'<= 5 por mil', tipo:'taxa' },
            { id:'lib_densidade_infeccao', nome:'Densidade de infecção associada a dispositivo', formula:'(infecções / dispositivo_dia) × 1000', polaridade:'menor_melhor', metaLabel:'<= 5 por mil', tipo:'taxa' },
            { id:'lib_densidade_quedas', nome:'Densidade de quedas', formula:'(quedas / pacientes_dia) × 1000', polaridade:'menor_melhor', metaLabel:'<= 1.5 por mil', tipo:'taxa' },
          ]
        },
        {
          nome: 'Médias e Índices',
          formulas: [
            { id:'lib_media_simples', nome:'Média simples (dias, horas, etc)', formula:'soma_valores / contagem_registros', polaridade:'menor_melhor', metaLabel:'<= 7', tipo:'divisao_simples' },
            { id:'lib_media_diaria', nome:'Média diária ponderada', formula:'Média dos valores diários com valor > 0', polaridade:'maior_melhor', metaLabel:'>= 80%', tipo:'media' },
            { id:'lib_indice_giro', nome:'Índice de giro/renovação', formula:'saídas / capacidade', polaridade:'maior_melhor', metaLabel:'>= 4', tipo:'divisao_simples' },
            { id:'lib_taxa_ocupacao', nome:'Taxa de ocupação', formula:'(leitos_ocupados / leitos_operacionais) × 100', polaridade:'menor_melhor', metaLabel:'<= 85%', tipo:'taxa' },
          ]
        },
        {
          nome: 'Segurança e Qualidade',
          formulas: [
            { id:'lib_taxa_notificacao', nome:'Taxa de notificação', formula:'(notificados / detectados) × 100', polaridade:'maior_melhor', metaLabel:'100%', tipo:'taxa' },
            { id:'lib_taxa_investigacao', nome:'Taxa de investigação de eventos', formula:'(investigados / notificados) × 100', polaridade:'maior_melhor', metaLabel:'100%', tipo:'taxa' },
            { id:'lib_taxa_erro', nome:'Taxa de erro', formula:'(erros / oportunidades) × 100', polaridade:'menor_melhor', metaLabel:'<= 1%', tipo:'taxa' },
            { id:'lib_taxa_resolucao', nome:'Taxa de resolutividade', formula:'(resolvidos / identificados) × 100', polaridade:'maior_melhor', metaLabel:'>= 90%', tipo:'taxa' },
            { id:'lib_contagem_eventos', nome:'Contagem de eventos (absoluto)', formula:'Contagem de campo_eventos', polaridade:'informativo', metaLabel:'SEM META', tipo:'media' },
          ]
        },
        {
          nome: 'Tempo e Oportunidade',
          formulas: [
            { id:'lib_oportunidade', nome:'Taxa de oportunidade (dentro do prazo)', formula:'(realizados_no_prazo / total_realizados) × 100', polaridade:'maior_melhor', metaLabel:'>= 80%', tipo:'taxa' },
            { id:'lib_tempo_medio', nome:'Tempo médio de espera', formula:'soma_horas_espera / total_pacientes', polaridade:'menor_melhor', metaLabel:'<= 6h', tipo:'divisao_simples' },
            { id:'lib_triagem_admissao', nome:'Taxa de triagem na admissão (até 48h)', formula:'(triados_48h / admitidos) × 100', polaridade:'maior_melhor', metaLabel:'100%', tipo:'taxa' },
          ]
        },
      ];
    },

    // CRUD Methods
    openCrudModal(mode, idx) {
      this.crudMode = mode;
      if (mode === 'edit' && idx >= 0) {
        const ind = this.INDICADORES[idx];
        this.crudEditIndex = idx;
        this.crudForm = {
          id: ind.id,
          nome: ind.nome,
          formula: ind.formula,
          numeradorId: ind.numeradorId || '',
          denominadorId: ind.denominadorId || '',
          meta: ind.meta !== null ? String(ind.meta) : '',
          metaLabel: ind.metaLabel || '',
          polaridade: ind.polaridade || 'maior_melhor',
          tipo: ind.tipo || 'taxa',
          categoria: ind.categoria || '',
        };
      } else {
        this.crudEditIndex = -1;
        this.crudForm = { id:'', nome:'', formula:'', numeradorId:'', denominadorId:'', meta:'', metaLabel:'', polaridade:'maior_melhor', tipo:'taxa', categoria:'' };
      }
      this.crudModalOpen = true;
    },

    saveCrudIndicador() {
      if (!this.crudForm.nome || !this.crudForm.numeradorId) return;
      const metaVal = this.crudForm.meta === '' || this.crudForm.metaLabel === 'SEM META' ? null : parseFloat(this.crudForm.meta);
      const metaLabel = this.crudForm.metaLabel || (metaVal !== null ? String(metaVal) + '%' : 'SEM META');
      const newInd = {
        id: this.crudForm.id || (this.especialidadeId + '_ind_' + Date.now()),
        nome: this.crudForm.nome,
        formula: this.crudForm.formula,
        numeradorId: this.crudForm.numeradorId,
        denominadorId: this.crudForm.denominadorId || null,
        meta: metaVal,
        metaLabel: metaLabel,
        polaridade: this.crudForm.polaridade,
        categoria: this.crudForm.categoria,
      };
      if (this.crudForm.tipo && this.crudForm.tipo !== 'taxa') {
        newInd.tipo = this.crudForm.tipo;
      }
      if (this.crudMode === 'edit' && this.crudEditIndex >= 0) {
        this.espAtual.INDICADORES.splice(this.crudEditIndex, 1, newInd);
        this.showToast('Indicador atualizado: ' + newInd.nome);
      } else {
        this.espAtual.INDICADORES.push(newInd);
        this.showToast('Indicador adicionado: ' + newInd.nome);
      }
      this._mockCache = {};
      this.recalcIndicadores();
      this.crudModalOpen = false;
    },

    deleteIndicador() {
      if (this.confirmDeleteIndex >= 0 && this.confirmDeleteIndex < this.INDICADORES.length) {
        const nome = this.INDICADORES[this.confirmDeleteIndex].nome;
        this.espAtual.INDICADORES.splice(this.confirmDeleteIndex, 1);
        this._mockCache = {};
        this.recalcIndicadores();
        this.showToast('Indicador removido: ' + nome, 'info');
      }
      this.confirmDeleteOpen = false;
      this.confirmDeleteIndex = -1;
    },

    toggleDestaque(idx) {
      if (idx >= 0 && idx < this.INDICADORES.length) {
        const ind = this.espAtual.INDICADORES[idx];
        ind.destaque = !ind.destaque;
        this.showToast(ind.destaque ? 'Adicionado à Visão Geral: ' + ind.nome : 'Removido da Visão Geral: ' + ind.nome, 'info');
      }
    },

    openCampoModal() {
      this.campoForm = { id:'', nome:'', grupo:'' };
      this.campoModalOpen = true;
    },

    saveCampo() {
      if (!this.campoForm.id || !this.campoForm.nome || !this.campoForm.grupo) return;
      if (this.CAMPOS.find(c => c.id === this.campoForm.id)) {
        this.showToast('ID de campo já existe!', 'error');
        return;
      }
      this.espAtual.CAMPOS.push({ id: this.campoForm.id, nome: this.campoForm.nome, grupo: this.campoForm.grupo });
      this.showToast('Campo adicionado: ' + this.campoForm.nome);
      this.campoModalOpen = false;
    },

    removeCampo(campoId) {
      const usedByInd = this.INDICADORES.find(i => i.numeradorId === campoId || i.denominadorId === campoId);
      if (usedByInd) {
        this.showToast('Campo usado pelo indicador "' + usedByInd.nome + '". Remova o indicador primeiro.', 'error');
        return;
      }
      const idx = this.espAtual.CAMPOS.findIndex(c => c.id === campoId);
      if (idx >= 0) {
        const nome = this.espAtual.CAMPOS[idx].nome;
        this.espAtual.CAMPOS.splice(idx, 1);
        this.showToast('Campo removido: ' + nome, 'info');
      }
    },

    useFormulaFromLib(f) {
      this.formulaLibOpen = false;
      if (!this.crudModalOpen) {
        this.openCrudModal('add');
      }
      this.$nextTick(() => {
        this.crudForm.nome = f.nome;
        this.crudForm.formula = f.formula;
        this.crudForm.polaridade = f.polaridade;
        this.crudForm.metaLabel = f.metaLabel;
        this.crudForm.tipo = f.tipo || 'taxa';
        const metaMatch = f.metaLabel.match(/[\d.]+/);
        this.crudForm.meta = metaMatch ? metaMatch[0] : '';
      });
    },

    useExistingFormula(ind) {
      this.formulaLibOpen = false;
      if (!this.crudModalOpen) {
        this.openCrudModal('add');
      }
      this.$nextTick(() => {
        this.crudForm.nome = ind.nome;
        this.crudForm.formula = ind.formula;
        this.crudForm.polaridade = ind.polaridade;
        this.crudForm.metaLabel = ind.metaLabel;
        this.crudForm.tipo = ind.tipo || 'taxa';
        this.crudForm.categoria = ind.categoria;
        this.crudForm.meta = ind.meta !== null ? String(ind.meta) : '';
      });
    },

    // Charts
    _genHist(ind) {
      const meses=['Out','Nov','Dez','Jan','Fev','Mar'];
      const base=ind.meta??50;
      return meses.map(m=>({mes:m, valor:Math.min(+(base*(0.6+Math.random()*0.6)).toFixed(1),100), meta:ind.meta}));
    },
    _genUnidades(ind) {
      const base=ind.meta??50;
      const sample=this.UNIDADES.sort(()=>0.5-Math.random()).slice(0,10);
      return sample.map(u=>({sig:u.nome.replace(/^(Hospital|Maternidade|UPA)\s+(Municipal\s+de\s+|Regional\s+de\s+|de\s+Referência.*|Macrorregional\s+de\s+|de\s+Alta.*|e\s+Clínica.*)?/i,'').substring(0,15), valor:+(base*(0.6+Math.random()*0.55)).toFixed(1)}));
    },
    _destroyChart(key) { if(this._charts[key]) { this._charts[key].destroy(); delete this._charts[key]; }},

    renderDashboardCharts() {
      this.$nextTick(()=>{
        // Visão Geral charts
        if (this.especialidadeId === 'visao_geral') {
          this._renderVisaoGeralCharts();
          return;
        }

        if (this.INDICADORES.length === 0) return;

        if (this.perfil === 'qualidade') {
          const ind0 = this.INDICADORES[0];
          // Evolucao
          const d1=this._genHist(ind0);
          this._destroyChart('evo');
          if(this.$refs.chartEvolucao) {
            this._charts.evo = new Chart(this.$refs.chartEvolucao, {
              type:'line', data:{
                labels:d1.map(d=>d.mes),
                datasets:[
                  {label:'Resultado %',data:d1.map(d=>d.valor),borderColor:'#2D5BFF',backgroundColor:'rgba(45,91,255,0.08)',fill:true,tension:0.4,borderWidth:2.5,pointRadius:3,pointBackgroundColor:'#2D5BFF'},
                  {label:'Meta',data:d1.map(d=>d.meta),borderColor:'#E5453B',borderDash:[6,4],borderWidth:1.5,pointRadius:0,fill:false},
                ]
              }, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{min:0,max:110,grid:{color:'#ECEEF5'}}}}
            });
          }
          // Pie
          this._destroyChart('pie');
          if(this.$refs.chartPie) {
            this._charts.pie = new Chart(this.$refs.chartPie, {
              type:'doughnut', data:{
                labels:['Atingida','Pendente'],
                datasets:[{data:[this.dashMetas.acima,this.dashMetas.abaixo],backgroundColor:['#0DAA6D','#E5453B'],borderWidth:0,spacing:4}]
              }, options:{responsive:true,maintainAspectRatio:false,cutout:'68%',plugins:{legend:{display:false}}}
            });
          }
          // Comparativo
          const d3=this._genUnidades(ind0);
          this._destroyChart('comp');
          if(this.$refs.chartComparativo) {
            const meta0 = ind0.meta;
            this._charts.comp = new Chart(this.$refs.chartComparativo, {
              type:'bar', data:{
                labels:d3.map(d=>d.sig),
                datasets:[{label:'Resultado %',data:d3.map(d=>d.valor),backgroundColor:d3.map(d=>{
                  if(meta0===null) return '#2D5BFF';
                  return (ind0.polaridade==='menor_melhor'?d.valor<=meta0:d.valor>=meta0)?'#0DAA6D':'#E5453B';
                }),borderRadius:6,barThickness:32}]
              }, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{min:0,max:110,grid:{color:'#ECEEF5'}}}}
            });
          }
        } else {
          // UNIDADE dashboard charts
          const selIdx = parseInt(this.dashUniIndSel)||0;
          const indSel = this.INDICADORES[selIdx] || this.INDICADORES[0];

          // Evolucao for selected indicator
          const d1=this._genHist(indSel);
          this._destroyChart('evo');
          if(this.$refs.chartEvolucao) {
            const datasets = [
              {label:'Resultado %',data:d1.map(d=>d.valor),borderColor:'#2D5BFF',backgroundColor:'rgba(45,91,255,0.08)',fill:true,tension:0.4,borderWidth:2.5,pointRadius:4,pointBackgroundColor:'#2D5BFF',pointBorderColor:'#fff',pointBorderWidth:2},
            ];
            if(indSel.meta!==null) datasets.push({label:'Meta',data:d1.map(d=>d.meta),borderColor:'#E5453B',borderDash:[6,4],borderWidth:1.5,pointRadius:0,fill:false});
            this._charts.evo = new Chart(this.$refs.chartEvolucao, {
              type:'line', data:{labels:d1.map(d=>d.mes),datasets},
              options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{min:0,max:110,grid:{color:'#ECEEF5'}}}}
            });
          }

          // Radar chart — all indicators with meta
          this._destroyChart('radar');
          if(this.$refs.chartRadar) {
            const comMeta = this.INDICADORES.filter(i=>i.meta!==null);
            const labels = comMeta.map(i=>i.nome.length>25?i.nome.substring(0,25)+'…':i.nome);
            const valores = comMeta.map(i=>this.mockVal(i));
            const metas = comMeta.map(i=>i.meta);
            this._charts.radar = new Chart(this.$refs.chartRadar, {
              type:'radar', data:{
                labels,
                datasets:[
                  {label:'Resultado',data:valores,borderColor:'#2D5BFF',backgroundColor:'rgba(45,91,255,0.15)',borderWidth:2,pointBackgroundColor:'#2D5BFF',pointRadius:3},
                  {label:'Meta',data:metas,borderColor:'#E5453B',backgroundColor:'rgba(229,69,59,0.05)',borderWidth:1.5,borderDash:[4,3],pointRadius:0},
                ]
              }, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{usePointStyle:true,padding:12,font:{size:11}}}},scales:{r:{min:0,max:110,ticks:{stepSize:25,font:{size:9}},pointLabels:{font:{size:10}},grid:{color:'#ECEEF5'}}}}
            });
          }
        }
      });
    },

    _renderVisaoGeralCharts() {
      const areas = this._resumoAreas;
      // Bar chart: conformidade por área
      this._destroyChart('vBar');
      if(this.$refs.chartVisaoBar) {
        const labels = areas.map(a=>a.nome.replace(/^(NSP|NHVE|CCIH|NIR)\s*-\s*/,'').substring(0,20));
        this._charts.vBar = new Chart(this.$refs.chartVisaoBar, {
          type:'bar', data:{
            labels,
            datasets:[{label:'Conformidade %',data:areas.map(a=>a.pctMeta),backgroundColor:areas.map(a=>a.corBarra),borderRadius:6,barThickness:28}]
          }, options:{responsive:true,maintainAspectRatio:false,indexAxis:'y',plugins:{legend:{display:false}},scales:{x:{min:0,max:100,grid:{color:'#ECEEF5'}},y:{grid:{display:false}}}}
        });
      }
      // Pie chart: metas geral
      this._destroyChart('vPie');
      if(this.$refs.chartVisaoPie) {
        const m = this._visaoMetasGeral;
        this._charts.vPie = new Chart(this.$refs.chartVisaoPie, {
          type:'doughnut', data:{
            labels:['Atingida','Pendente'],
            datasets:[{data:[m.acima,m.abaixo],backgroundColor:['#0DAA6D','#E5453B'],borderWidth:0,spacing:4}]
          }, options:{responsive:true,maintainAspectRatio:false,cutout:'68%',plugins:{legend:{display:false}}}
        });
      }
    },

    renderModalCharts() {
      if(!this.modalInd) return;
      const ind=this.modalInd;
      // Evolution
      const d1=this._genHist(ind);
      this._destroyChart('mEvo');
      if(this.$refs.chartModalEvolucao) {
        const datasets = [{label:'Resultado %',data:d1.map(d=>d.valor),borderColor:'#2D5BFF',backgroundColor:'rgba(45,91,255,0.08)',fill:true,tension:0.4,borderWidth:2,pointRadius:3,pointBackgroundColor:'#2D5BFF'}];
        if(ind.meta!==null) datasets.push({label:'Meta',data:d1.map(d=>d.meta),borderColor:'#E5453B',borderDash:[5,3],borderWidth:1.5,pointRadius:0,fill:false});
        this._charts.mEvo = new Chart(this.$refs.chartModalEvolucao, {
          type:'line', data:{labels:d1.map(d=>d.mes),datasets},
          options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{min:0,max:110,grid:{color:'#ECEEF5'}}}}
        });
      }
      // Bar
      const d2=this._genUnidades(ind);
      this._destroyChart('mBar');
      if(this.$refs.chartModalBar) {
        this._charts.mBar = new Chart(this.$refs.chartModalBar, {
          type:'bar', data:{
            labels:d2.map(d=>d.sig),
            datasets:[{label:'Resultado %',data:d2.map(d=>d.valor),
              backgroundColor:d2.map(d=>{
                if(ind.meta===null) return '#2D5BFF';
                return (ind.polaridade==='menor_melhor'?d.valor<=ind.meta:d.valor>=ind.meta)?'#0DAA6D':'#E5453B';
              }),borderRadius:4,barThickness:28}]
          }, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{min:0,max:110,grid:{color:'#ECEEF5'}}}}
        });
      }
    },

    // Init
    init() {
      this.recalcIndicadores();
      this.$watch('viewId', (v) => {
        if(v==='dashboard') this.$nextTick(()=>this.renderDashboardCharts());
      });
      this.$watch('perfil', () => {
        if(this.viewId==='dashboard') this.$nextTick(()=>this.renderDashboardCharts());
      });
      this.$watch('dashUniIndSel', () => {
        if(this.viewId==='dashboard' && this.perfil==='unidade') this.renderDashboardCharts();
      });
      this.$watch('modalOpen', (v) => {
        if(v) this.$nextTick(()=>this.renderModalCharts());
      });
      this.$nextTick(()=>{
        if(this.viewId==='dashboard') this.renderDashboardCharts();
      });
    },
  };
}
