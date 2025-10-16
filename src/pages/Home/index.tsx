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
import { Users, FilePlus, Star, TrendingUp } from 'lucide-react'; // Icons for summary bar and trend

// Define types
type FormFrequency = {
  month: string;
  forms: number;
};

type EngagementDistribution = {
  name: string;
  value: number;
};

type TopProducer = {
  name: string;
  score: number;
};

function Home() {
  // Form inclusion frequency (new forms submitted per month for 2025)
  const formFrequency: FormFrequency[] = [
    { month: 'Jan', forms: 45 },
    { month: 'Fev', forms: 50 },
    { month: 'Mar', forms: 42 },
    { month: 'Abr', forms: 55 },
    { month: 'Mai', forms: 60 },
    { month: 'Jun', forms: 58 },
    { month: 'Jul', forms: 62 },
    { month: 'Ago', forms: 65 },
    { month: 'Set', forms: 63 },
    { month: 'Out', forms: 70 },
  ];

  // Engagement score distribution
  const engagementData: EngagementDistribution[] = [
    { name: 'Alta', value: 2 }, // Score >= 80
    { name: 'Média', value: 3 }, // Score 50-79
    { name: 'Baixa', value: 1 }, // Score < 50
  ];

  // Top producers by engagement score
  const topProducers: TopProducer[] = [
    { name: 'Bruno Lucas', score: 78 },
    { name: 'Fernando Luiz', score: 65 },
    { name: 'Ederson Ribeiro', score: 50 },
  ];

  // Metrics
  const totalNewForms = formFrequency.reduce((sum, entry) => sum + entry.forms, 0);
  const avgEngagementScore = 64.3; // From context
  const activeProducers = 6;
  const engagementTrend = '+5%'; // Example trend vs. last quarter

  // Color palette (consistent with Forms)
  const CHART_COLORS = {
    primary: '#3B82F6',
    secondary: '#10B981',
    danger: '#EF4444',
    grid: '#E2E8F0',
  };

  const PIE_COLORS = ['#3B82F6', '#10B981', '#F59E0B'];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-6xl mx-auto mt-8">
        {/* Summary Bar */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-xl p-4 mb-8 flex justify-between items-center shadow-lg hover:shadow-xl transition-shadow duration-300 animate-fade-in">
          <div className="flex items-center space-x-2">
            <Users className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold">Produtores</p>
              <p className="text-xl font-bold">{activeProducers}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <FilePlus className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold">Novos Formulários</p>
              <p className="text-xl font-bold">{totalNewForms}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Star className="h-6 w-6" />
            <div>
              <p className="text-sm font-semibold">Engajamento Médio</p>
              <p className="text-xl font-bold">{avgEngagementScore}%</p>
            </div>
          </div>
        </div>

        {/* Main Content: Split Screen */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar: Intro, KPIs, Top Producers */}
          <div className="lg:w-1/4 space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 shadow-md hover:scale-105 transition-all duration-300 animate-fade-in">
              <h2 className="text-2xl font-extrabold text-gray-800">Diagnóstico da Cadeia do Leite MS</h2>
              <p className="text-sm text-gray-600 mt-2">
                Plataforma para monitoramento e análise da pecuária leiteira em Mato Grosso do Sul, oferecendo insights para otimizar a produtividade.
              </p>
              <p className="text-xs text-gray-400 mt-2">Versão 2.1.3 | Atualizado em 16/10/2025 às 18:19 -03</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-shadow duration-300 animate-fade-in">
              <h3 className="text-xs font-semibold text-gray-600 uppercase">Média de Novos Formulários</h3>
              <p className="text-2xl font-bold text-blue-700">{(totalNewForms / 10).toFixed(1)}</p>
            </div>
            <div className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-shadow duration-300 animate-fade-in">
              <h3 className="text-xs font-semibold text-gray-600 uppercase">Produtores Altamente Engajados</h3>
              <p className="text-2xl font-bold text-green-700">{engagementData.find(d => d.name === 'Alta')?.value || 0}</p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow duration-300 animate-fade-in">
              <h3 className="text-xs font-semibold text-gray-600 uppercase mb-2">Top Produtores</h3>
              <ul className="space-y-2">
                {topProducers.map((producer, index) => (
                  <li key={index} className="flex justify-between items-center text-sm text-gray-700">
                    <span>{producer.name}</span>
                    <span className="font-semibold text-blue-600">{producer.score}%</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 text-center shadow-md hover:scale-105 transition-all duration-300 animate-fade-in">
              <h3 className="text-xs font-semibold text-gray-600 uppercase">Tendência de Engajamento</h3>
              <div className="flex items-center justify-center space-x-2 mt-2">
                <TrendingUp className="h-5 w-5 text-green-700" />
                <p className="text-lg font-bold text-green-700">{engagementTrend} vs. último trimestre</p>
              </div>
            </div>
          </div>

          {/* Right Main Area: Charts */}
          <div className="lg:w-3/4 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 animate-fade-in">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Frequência de Novos Formulários (2025)</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={formFrequency} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={CHART_COLORS.grid} />
                  <XAxis dataKey="month" stroke={CHART_COLORS.primary} fontSize={12} fontWeight={500} />
                  <YAxis stroke={CHART_COLORS.primary} tickCount={6} fontSize={12} fontWeight={500} />
                  <Tooltip 
                    formatter={(value) => [`${value} formulários`, 'Novos Formulários']} 
                    contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: '#F9FAFB' }} 
                  />
                  <Bar dataKey="forms" fill={CHART_COLORS.primary} barSize={24} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow duration-300 animate-fade-in">
              <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Engajamento dos Produtores</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie
                    data={engagementData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={50}
                    dataKey="value"
                    nameKey="name"
                    label={({ name, value }) => `${name}: ${value}`}
                    labelLine={true} // mantém a linha do label
                    >
                    {engagementData.map((_, index) => (
                    <Cell
                        key={`cell-${index}`}
                        fill={PIE_COLORS[index % PIE_COLORS.length]}
                        stroke="#fff"
                        strokeWidth={3}
                    />
                    ))}

                    </Pie>

                  <Tooltip 
                    formatter={(value, name) => [`${value} produtores`, name]} 
                    contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', backgroundColor: '#F9FAFB' }} 
                  />
                  <Legend verticalAlign="bottom" align="center" iconType="circle" iconSize={12} wrapperStyle={{ fontSize: '12px', fontWeight: 500 }} />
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