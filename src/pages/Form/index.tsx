import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from 'recharts';

function Forms() {
  const [selectedPop, setSelectedPop] = useState('');
  const [selectedForm, setSelectedForm] = useState('');
  const [chartType, setChartType] = useState('bar');

  // Mapeamento de meses
  const monthMap = {
    'Janeiro': 'Jan',
    'Fevereiro': 'Fev',
    'Março': 'Mar',
    'Abril': 'Abr',
    'Maio': 'Mai',
    'Junho': 'Jun',
    'Julho': 'Jul',
    'Agosto': 'Ago',
    'Setembro': 'Set',
    'Outubro': 'Out',
  };

  // Formatação de data para PT-BR
  const formatDate = (dateStr: string): string => {
    if (!dateStr) return 'Data inválida';

    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return 'Data inválida';

    const day = date.getDate();
    const monthNames = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();

    return `${day} de ${month} de ${year}`;
  };

  
  // Dados variados para 10 POP
  const popData: Record<string, any> = {
    'POP01': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 3, Fevereiro: 2, Março: 1, Abril: 2, Maio: 3, Junho: 2, Julho: 1, Agosto: 2, Setembro: 3, Outubro: 1 },
        'Formulário 2': { Janeiro: 2, Fevereiro: 0, Março: 1, Abril: 2, Maio: 0, Junho: 1, Julho: 0, Agosto: 2, Setembro: 0, Outubro: 1 },
      },
      expectedForms: {
        'Formulário 1': 20,
        'Formulário 2': 9,
      },
      totalForms: 29,
      lastUpdate: '2025-10-08',
      barData: [
        { name: 'Jan', formulários: 5 },
        { name: 'Fev', formulários: 2 },
        { name: 'Mar', formulários: 2 },
        { name: 'Abr', formulários: 4 },
        { name: 'Mai', formulários: 3 },
        { name: 'Jun', formulários: 3 },
        { name: 'Jul', formulários: 1 },
        { name: 'Ago', formulários: 4 },
        { name: 'Set', formulários: 3 },
        { name: 'Out', formulários: 2 },
      ],
      pieData: [
        { name: 'Form. 1', value: 20 },
        { name: 'Form. 2', value: 9 },
      ],
    },
    'POP02': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 1, Fevereiro: 2, Março: 3, Abril: 1, Maio: 2, Junho: 3, Julho: 1, Agosto: 2, Setembro: 3, Outubro: 1 },
        'Formulário 2': { Janeiro: 0, Fevereiro: 2, Março: 0, Abril: 0, Maio: 2, Junho: 0, Julho: 0, Agosto: 2, Setembro: 0, Outubro: 0 },
      },
      expectedForms: {
        'Formulário 1': 19,
        'Formulário 2': 6,
      },
      totalForms: 25,
      lastUpdate: '2025-10-11',
      barData: [
        { name: 'Jan', formulários: 1 },
        { name: 'Fev', formulários: 4 },
        { name: 'Mar', formulários: 3 },
        { name: 'Abr', formulários: 1 },
        { name: 'Mai', formulários: 4 },
        { name: 'Jun', formulários: 3 },
        { name: 'Jul', formulários: 1 },
        { name: 'Ago', formulários: 4 },
        { name: 'Set', formulários: 3 },
        { name: 'Out', formulários: 1 },
      ],
      pieData: [
        { name: 'Form. 1', value: 19 },
        { name: 'Form. 2', value: 6 },
      ],
    },
    'POP03': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 0, Fevereiro: 3, Março: 0, Abril: 3, Maio: 0, Junho: 3, Julho: 0, Agosto: 3, Setembro: 0, Outubro: 3 },
        'Formulário 2': { Janeiro: 3, Fevereiro: 1, Março: 3, Abril: 1, Maio: 3, Junho: 1, Julho: 3, Agosto: 1, Setembro: 3, Outubro: 1 },
      },
      expectedForms: {
        'Formulário 1': 15,
        'Formulário 2': 20,
      },
      totalForms: 35,
      lastUpdate: '2025-10-13',
      barData: [
        { name: 'Jan', formulários: 3 },
        { name: 'Fev', formulários: 4 },
        { name: 'Mar', formulários: 3 },
        { name: 'Abr', formulários: 4 },
        { name: 'Mai', formulários: 3 },
        { name: 'Jun', formulários: 4 },
        { name: 'Jul', formulários: 3 },
        { name: 'Ago', formulários: 4 },
        { name: 'Set', formulários: 3 },
        { name: 'Out', formulários: 4 },
      ],
      pieData: [
        { name: 'Form. 1', value: 15 },
        { name: 'Form. 2', value: 20 },
      ],
    },
    'POP04': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 2, Fevereiro: 1, Março: 2, Abril: 2, Maio: 1, Junho: 1, Julho: 1, Agosto: 2, Setembro: 1, Outubro: 0 },
        'Formulário 2': { Janeiro: 1, Fevereiro: 0, Março: 1, Abril: 1, Maio: 1, Junho: 0, Julho: 1, Agosto: 1, Setembro: 1, Outubro: 0 },
      },
      expectedForms: {
        'Formulário 1': 13,
        'Formulário 2': 7,
      },
      totalForms: 20,
      lastUpdate: '2025-10-10',
      barData: [
        { name: 'Jan', formulários: 3 },
        { name: 'Fev', formulários: 1 },
        { name: 'Mar', formulários: 3 },
        { name: 'Abr', formulários: 3 },
        { name: 'Mai', formulários: 2 },
        { name: 'Jun', formulários: 1 },
        { name: 'Jul', formulários: 2 },
        { name: 'Ago', formulários: 3 },
        { name: 'Set', formulários: 2 },
        { name: 'Out', formulários: 0 },
      ],
      pieData: [
        { name: 'Form. 1', value: 13 },
        { name: 'Form. 2', value: 7 },
      ],
    },
    'POP05': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 1, Fevereiro: 3, Março: 0, Abril: 3, Maio: 0, Junho: 3, Julho: 0, Agosto: 3, Setembro: 0, Outubro: 3 },
        'Formulário 2': { Janeiro: 1, Fevereiro: 1, Março: 1, Abril: 1, Maio: 1, Junho: 1, Julho: 1, Agosto: 1, Setembro: 1, Outubro: 1 },
      },
      expectedForms: {
        'Formulário 1': 16,
        'Formulário 2': 10,
      },
      totalForms: 26,
      lastUpdate: '2025-10-12',
      barData: [
        { name: 'Jan', formulários: 2 },
        { name: 'Fev', formulários: 4 },
        { name: 'Mar', formulários: 1 },
        { name: 'Abr', formulários: 4 },
        { name: 'Mai', formulários: 1 },
        { name: 'Jun', formulários: 4 },
        { name: 'Jul', formulários: 1 },
        { name: 'Ago', formulários: 4 },
        { name: 'Set', formulários: 1 },
        { name: 'Out', formulários: 4 },
      ],
      pieData: [
        { name: 'Form. 1', value: 16 },
        { name: 'Form. 2', value: 10 },
      ],
    },
    'POP06': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 4, Fevereiro: 0, Março: 4, Abril: 0, Maio: 4, Junho: 0, Julho: 4, Agosto: 0, Setembro: 4, Outubro: 0 },
        'Formulário 2': { Janeiro: 5, Fevereiro: 0, Março: 5, Abril: 0, Maio: 5, Junho: 0, Julho: 5, Agosto: 0, Setembro: 5, Outubro: 0 },
      },
      expectedForms: {
        'Formulário 1': 20,
        'Formulário 2': 25,
      },
      totalForms: 45,
      lastUpdate: '2025-10-15',
      barData: [
        { name: 'Jan', formulários: 9 },
        { name: 'Fev', formulários: 0 },
        { name: 'Mar', formulários: 9 },
        { name: 'Abr', formulários: 0 },
        { name: 'Mai', formulários: 9 },
        { name: 'Jun', formulários: 0 },
        { name: 'Jul', formulários: 9 },
        { name: 'Ago', formulários: 0 },
        { name: 'Set', formulários: 9 },
        { name: 'Out', formulários: 0 },
      ],
      pieData: [
        { name: 'Form. 1', value: 20 },
        { name: 'Form. 2', value: 25 },
      ],
    },
    'POP07': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 3, Fevereiro: 3, Março: 2, Abril: 3, Maio: 4, Junho: 3, Julho: 2, Agosto: 3, Setembro: 4, Outubro: 2 },
        'Formulário 2': { Janeiro: 3, Fevereiro: 1, Março: 2, Abril: 3, Maio: 1, Junho: 2, Julho: 3, Agosto: 1, Setembro: 2, Outubro: 3 },
      },
      expectedForms: {
        'Formulário 1': 29,
        'Formulário 2': 21,
      },
      totalForms: 50,
      lastUpdate: '2025-10-16',
      barData: [
        { name: 'Jan', formulários: 6 },
        { name: 'Fev', formulários: 4 },
        { name: 'Mar', formulários: 4 },
        { name: 'Abr', formulários: 6 },
        { name: 'Mai', formulários: 5 },
        { name: 'Jun', formulários: 5 },
        { name: 'Jul', formulários: 5 },
        { name: 'Ago', formulários: 4 },
        { name: 'Set', formulários: 6 },
        { name: 'Out', formulários: 5 },
      ],
      pieData: [
        { name: 'Form. 1', value: 29 },
        { name: 'Form. 2', value: 21 },
      ],
    },
    'POP08': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 2, Fevereiro: 1, Março: 3, Abril: 1, Maio: 2, Junho: 1, Julho: 3, Agosto: 1, Setembro: 2, Outubro: 1 },
        'Formulário 2': { Janeiro: 1, Fevereiro: 3, Março: 1, Abril: 3, Maio: 1, Junho: 3, Julho: 1, Agosto: 3, Setembro: 1, Outubro: 3 },
      },
      expectedForms: {
        'Formulário 1': 17,
        'Formulário 2': 20,
      },
      totalForms: 37,
      lastUpdate: '2025-10-14',
      barData: [
        { name: 'Jan', formulários: 3 },
        { name: 'Fev', formulários: 4 },
        { name: 'Mar', formulários: 4 },
        { name: 'Abr', formulários: 4 },
        { name: 'Mai', formulários: 3 },
        { name: 'Jun', formulários: 4 },
        { name: 'Jul', formulários: 4 },
        { name: 'Ago', formulários: 4 },
        { name: 'Set', formulários: 3 },
        { name: 'Out', formulários: 4 },
      ],
      pieData: [
        { name: 'Form. 1', value: 17 },
        { name: 'Form. 2', value: 20 },
      ],
    },
    'POP09': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 4, Fevereiro: 2, Março: 4, Abril: 2, Maio: 4, Junho: 2, Julho: 4, Agosto: 2, Setembro: 4, Outubro: 2 },
        'Formulário 2': { Janeiro: 2, Fevereiro: 4, Março: 2, Abril: 4, Maio: 2, Junho: 4, Julho: 2, Agosto: 4, Setembro: 2, Outubro: 4 },
      },
      expectedForms: {
        'Formulário 1': 30,
        'Formulário 2': 30,
      },
      totalForms: 60,
      lastUpdate: '2025-10-17',
      barData: [
        { name: 'Jan', formulários: 6 },
        { name: 'Fev', formulários: 6 },
        { name: 'Mar', formulários: 6 },
        { name: 'Abr', formulários: 6 },
        { name: 'Mai', formulários: 6 },
        { name: 'Jun', formulários: 6 },
        { name: 'Jul', formulários: 6 },
        { name: 'Ago', formulários: 6 },
        { name: 'Set', formulários: 6 },
        { name: 'Out', formulários: 6 },
      ],
      pieData: [
        { name: 'Form. 1', value: 30 },
        { name: 'Form. 2', value: 30 },
      ],
    },
    'POP10': {
      forms: ['Formulário 1', 'Formulário 2'],
      formDetails: {
        'Formulário 1': { Janeiro: 1, Fevereiro: 1, Março: 1, Abril: 1, Maio: 1, Junho: 1, Julho: 1, Agosto: 1, Setembro: 1, Outubro: 1 },
        'Formulário 2': { Janeiro: 4, Fevereiro: 2, Março: 4, Abril: 2, Maio: 4, Junho: 2, Julho: 4, Agosto: 2, Setembro: 4, Outubro: 2 },
      },
      expectedForms: {
        'Formulário 1': 10,
        'Formulário 2': 30,
      },
      totalForms: 40,
      lastUpdate: '2025-10-09',
      barData: [
        { name: 'Jan', formulários: 5 },
        { name: 'Fev', formulários: 3 },
        { name: 'Mar', formulários: 5 },
        { name: 'Abr', formulários: 3 },
        { name: 'Mai', formulários: 5 },
        { name: 'Jun', formulários: 3 },
        { name: 'Jul', formulários: 5 },
        { name: 'Ago', formulários: 3 },
        { name: 'Set', formulários: 5 },
        { name: 'Out', formulários: 3 },
      ],
      pieData: [
        { name: 'Form. 1', value: 10 },
        { name: 'Form. 2', value: 30 },
      ],
    },
  };

  // Dados padrão para placeholder (média geral)
  const defaultData = {
    forms: [],
    formDetails: {},
    expectedForms: {},
    totalForms: 33,
    lastUpdate: '2025-10-17',
    barData: [
      { name: 'Jan', formulários: 4 },
      { name: 'Fev', formulários: 3 },
      { name: 'Mar', formulários: 4 },
      { name: 'Abr', formulários: 3 },
      { name: 'Mai', formulários: 4 },
      { name: 'Jun', formulários: 3 },
      { name: 'Jul', formulários: 4 },
      { name: 'Ago', formulários: 3 },
      { name: 'Set', formulários: 4 },
      { name: 'Out', formulários: 3 },
    ],
    pieData: [
      { name: 'Form. 1', value: 18 },
      { name: 'Form. 2', value: 15 },
    ],
  };

  const pops = Object.keys(popData);
  const currentData = selectedPop ? popData[selectedPop] : defaultData;
  const availableForms = currentData.forms || [];
  const totalPops = pops.length;
  const activePops = selectedPop ? 1 : totalPops;

  const formCounts = selectedForm && currentData.formDetails ? currentData.formDetails[selectedForm] : null;

  const respondedForForm = selectedForm && formCounts
  ? Object.values(formCounts).reduce((sum, count) => (sum as number) + (count as number), 0)
  : 0;

  // Atualizar barData baseado na seleção
  let dynamicBarData = selectedForm && formCounts
    ? Object.entries(formCounts).map(
        ([monthPt, count]) => ({
          name: monthMap[monthPt as keyof typeof monthMap],
          formulários: count
        })
      )
    : currentData.barData;

  // Pie data: sempre exibe todas as categorias
  let dynamicPieData = currentData.pieData;

  const totalFormsResponded = selectedForm ? respondedForForm : (currentData.totalForms || 0);

  const currentLastUpdate = currentData.lastUpdate ? formatDate(currentData.lastUpdate) : '';

  // Métricas detalhadas: Formulários no mês atual (Outubro)
  const currentMonth = 'Outubro';
  const currentMonthForms = selectedForm && formCounts 
    ? formCounts[currentMonth] || 0 
    : Object.keys(currentData.formDetails).reduce((sum, form) => sum + (currentData.formDetails[form][currentMonth] || 0), 0);

  useEffect(() => {
    setSelectedForm('');
  }, [selectedPop]);

  // Paleta de cores
  const CHART_COLORS = {
    primary: '#3B82F6',
    secondary: '#10B981',
    danger: '#EF4444',
    grid: '#E2E8F0',
  };

  const PIE_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Cabeçalho */}
        <header className="text-center space-y-4 border-b border-gray-200 pb-6 animate-fade-in">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">Dashboard de Monitoramento</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Análise do preenchimento de formulários por POP
          </p>
          <p className="text-sm text-gray-400">
            Versão 2.1.3
          </p>
        </header>

        {/* Seletor de Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          <select
            value={selectedPop}
            onChange={(e) => setSelectedPop(e.target.value)}
            className="w-full p-3 bg-white/80 backdrop-blur-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all duration-300 text-base font-medium"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3E%3Cpath stroke=\'%236B7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=1.5 d=\'m6 8 4 4 4-4\'/%3E%3C/svg%3E")',
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.5em',
            }}
          >
            <option value="">Selecione um POP</option>
            {pops.map((pop) => (
              <option key={pop} value={pop}>{pop}</option>
            ))}
          </select>
          <select
            value={selectedForm}
            onChange={(e) => setSelectedForm(e.target.value)}
            disabled={!selectedPop}
            className="w-full p-3 bg-white/80 backdrop-blur-sm border border-gray-300 rounded-lg disabled:bg-gray-100 focus:ring-2 focus:ring-green-500 transition-all duration-300 text-base font-medium disabled:text-gray-400"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3E%3Cpath stroke=\'%236B7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=1.5 d=\'m6 8 4 4 4-4\'/%3E%3C/svg%3E")',
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.5em',
            }}
          >
            <option value="">Selecione um Formulário</option>
            {availableForms.map((form: string) => (
              <option key={form} value={form}>{form}</option>
            ))}
          </select>
        </div>

        {/* KPIs */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
          <div className="bg-white rounded-lg p-6 text-center border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">POP Selecionados</h3>
            <p className="text-3xl font-bold text-blue-700 leading-none">{activePops}</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Formulários Emitidos</h3>
            <p className="text-3xl font-bold text-blue-700 leading-none">{totalFormsResponded.toLocaleString('pt-BR')}</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Formulários em Outubro</h3>
            <p className="text-3xl font-bold text-blue-700 leading-none">{currentMonthForms.toLocaleString('pt-BR')}</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Última Data de Atualização</h3>
            <p className="text-3xl font-bold text-blue-700 leading-none">{currentLastUpdate}</p>
          </div>
        </section>

        {/* Seletor de Tipo de Gráfico */}
        <div className="flex justify-center animate-fade-in">
          <select
            value={chartType}
            onChange={(e) => setChartType(e.target.value)}
            className="p-3 bg-white/80 backdrop-blur-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 transition-all duration-300 text-base font-medium"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3E%3Cpath stroke=\'%236B7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=1.5 d=\'m6 8 4 4 4-4\'/%3E%3C/svg%3E")',
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.5em',
            }}
          >
            <option value="bar">Gráfico de Barras</option>
            <option value="line">Gráfico de Linha</option>
          </select>
        </div>

        {/* Gráficos */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center leading-tight">
              {selectedForm ? `Formulários por Mês - ${selectedForm}` : 'Formulários por Mês / 2025'}
            </h2>
            {dynamicBarData.length === 0 && (
              <p className="text-gray-500 text-center mb-4 italic">Selecione um formulário para visualizar dados mensais</p>
            )}
            <ResponsiveContainer width="100%" height={300}>
              {chartType === 'bar' ? (
                <BarChart data={dynamicBarData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                  <XAxis dataKey="name" stroke={CHART_COLORS.primary} fontSize={12} fontWeight={500} />
                  <YAxis stroke={CHART_COLORS.primary} tickCount={6} fontSize={12} fontWeight={500} />
                  <Tooltip
                    formatter={(value) => [`${value} formulários`, 'Formulários']}
                    contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: '#F9FAFB' }}
                  />
                  <Bar dataKey="formulários" fill={CHART_COLORS.primary} barSize={24} radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={dynamicBarData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                  <XAxis dataKey="name" stroke={CHART_COLORS.primary} fontSize={12} fontWeight={500} />
                  <YAxis stroke={CHART_COLORS.primary} tickCount={6} fontSize={12} fontWeight={500} />
                  <Tooltip
                    formatter={(value) => [`${value} formulários`, 'Formulários']}
                    contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: '#F9FAFB' }}
                  />
                  <Line type="monotone" dataKey="formulários" stroke={CHART_COLORS.primary} strokeWidth={3} dot={{ fill: CHART_COLORS.primary, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center leading-tight">Distribuição por Categoria/total</h2>
            {dynamicPieData.length === 0 && (
              <p className="text-gray-500 text-center mb-4 italic">Selecione um POP para visualizar distribuição por categoria</p>
            )}
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={dynamicPieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  innerRadius={50}
                  dataKey="value"
                  nameKey="name"
                  label={({ name, value, x, y, index }) => {
                    // Mostra o label apenas se for o formulário selecionado ou todos
                    const showLabel =
                      selectedForm
                        ? name === (selectedForm === 'Formulário 1' ? 'Form. 1' : selectedForm)
                        : true;

                    if (!showLabel) return null;

                    // Cor do label = mesma cor do segmento
                    const labelColor = PIE_COLORS[index % PIE_COLORS.length];

                    return (
                      <text
                        x={x}
                        y={y}
                        fill={labelColor}
                        fontSize={11}
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        {`${name}: ${value}`}
                      </text>
                    );
                  }}
                  labelLine={true}
                >
                  {dynamicPieData.map((_: { name: string; value: number }, index: number) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                      stroke="#fff"
                      strokeWidth={3}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [`${value} formulários`, name]}
                  contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: '#F9FAFB' }}
                />
                <Legend verticalAlign="bottom" align="center" iconType="circle" iconSize={12} wrapperStyle={{ fontSize: '12px', fontWeight: 500 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Tailwind Animation Keyframes */}
        <style>
          {`
            .minha-classe {
              color: red;
            }
          `}
        </style>
      </div>
    </div>
  );
}

export default Forms;