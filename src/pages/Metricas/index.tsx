import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
} from 'recharts';
import { FileText, TrendingUp, MapPin, Calendar, CheckCircle, Download } from 'lucide-react';

// Define types
type FormUpdateFrequency = {
  month: string;
  updates: number;
};

type FormTypeSummary = {
  nome: string;
  total: number;
};

type BarChartData = {
  name: string;
  Formulario1: number; // Changed from Form1 to avoid confusion
  Formulario2: number; // Changed from Form2 to avoid confusion
};

type CardData = {
  id: string;
  title: string;
  total: number;
  Form1: number;
  Form2: number;
};

function Metricas() {
  const [selectedPop, setSelectedPop] = useState('Todos os POPs');

  // POPs de MS
  const pops = [
    'Todos os POPs',
    'POP01',
    'POP02',
    'POP03',
    'POP04',
    'POP05',
    'POP06',
    'POP07',
    'POP08',
    'POP09',
    'POP10',
  ];

  // Dados de frequência de formulários emitidos (total ~950 até Outubro)
  const getDataByPop = (pop: string): { total: number; data: FormUpdateFrequency[] } => {
    const baseUpdates = [80, 85, 82, 90, 95, 92, 100, 105, 102, 110]; // Total 941
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out'];
    let total = 0;
    const data = months.map((month, i) => {
      let updates = baseUpdates[i];
      if (pop !== 'Todos os POPs') {
        updates = Math.floor(updates * (0.4 + Math.random() * 0.3)); // 40-70% do total
      }
      total += updates;
      return { month, updates };
    });
    return { total, data };
  };

  // Resumo por tipo de formulário (apenas Formulário 1 e Formulário 2)
  const getFormTypesByPop = (pop: string): FormTypeSummary[] => {
    return [
      { nome: 'Formulário 1', total: pop === 'Todos os POPs' ? 510 : Math.floor(Math.random() * 150) + 90 },
      { nome: 'Formulário 2', total: pop === 'Todos os POPs' ? 431 : Math.floor(Math.random() * 130) + 80 },
    ];
  };

  // Dados para o BarChart (comparação entre Formulário 1 e Formulário 2)
  const getBarChartData = (pop: string): BarChartData[] => {
    if (pop === 'Todos os POPs') {
      // Mostrar totais por POP
      return pops
        .filter(p => p !== 'Todos os POPs')
        .map(p => {
          const formTypes = getFormTypesByPop(p);
          return {
            name: p,
            Formulario1: formTypes.find(f => f.nome === 'Formulário 1')!.total,
            Formulario2: formTypes.find(f => f.nome === 'Formulário 2')!.total,
          };
        });
    } else {
      // Mostrar totais do POP selecionado
      const formTypes = getFormTypesByPop(pop);
      return [
        {
          name: pop,
          Formulario1: formTypes.find(f => f.nome === 'Formulário 1')!.total,
          Formulario2: formTypes.find(f => f.nome === 'Formulário 2')!.total,
        },
      ];
    }
  };

  // Dados para os cards
  const getCardData = (pop: string): CardData[] => {
    if (pop === 'Todos os POPs') {
      // Top 3 POPs por total de formulários
      return pops
        .filter(p => p !== 'Todos os POPs')
        .map(p => {
          const formTypes = getFormTypesByPop(p);
          return {
            id: p,
            title: p,
            total: getDataByPop(p).total,
            Form1: formTypes.find(f => f.nome === 'Formulário 1')!.total,
            Form2: formTypes.find(f => f.nome === 'Formulário 2')!.total,
          };
        })
        .sort((a, b) => b.total - a.total)
        .slice(0, 3);
    } else {
      // Detalhamento mensal para o POP selecionado
      return getDataByPop(pop).data.map((d) => {
        const formTypes = getFormTypesByPop(pop);
        const form1Ratio = formTypes.find(f => f.nome === 'Formulário 1')!.total / total;
        const form2Ratio = formTypes.find(f => f.nome === 'Formulário 2')!.total / total;
        return {
          id: d.month,
          title: d.month,
          total: d.updates,
          Form1: Math.floor(d.updates * form1Ratio),
          Form2: Math.floor(d.updates * form2Ratio),
        };
      });
    }
  };

  const { total, data } = getDataByPop(selectedPop);
  const formTypes = getFormTypesByPop(selectedPop);
  const barChartData = getBarChartData(selectedPop);
  const cardData = getCardData(selectedPop);
  const trend = '+3.5%'; // Mantido do anterior

  // Taxa de preenchimento (assumindo um total esperado)
  const expectedForms = selectedPop === 'Todos os POPs' ? 1000 : 200; // Expected forms for all POPs or single POP
  const completionRate = ((total / expectedForms) * 100).toFixed(1);

  // Paleta de cores (mesma do Forms)
  const CHART_COLORS = {
    primary: '#3B82F6',
    secondary: '#10B981',
    grid: '#E2E8F0',
  };

  // Função para simular exportação de dados
  const handleExport = () => {
    alert('Exportando dados como CSV... (Funcionalidade de exemplo)');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Summary Bar */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-xl p-4 flex justify-around items-center shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in">
          <div className="flex items-center space-x-2">
            <FileText className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold">Formulários Emitidos até Outubro</p>
              <p className="text-xl font-bold">{total}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold">Média Mensal</p>
              <p className="text-xl font-bold">{(total / 10).toFixed(1)}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold">POP</p>
              <p className="text-xl font-bold">{selectedPop}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold">Taxa de Preenchimento</p>
              <p className="text-xl font-bold">{completionRate}%</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold">Última Atualização</p>
              <p className="text-xl font-bold">17 de Outubro de 2025</p>
            </div>
          </div>
        </div>

        {/* Header e Select */}
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold text-gray-900">
            Métricas de Formulários
          </h1>
          <p className="text-lg text-gray-600">
            Resumo de formulários emitidos por POP 
          </p>
          <p className="text-sm text-gray-400">
            Versão 2.1.3
          </p>
          <div className="flex justify-center">
            <select
              value={selectedPop}
              onChange={(e) => setSelectedPop(e.target.value)}
              className="w-full max-w-md p-3 text-sm border-0 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3E%3Cpath stroke=\'%236B7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=1.5 d=\'m6 8 4 4 4-4\'/%3E%3C/svg%3E")',
                backgroundPosition: 'right 0.5rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.5em',
              }}
            >
              {pops.map((pop) => (
                <option key={pop} value={pop}>{pop}</option>
              ))}
            </select>
          </div>
        </header>

        {/* Resumo por Tipo de Formulário */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <h2 className="col-span-full text-lg font-semibold text-gray-800 text-center mb-4">
            Formulários por Tipo
          </h2>
          {formTypes.map((form, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 animate-fade-in"
            >
              <h3 className="text-sm font-semibold text-gray-600 mb-2 line-clamp-2">{form.nome}</h3>
              <p className="text-3xl font-bold text-blue-700">{form.total}</p>
              <p className="text-xs text-gray-500 mt-1">formulários</p>
            </div>
          ))}
        </section>

        {/* Gráficos */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Gráfico de Linha */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 animate-fade-in">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">
              Frequência de Formulários ({selectedPop}, 2025)
            </h2>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                <XAxis dataKey="month" stroke={CHART_COLORS.primary} fontSize={12} fontWeight={500} />
                <YAxis stroke={CHART_COLORS.primary} tickCount={6} fontSize={12} fontWeight={500} />
                <Tooltip
                  formatter={(value) => [`${value} formulários`, 'Frequência']}
                  contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: '#F9FAFB' }}
                />
                <Legend verticalAlign="bottom" align="center" iconType="circle" iconSize={12} wrapperStyle={{ fontSize: '12px', fontWeight: 500 }} />
                <Line
                  type="monotone"
                  dataKey="updates"
                  stroke={CHART_COLORS.primary}
                  strokeWidth={3}
                  dot={{ fill: CHART_COLORS.primary, strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Gráfico de Barras */}
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200 animate-fade-in">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">
              Comparação de Formulários ({selectedPop})
            </h2>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                <XAxis dataKey="name" stroke={CHART_COLORS.primary} fontSize={12} fontWeight={500} />
                <YAxis stroke={CHART_COLORS.primary} tickCount={6} fontSize={12} fontWeight={500} />
                <Tooltip
                  formatter={(value: number, _name: string, props: any) => {
                    const key = props.dataKey;
                    const label =
                      key === 'Formulario1' ? 'Formulário 1' :
                      key === 'Formulario2' ? 'Formulário 2' :
                      key;
                    return [`${value} formulários`, label];
                  }}
                  contentStyle={{
                    borderRadius: '6px',
                    border: 'none',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    backgroundColor: '#F9FAFB'
                  }}
                />

                <Legend verticalAlign="bottom" align="center" iconType="rect" iconSize={12} wrapperStyle={{ fontSize: '12px', fontWeight: 500 }} />
                <Bar dataKey="Formulario1" fill={CHART_COLORS.primary} name="Formulário 1" barSize={selectedPop === 'Todos os POPs' ? 30 : 80} />
                <Bar dataKey="Formulario2" fill={CHART_COLORS.secondary} name="Formulário 2" barSize={selectedPop === 'Todos os POPs' ? 30 : 80} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Cards Interativos */}
        <section className="bg-white rounded-xl p-6 shadow-md border border-gray-200 animate-fade-in">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">
              {selectedPop === 'Todos os POPs' ? 'Top 3 POPs por Formulários' : `Detalhamento Mensal (${selectedPop})`}
            </h2>
            <button
              onClick={handleExport}
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all duration-300 shadow-sm"
            >
              <Download className="h-5 w-5" />
              <span>Exportar Dados</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cardData.map((item) => (
              <div
                key={item.id}
                className="bg-gradient-to-br from-white to-gray-50 rounded-lg p-5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
              >
                <h3 className="text-base font-semibold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-2xl font-bold text-blue-700">{item.total} formulários</p>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Formulário 1:</span>
                    <span className="font-medium text-blue-600">{item.Form1}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Formulário 2:</span>
                    <span className="font-medium text-green-600">{item.Form2}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  {selectedPop === 'Todos os POPs'
                    ? `Resumo de ${item.title} até Outubro 2025`
                    : `Dados de ${item.title} de 2025`}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tendência e Informações Adicionais */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center shadow-md hover:scale-105 transition-all duration-300 animate-fade-in">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Tendência de Formulários</h2>
            <div className="flex items-center justify-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-700" />
              <p className="text-xl font-bold text-green-700">{trend} vs. último trimestre</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 animate-fade-in">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Informações Adicionais</h2>
            <p className="text-sm text-gray-600">
              Dados coletados até 17 de Outubro de 2025, abrangendo todos os formulários emitidos em {selectedPop}. 
              Para mais detalhes, consulte o relatório completo no sistema.
            </p>
          </div>
        </section>

        {/* Tailwind Animation Keyframes */}
        <style>{`
          .alguma-classe {
            color: red;
          }
        `}</style>
      </div>
    </div>
  );
}

export default Metricas;