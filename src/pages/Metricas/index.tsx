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
} from 'recharts';
import { FileText, TrendingUp, MapPin } from 'lucide-react';

// Define types
type FormUpdateFrequency = {
  month: string;
  updates: number;
};

type FormTypeSummary = {
  nome: string;
  total: number;
};

function Metricas() {
  const [selectedRegion, setSelectedRegion] = useState('Todas as Regiões');

  // Regiões de MS
  const regions = [
    'Todas as Regiões',
    'Centro-Norte',
    'Leste',
    'Sudoeste',
    'Pantanal',
    'Sul-Fronteira',
  ];

  // Dados de frequência de atualizações (aumentado para total ~950)
  const getDataByRegion = (region: string): { total: number; data: FormUpdateFrequency[] } => {
    const baseUpdates = [80, 85, 82, 90, 95, 92, 100, 105, 102, 110]; // Total 941
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out'];
    let total = 0;
    const data = months.map((month, i) => {
      let updates = baseUpdates[i];
      if (region !== 'Todas as Regiões') {
        updates = Math.floor(updates * (0.4 + Math.random() * 0.3)); // 40-70% do total
      }
      total += updates;
      return { month, updates };
    });
    return { total, data };
  };

  // Resumo por tipo de formulário (escala aumentada)
  const getFormTypesByRegion = (region: string): FormTypeSummary[] => {
    return [
      { nome: 'Var. Prod./Socio.', total: region === 'Todas as Regiões' ? 85 : Math.floor(Math.random() * 25) + 15 },
      { nome: 'Solos e Culturas', total: region === 'Todas as Regiões' ? 78 : Math.floor(Math.random() * 22) + 12 },
      { nome: 'Ordenha', total: region === 'Todas as Regiões' ? 82 : Math.floor(Math.random() * 24) + 14 },
      { nome: 'Rebanho', total: region === 'Todas as Regiões' ? 80 : Math.floor(Math.random() * 23) + 13 },
      { nome: 'Nutrição', total: region === 'Todas as Regiões' ? 76 : Math.floor(Math.random() * 21) + 11 },
      { nome: 'Sanidade Animal', total: region === 'Todas as Regiões' ? 72 : Math.floor(Math.random() * 20) + 10 },
    ];
  };

  const { total, data } = getDataByRegion(selectedRegion);
  const formTypes = getFormTypesByRegion(selectedRegion);
  const trend = '+3.5%'; // Mantido do anterior

  // Paleta de cores (mesma do Home)
  const CHART_COLORS = {
    primary: '#3B82F6',
    secondary: '#10B981',
    grid: '#E2E8F0',
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Summary Bar */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-xl p-4 flex justify-around items-center shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in">
          <div className="flex items-center space-x-2">
            <FileText className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold">Atualizações Totais</p>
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
              <p className="text-sm font-semibold">Região</p>
              <p className="text-xl font-bold">{selectedRegion}</p>
            </div>
          </div>
        </div>

        {/* Header e Select */}
        <header className="text-center space-y-4">
          <h1 className="text-4xl font-extrabold text-gray-900">
            Diagnóstico da Cadeia do Leite MS
          </h1>
          <p className="text-lg text-gray-600">
            Resumo de atualizações de formulários por região em Mato Grosso do Sul
          </p>
          <p className="text-sm text-gray-400">
            Versão 2.1.3 | Atualizado em 16/10/2025 às 18:34 -03
          </p>
          <div className="flex justify-center">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full max-w-md p-3 text-sm border-0 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 20 20\'%3E%3Cpath stroke=\'%236B7280\' stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=1.5 d=\'m6 8 4 4 4-4\'/%3E%3C/svg%3E")',
                backgroundPosition: 'right 0.5rem center',
                backgroundRepeat: 'no-repeat',
                backgroundSize: '1.5em',
              }}
            >
              {regions.map((region) => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </div>
        </header>

        {/* Resumo por Tipo de Formulário */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <h2 className="col-span-full text-lg font-semibold text-gray-800 text-center mb-4">
            Atualizações por Tipo de Formulário
          </h2>
          {formTypes.map((form, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 animate-fade-in"
            >
              <h3 className="text-sm font-semibold text-gray-600 mb-2 line-clamp-2">{form.nome}</h3>
              <p className="text-3xl font-bold text-blue-700">{form.total}</p>
              <p className="text-xs text-gray-500 mt-1">atualizações</p>
            </div>
          ))}
        </section>

        {/* Gráfico de Linha */}
        <section className="bg-white rounded-xl p-6 shadow-md border border-gray-200 animate-fade-in">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">
            Frequência de Atualizações ({selectedRegion}, 2025)
          </h2>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
              <XAxis dataKey="month" stroke={CHART_COLORS.primary} fontSize={12} fontWeight={500} />
              <YAxis stroke={CHART_COLORS.primary} tickCount={6} fontSize={12} fontWeight={500} />
              <Tooltip
                formatter={(value) => [`${value} atualizações`, 'Frequência']}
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
        </section>

        {/* Tendência */}
        <section className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 text-center shadow-md hover:scale-105 transition-all duration-300 animate-fade-in">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Tendência de Atualizações</h2>
          <div className="flex items-center justify-center space-x-2">
            <TrendingUp className="h-5 w-5 text-green-700" />
            <p className="text-xl font-bold text-green-700">{trend} vs. último trimestre</p>
          </div>
        </section>
      </div>

      {/* Tailwind Animation Keyframes */}
        <style>{`
        .alguma-classe {
            color: red;
        }
        `}</style>

            </div>
        );
        }

export default Metricas;