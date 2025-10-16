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
  const [selectedProducer, setSelectedProducer] = useState('');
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


  
  // Dados variados para 6 produtores
  const producerData: Record<string, any> = {
    'Bruno Lucas': {
      forms: ['Variáveis produtivas e socioeconômicas', 'Solos e culturas', 'Ordenha', 'Rebanho', 'Nutrição', 'Sanidade animal'],
      formDetails: {
        'Variáveis produtivas e socioeconômicas': { Janeiro: 3, Fevereiro: 2, Março: 1, Abril: 2, Maio: 3, Junho: 2, Julho: 1, Agosto: 2, Setembro: 3, Outubro: 1 },
        'Solos e culturas': { Janeiro: 1, Fevereiro: 1, Março: 0, Abril: 1, Maio: 0, Junho: 1, Julho: 0, Agosto: 1, Setembro: 0, Outubro: 1 },
        Ordenha: { Janeiro: 2, Fevereiro: 3, Março: 2, Abril: 1, Maio: 2, Junho: 3, Julho: 2, Agosto: 1, Setembro: 2, Outubro: 3 },
        Rebanho: { Janeiro: 1, Fevereiro: 2, Março: 3, Abril: 2, Maio: 1, Junho: 2, Julho: 3, Agosto: 2, Setembro: 1, Outubro: 2 },
        Nutrição: { Janeiro: 0, Fevereiro: 1, Março: 1, Abril: 0, Maio: 1, Junho: 0, Julho: 1, Agosto: 0, Setembro: 1, Outubro: 0 },
        'Sanidade animal': { Janeiro: 2, Fevereiro: 0, Março: 1, Abril: 2, Maio: 0, Junho: 1, Agosto: 2, Setembro: 0, Outubro: 1, Julho: 0 },
      },
      expectedForms: {
        'Variáveis produtivas e socioeconômicas': 20,
        'Solos e culturas': 6,
        Ordenha: 21,
        Rebanho: 19,
        Nutrição: 5,
        'Sanidade animal': 9,
      },
      totalForms: 80,
      lastUpdate: '2025-10-08',
      barData: [
        { name: 'Jan', formulários: 9 },
        { name: 'Fev', formulários: 9 },
        { name: 'Mar', formulários: 8 },
        { name: 'Abr', formulários: 8 },
        { name: 'Mai', formulários: 7 },
        { name: 'Jun', formulários: 9 },
        { name: 'Jul', formulários: 7 },
        { name: 'Ago', formulários: 8 },
        { name: 'Set', formulários: 8 },
        { name: 'Out', formulários: 8 },
      ],
      pieData: [
        { name: 'Var. Prod./Socio.', value: 20 },
        { name: 'Solos e culturas', value: 6 },
        { name: 'Ordenha', value: 21 },
        { name: 'Rebanho', value: 19 },
        { name: 'Nutrição', value: 5 },
        { name: 'Sanidade animal', value: 9 },
      ],
    },
    'Fernando Luiz': {
      forms: ['Variáveis produtivas e socioeconômicas', 'Solos e culturas', 'Ordenha', 'Rebanho', 'Nutrição', 'Sanidade animal'],
      formDetails: {
        'Variáveis produtivas e socioeconômicas': { Janeiro: 1, Fevereiro: 2, Março: 3, Abril: 1, Maio: 2, Junho: 3, Julho: 1, Agosto: 2, Setembro: 3, Outubro: 1 },
        'Solos e culturas': { Janeiro: 0, Fevereiro: 1, Março: 1, Abril: 0, Maio: 1, Junho: 1, Julho: 0, Agosto: 1, Setembro: 1, Outubro: 0 },
        Ordenha: { Janeiro: 3, Fevereiro: 1, Março: 2, Abril: 3, Maio: 1, Junho: 2, Julho: 3, Agosto: 1, Setembro: 2, Outubro: 3 },
        Rebanho: { Janeiro: 2, Fevereiro: 0, Março: 2, Abril: 2, Maio: 0, Junho: 2, Julho: 2, Agosto: 0, Setembro: 2, Outubro: 2 },
        Nutrição: { Janeiro: 1, Fevereiro: 0, Março: 0, Abril: 1, Maio: 0, Junho: 0, Julho: 1, Agosto: 0, Setembro: 0, Outubro: 1 },
        'Sanidade animal': { Janeiro: 0, Fevereiro: 2, Março: 0, Abril: 0, Maio: 2, Junho: 0, Julho: 0, Agosto: 2, Setembro: 0, Outubro: 0 },
      },
      expectedForms: {
        'Variáveis produtivas e socioeconômicas': 19,
        'Solos e culturas': 6,
        Ordenha: 21,
        Rebanho: 14,
        Nutrição: 4,
        'Sanidade animal': 6,
      },
      totalForms: 70,
      lastUpdate: '2025-10-11',
      barData: [
        { name: 'Jan', formulários: 7 },
        { name: 'Fev', formulários: 6 },
        { name: 'Mar', formulários: 8 },
        { name: 'Abr', formulários: 7 },
        { name: 'Mai', formulários: 6 },
        { name: 'Jun', formulários: 8 },
        { name: 'Jul', formulários: 7 },
        { name: 'Ago', formulários: 6 },
        { name: 'Set', formulários: 8 },
        { name: 'Out', formulários: 7 },
      ],
      pieData: [
        { name: 'Var. Prod./Socio.', value: 19 },
        { name: 'Solos e culturas', value: 6 },
        { name: 'Ordenha', value: 21 },
        { name: 'Rebanho', value: 14 },
        { name: 'Nutrição', value: 4 },
        { name: 'Sanidade animal', value: 6 },
      ],
    },
    'Ederson Ribeiro': {
      forms: ['Variáveis produtivas e socioeconômicas', 'Solos e culturas', 'Ordenha', 'Rebanho', 'Nutrição', 'Sanidade animal'],
      formDetails: {
        'Variáveis produtivas e socioeconômicas': { Janeiro: 0, Fevereiro: 3, Março: 0, Abril: 3, Maio: 0, Junho: 3, Julho: 0, Agosto: 3, Setembro: 0, Outubro: 3 },
        'Solos e culturas': { Janeiro: 2, Fevereiro: 0, Março: 2, Abril: 0, Maio: 2, Junho: 0, Julho: 2, Agosto: 0, Setembro: 2, Outubro: 0 },
        Ordenha: { Janeiro: 1, Fevereiro: 1, Março: 1, Abril: 1, Maio: 1, Junho: 1, Julho: 1, Agosto: 1, Setembro: 1, Outubro: 1 },
        Rebanho: { Janeiro: 4, Fevereiro: 0, Março: 4, Abril: 0, Maio: 4, Junho: 0, Julho: 4, Agosto: 0, Setembro: 4, Outubro: 0 },
        Nutrição: { Janeiro: 0, Fevereiro: 0, Março: 2, Abril: 0, Maio: 0, Junho: 2, Julho: 0, Agosto: 0, Setembro: 2, Outubro: 0 },
        'Sanidade animal': { Janeiro: 3, Fevereiro: 1, Março: 3, Abril: 1, Maio: 3, Junho: 1, Julho: 3, Agosto: 1, Setembro: 3, Outubro: 1 },
      },
      expectedForms: {
        'Variáveis produtivas e socioeconômicas': 15,
        'Solos e culturas': 10,
        Ordenha: 10,
        Rebanho: 20,
        Nutrição: 6,
        'Sanidade animal': 20,
      },
      totalForms: 81,
      lastUpdate: '2025-10-13',
      barData: [
        { name: 'Jan', formulários: 10 },
        { name: 'Fev', formulários: 5 },
        { name: 'Mar', formulários: 12 },
        { name: 'Abr', formulários: 5 },
        { name: 'Mai', formulários: 10 },
        { name: 'Jun', formulários: 7 },
        { name: 'Jul', formulários: 10 },
        { name: 'Ago', formulários: 5 },
        { name: 'Set', formulários: 12 },
        { name: 'Out', formulários: 5 },
      ],
      pieData: [
        { name: 'Var. Prod./Socio.', value: 15 },
        { name: 'Solos e culturas', value: 10 },
        { name: 'Ordenha', value: 10 },
        { name: 'Rebanho', value: 20 },
        { name: 'Nutrição', value: 6 },
        { name: 'Sanidade animal', value: 20 },
      ],
    },
    'João Silva': {
      forms: ['Variáveis produtivas e socioeconômicas', 'Solos e culturas', 'Ordenha', 'Rebanho', 'Nutrição', 'Sanidade animal'],
      formDetails: {
        'Variáveis produtivas e socioeconômicas': { Janeiro: 2, Fevereiro: 1, Março: 2, Abril: 2, Maio: 1, Junho: 1, Julho: 1, Agosto: 2, Setembro: 1, Outubro: 0 },
        'Solos e culturas': { Janeiro: 1, Fevereiro: 0, Março: 1, Abril: 1, Maio: 1, Junho: 0, Julho: 1, Agosto: 1, Setembro: 1, Outubro: 0 },
        Ordenha: { Janeiro: 2, Fevereiro: 1, Março: 2, Abril: 2, Maio: 1, Junho: 1, Julho: 1, Agosto: 2, Setembro: 1, Outubro: 0 },
        Rebanho: { Janeiro: 2, Fevereiro: 1, Março: 2, Abril: 2, Maio: 1, Junho: 1, Julho: 1, Agosto: 2, Setembro: 1, Outubro: 0 },
        Nutrição: { Janeiro: 1, Fevereiro: 0, Março: 1, Abril: 1, Maio: 1, Junho: 0, Julho: 1, Agosto: 1, Setembro: 1, Outubro: 0 },
        'Sanidade animal': { Janeiro: 1, Fevereiro: 0, Março: 1, Abril: 1, Maio: 1, Junho: 0, Julho: 1, Agosto: 1, Setembro: 1, Outubro: 0 },
      },
      expectedForms: {
        'Variáveis produtivas e socioeconômicas': 13,
        'Solos e culturas': 7,
        Ordenha: 13,
        Rebanho: 13,
        Nutrição: 7,
        'Sanidade animal': 7,
      },
      totalForms: 60,
      lastUpdate: '2025-10-10',
      barData: [
        { name: 'Jan', formulários: 9 },
        { name: 'Fev', formulários: 3 },
        { name: 'Mar', formulários: 9 },
        { name: 'Abr', formulários: 9 },
        { name: 'Mai', formulários: 6 },
        { name: 'Jun', formulários: 3 },
        { name: 'Jul', formulários: 6 },
        { name: 'Ago', formulários: 9 },
        { name: 'Set', formulários: 6 },
        { name: 'Out', formulários: 0 },
      ],
      pieData: [
        { name: 'Var. Prod./Socio.', value: 13 },
        { name: 'Solos e culturas', value: 7 },
        { name: 'Ordenha', value: 13 },
        { name: 'Rebanho', value: 13 },
        { name: 'Nutrição', value: 7 },
        { name: 'Sanidade animal', value: 7 },
      ],
    },
    'Maria Oliveira': {
      forms: ['Variáveis produtivas e socioeconômicas', 'Solos e culturas', 'Ordenha', 'Rebanho', 'Nutrição', 'Sanidade animal'],
      formDetails: {
        'Variáveis produtivas e socioeconômicas': { Janeiro: 1, Fevereiro: 3, Março: 0, Abril: 3, Maio: 0, Junho: 3, Julho: 0, Agosto: 3, Setembro: 0, Outubro: 3 },
        'Solos e culturas': { Janeiro: 0, Fevereiro: 2, Março: 0, Abril: 2, Maio: 0, Junho: 2, Julho: 0, Agosto: 2, Setembro: 0, Outubro: 2 },
        Ordenha: { Janeiro: 3, Fevereiro: 0, Março: 3, Abril: 0, Maio: 3, Junho: 0, Julho: 3, Agosto: 0, Setembro: 3, Outubro: 0 },
        Rebanho: { Janeiro: 0, Fevereiro: 1, Março: 0, Abril: 1, Maio: 0, Junho: 1, Julho: 0, Agosto: 1, Setembro: 0, Outubro: 1 },
        Nutrição: { Janeiro: 2, Fevereiro: 2, Março: 2, Abril: 2, Maio: 2, Junho: 2, Julho: 2, Agosto: 2, Setembro: 2, Outubro: 2 },
        'Sanidade animal': { Janeiro: 1, Fevereiro: 1, Março: 1, Abril: 1, Maio: 1, Junho: 1, Julho: 1, Agosto: 1, Setembro: 1, Outubro: 1 },
      },
      expectedForms: {
        'Variáveis produtivas e socioeconômicas': 16,
        'Solos e culturas': 10,
        Ordenha: 15,
        Rebanho: 5,
        Nutrição: 20,
        'Sanidade animal': 10,
      },
      totalForms: 76,
      lastUpdate: '2025-10-12',
      barData: [
        { name: 'Jan', formulários: 7 },
        { name: 'Fev', formulários: 9 },
        { name: 'Mar', formulários: 6 },
        { name: 'Abr', formulários: 9 },
        { name: 'Mai', formulários: 8 },
        { name: 'Jun', formulários: 9 },
        { name: 'Jul', formulários: 6 },
        { name: 'Ago', formulários: 9 },
        { name: 'Set', formulários: 6 },
        { name: 'Out', formulários: 9 },
      ],
      pieData: [
        { name: 'Var. Prod./Socio.', value: 16 },
        { name: 'Solos e culturas', value: 10 },
        { name: 'Ordenha', value: 15 },
        { name: 'Rebanho', value: 5 },
        { name: 'Nutrição', value: 20 },
        { name: 'Sanidade animal', value: 10 },
      ],
    },
    'Pedro Souza': {
      forms: ['Variáveis produtivas e socioeconômicas', 'Solos e culturas', 'Ordenha', 'Rebanho', 'Nutrição', 'Sanidade animal'],
      formDetails: {
        'Variáveis produtivas e socioeconômicas': { Janeiro: 4, Fevereiro: 0, Março: 4, Abril: 0, Maio: 4, Junho: 0, Julho: 4, Agosto: 0, Setembro: 4, Outubro: 0 },
        'Solos e culturas': { Janeiro: 1, Fevereiro: 1, Março: 1, Abril: 1, Maio: 1, Junho: 1, Julho: 1, Agosto: 1, Setembro: 1, Outubro: 1 },
        Ordenha: { Janeiro: 0, Fevereiro: 4, Março: 0, Abril: 4, Maio: 0, Junho: 4, Julho: 0, Agosto: 4, Setembro: 0, Outubro: 4 },
        Rebanho: { Janeiro: 2, Fevereiro: 2, Março: 2, Abril: 2, Maio: 2, Junho: 2, Julho: 2, Agosto: 2, Setembro: 2, Outubro: 2 },
        Nutrição: { Janeiro: 0, Fevereiro: 0, Março: 0, Abril: 0, Maio: 0, Junho: 0, Julho: 0, Agosto: 0, Setembro: 0, Outubro: 0 },
        'Sanidade animal': { Janeiro: 5, Fevereiro: 0, Março: 5, Abril: 0, Maio: 5, Junho: 0, Julho: 5, Agosto: 0, Setembro: 5, Outubro: 0 },
      },
      expectedForms: {
        'Variáveis produtivas e socioeconômicas': 20,
        'Solos e culturas': 10,
        Ordenha: 20,
        Rebanho: 20,
        Nutrição: 0,
        'Sanidade animal': 25,
      },
      totalForms: 95,
      lastUpdate: '2025-10-15',
      barData: [
        { name: 'Jan', formulários: 12 },
        { name: 'Fev', formulários: 7 },
        { name: 'Mar', formulários: 12 },
        { name: 'Abr', formulários: 7 },
        { name: 'Mai', formulários: 12 },
        { name: 'Jun', formulários: 7 },
        { name: 'Jul', formulários: 12 },
        { name: 'Ago', formulários: 7 },
        { name: 'Set', formulários: 12 },
        { name: 'Out', formulários: 7 },
      ],
      pieData: [
        { name: 'Var. Prod./Socio.', value: 20 },
        { name: 'Solos e culturas', value: 10 },
        { name: 'Ordenha', value: 20 },
        { name: 'Rebanho', value: 20 },
        { name: 'Nutrição', value: 0 },
        { name: 'Sanidade animal', value: 25 },
      ],
    },
  };

  // Dados padrão para placeholder (média geral)
  const defaultData = {
    forms: [],
    formDetails: {},
    expectedForms: {},
    totalForms: 77,
    barData: [
      { name: 'Jan', formulários: 8 },
      { name: 'Fev', formulários: 6 },
      { name: 'Mar', formulários: 8 },
      { name: 'Abr', formulários: 7 },
      { name: 'Mai', formulários: 7 },
      { name: 'Jun', formulários: 6 },
      { name: 'Jul', formulários: 8 },
      { name: 'Ago', formulários: 7 },
      { name: 'Set', formulários: 8 },
      { name: 'Out', formulários: 6 },
    ],
    pieData: [
      { name: 'Var. Prod./Socio.', value: 16 },
      { name: 'Solos e culturas', value: 8 },
      { name: 'Ordenha', value: 16 },
      { name: 'Rebanho', value: 16 },
      { name: 'Nutrição', value: 8 },
      { name: 'Sanidade animal', value: 13 },
    ],
    lastUpdate: '2025-10-16',
  };

  const producers = Object.keys(producerData);
  const currentData = selectedProducer ? producerData[selectedProducer] : defaultData;
  const availableForms = currentData.forms || [];
  const totalProducers = producers.length;
  const activeProducers = selectedProducer ? 1 : totalProducers;

  const formCounts = selectedForm && currentData.formDetails ? currentData.formDetails[selectedForm] : null;
// ❌ pode remover sem medo
// const expectedFormsObj = currentData.expectedForms || {};

  const respondedForForm = selectedForm && formCounts
  ? Object.values(formCounts).reduce((sum, count) => (sum as number) + (count as number), 0)
  : 0;

// ❌ pode deletar se não for usar
// const expectedForForm = selectedForm ? expectedFormsObj[selectedForm] || 0 : 0;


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

  useEffect(() => {
    setSelectedForm('');
  }, [selectedProducer]);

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
            Análise do preenchimento de formulários por produtores em Mato Grosso do Sul
          </p>
          <p className="text-sm text-gray-400">
            Versão 2.1.3 | Atualizado em 16/10/2025 às 18:36 -03
          </p>
        </header>

        {/* Seletor de Filtros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          <select
            value={selectedProducer}
            onChange={(e) => setSelectedProducer(e.target.value)}
            className="w-full p-3 bg-white/80 backdrop-blur-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all duration-300 text-base font-medium"
            style={{
              backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3E%3Cpath stroke=\'%236B7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=1.5 d=\'m6 8 4 4 4-4\'/%3E%3C/svg%3E")',
              backgroundPosition: 'right 0.5rem center',
              backgroundRepeat: 'no-repeat',
              backgroundSize: '1.5em',
            }}
          >
            <option value="">Selecione um Produtor</option>
            {producers.map((producer) => (
              <option key={producer} value={producer}>{producer}</option>
            ))}
          </select>
          <select
            value={selectedForm}
            onChange={(e) => setSelectedForm(e.target.value)}
            disabled={!selectedProducer}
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
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Produtores Selecionados</h3>
            <p className="text-3xl font-bold text-blue-700 leading-none">{activeProducers}</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center border border-gray-200 shadow-md hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-2">Formulários Respondidos</h3>
            <p className="text-3xl font-bold text-blue-700 leading-none">{totalFormsResponded.toLocaleString('pt-BR')}</p>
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
            <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center leading-tight">Distribuição por Categoria</h2>
            {dynamicPieData.length === 0 && (
              <p className="text-gray-500 text-center mb-4 italic">Selecione um produtor para visualizar distribuição por categoria</p>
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
                      ? name === (selectedForm === 'Variáveis produtivas e socioeconômicas' ? 'Var. Prod./Socio.' : selectedForm)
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