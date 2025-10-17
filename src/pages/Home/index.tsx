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
  Legend,
} from 'recharts';
import { Users, FilePlus, TrendingUp } from 'lucide-react';

// Define types
type PopForms = {
  pop: string;
  forms: number;
  form1: number; // Added for form type breakdown
  form2: number; // Added for form type breakdown
};

type IssuanceDistribution = {
  name: string;
  value: number;
};

type TopPop = {
  name: string;
  forms: number;
  form1: number;
  form2: number;
};

function Home() {
  // Forms issued by POP this month (October 2025)
  const popForms: PopForms[] = [
    { pop: 'POP01', forms: 45, form1: 25, form2: 20 },
    { pop: 'POP02', forms: 50, form1: 28, form2: 22 },
    { pop: 'POP03', forms: 42, form1: 23, form2: 19 },
    { pop: 'POP04', forms: 55, form1: 30, form2: 25 },
    { pop: 'POP05', forms: 60, form1: 33, form2: 27 },
    { pop: 'POP06', forms: 58, form1: 32, form2: 26 },
    { pop: 'POP07', forms: 62, form1: 34, form2: 28 },
    { pop: 'POP08', forms: 65, form1: 36, form2: 29 },
    { pop: 'POP09', forms: 63, form1: 35, form2: 28 },
    { pop: 'POP10', forms: 70, form1: 38, form2: 32 },
  ];



  const orderedPopForms = [...popForms].sort(
    (a, b) => Number(a.pop.replace('POP', '')) - Number(b.pop.replace('POP', ''))
  );


  // Issuance level distribution (adjusted to sum to 10 POPs)
  const issuanceData: IssuanceDistribution[] = [
    { name: 'Alta (+60 formulários)', value: 2 }, // POP10, POP08, POP09
    { name: 'Média (45-60 formulários)', value: 4 }, // POP02, POP04, POP05, POP06
    { name: 'Baixa (-45 formulários)', value: 3 }, // POP01, POP03, POP07
  ];

  // Top 4 POPs by forms issued
  const topPops: TopPop[] = popForms
    .sort((a, b) => b.forms - a.forms)
    .slice(0, 4)
    .map(pop => ({
      name: pop.pop,
      forms: pop.forms,
      form1: pop.form1,
      form2: pop.form2,
    }));

  // Metrics
  const totalForms = popForms.reduce((sum, entry) => sum + entry.forms, 0);
  const activePops = 10;
  const highIssuancePops = issuanceData.find(d => d.name.includes('Alta'))?.value || 0;
  const issuanceTrend = '+5%'; // Example trend vs. last month

  // Color palette (consistent with Forms)
  const CHART_COLORS = {
    primary: '#3B82F6',
    secondary: '#10B981',
    danger: '#EF4444',
    grid: '#E2E8F0',
  };

  const PIE_COLORS = ['#3B82F6', '#10B981', '#F59E0B'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto mt-8">
        {/* Summary Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-xl p-4 mb-8 flex justify-around items-center shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in">
        <div className="flex items-center space-x-2">
          <Users className="h-6 w-6" />
          <div>
            <p className="text-sm font-semibold">POP Ativos</p>
            <p className="text-xl font-bold">{activePops}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <FilePlus className="h-6 w-6" />
          <div>
            <p className="text-sm font-semibold">Formulários Emitidos</p>
            <p className="text-xl font-bold">{totalForms}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {/* Bolinha verde piscando com animação inline */}
          <div>
            <p className="text-sm font-semibold">Status</p>
            <p className="text-sm font-bold">Online</p>
          </div>
          <span
            className="w-4 h-4 rounded-full bg-green-600"
            style={{
              animation: 'blink 1s infinite',
              display: 'inline-block',
            }}
          ></span>
          {/* Animação inline */}
          <style>
            {`
              @keyframes blink {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.3; }
              }
            `}
          </style>
        </div>
      </div>




        {/* Main Content: Split Screen */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar: Intro, KPIs, Top POP */}
          <div className="lg:w-1/4 space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 shadow-md hover:scale-105 transition-all duration-300 animate-fade-in">
              <h2 className="text-2xl font-extrabold text-gray-800">Acompanhamento de Formulários Emitidos</h2>
              <p className="text-sm text-gray-600 mt-2">
                Sistema integrado para acompanhamento e análise dos formulários vinculados aos POP, auxiliando a indústria na otimização da emissão, rastreabilidade e eficiência operacional.
              </p>
              <p className="text-xs text-gray-400 mt-2">Versão 2.1.3 | Atualizado em 17/10/2025 às 18:19 -03</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-shadow duration-300 animate-fade-in">
              <h3 className="text-xs font-semibold text-gray-600 uppercase">Total de Formulários</h3>
              <p className="text-2xl font-bold text-blue-700">{totalForms}</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-shadow duration-300 animate-fade-in">
              <h3 className="text-xs font-semibold text-gray-600 uppercase">POP com Alta Emissão</h3>
              <p className="text-2xl font-bold text-green-700">{highIssuancePops}</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow duration-300 animate-fade-in">
              <h3 className="text-xs font-semibold text-gray-600 uppercase mb-3">Top 4 POP</h3>
              <div className="space-y-3">
                {topPops.map((pop, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-3 shadow-sm hover:shadow-md transition-all duration-200"
                  >
                    <div className="flex justify-between items-center text-sm text-gray-700">
                      <span className="font-semibold">{pop.name}</span>
                      <span className="font-semibold text-blue-600">{pop.forms} formulários</span>
                    </div>
                    <div className="mt-2 text-xs text-gray-600">
                      <p>Formulário 1: <span className="font-medium text-blue-600">{pop.form1}</span></p>
                      <p>Formulário 2: <span className="font-medium text-green-600">{pop.form2}</span></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center shadow-md hover:scale-105 transition-all duration-300 animate-fade-in">
              <h3 className="text-xs font-semibold text-gray-600 uppercase">Tendência de Emissão</h3>
              <div className="flex items-center justify-center space-x-2 mt-2">
                <TrendingUp className="h-5 w-5 text-green-700" />
                <p className="text-lg font-bold text-green-700">{issuanceTrend} vs. último mês</p>
              </div>
            </div>
          </div>

          {/* Right Main Area: Charts */}
          <div className="lg:w-3/4 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 animate-fade-in">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Quantidade de Formulários Emitidos por POP (Outubro 2025)</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={orderedPopForms} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                  <XAxis dataKey="pop" stroke={CHART_COLORS.primary} fontSize={12} fontWeight={500} />
                  <YAxis stroke={CHART_COLORS.primary} tickCount={6} fontSize={12} fontWeight={500} />
                  <Tooltip
                    formatter={(value) => [`${value} formulários`, 'Formulários Emitidos']}
                    contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: '#F9FAFB' }}
                  />
                  <Bar dataKey="forms" fill={CHART_COLORS.primary} barSize={24} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 animate-fade-in">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Distribuição de Níveis de Emissão dos POP</h2>
              <ResponsiveContainer width="100%" height={575}>
                <PieChart>
                  <Pie
                    data={issuanceData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={50}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, value }) => `${name}: ${value} POP`}
                    labelLine={true}
                  >
                    {issuanceData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                        stroke="#fff"
                        strokeWidth={3}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value, name) => [`${value} POP`, name]}
                    contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: '#F9FAFB' }}
                  />
                  <Legend verticalAlign="bottom" align="center" iconType="rect" iconSize={12} wrapperStyle={{ fontSize: '14px', fontWeight: 500 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Tailwind Animation Keyframes */}
      <style>{`
        .meu-estilo { color: red; }
      `}</style>
    </div>
  );
}

export default Home;