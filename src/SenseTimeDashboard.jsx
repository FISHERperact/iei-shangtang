import React, { useState } from 'react';
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  PieChart, Pie, Cell, AreaChart, Area 
} from 'recharts';
import { 
  LayoutDashboard, TrendingUp, Cpu, ShieldAlert, Activity, 
  ChevronRight, Brain, Car, Stethoscope, ShoppingBag, Server
} from 'lucide-react';

// --- 数据源 (基于提供的报告大纲) ---

const REVENUE_DATA = [
  { name: 'H1 2024', 总营收: 17.39, GenAI营收: 10.51, 传统AI营收: 5.12 }, // 根据H1 2025同比推算的大致历史数据用于对比
  { name: 'H1 2025', 总营收: 23.58, GenAI营收: 18.16, 传统AI营收: 4.36 },
];

const PROFIT_DATA = [
  { name: 'H1 2024', 净亏损: -23.24 }, // 推算值
  { name: 'H1 2025', 净亏损: -11.62 },
];

const REVENUE_SPLIT = [
  { name: '生成式 AI (Gen AI)', value: 77.0, color: '#8884d8' },
  { name: '传统 AI (智慧城市/商业)', value: 23.0, color: '#4b5563' },
];

const STRATEGY_PILLARS = [
  {
    id: 'genai',
    title: '生成式 AI (核心)',
    icon: <Brain className="w-6 h-6" />,
    desc: '集团收入核心驱动力 (77%)',
    details: [
      '收入: 18.16亿元 (+72.7%)',
      '产品: 日日新 SenseNova, 小浣熊 (B端), 咔皮 (C端)',
      '地位: 中国大模型平台份额前三 (13.8%)'
    ]
  },
  {
    id: 'auto',
    title: '智能汽车 (绝影)',
    icon: <Car className="w-6 h-6" />,
    desc: '量产交付与车型覆盖',
    details: [
      '合作: 30+ 车企, 50+ 车型',
      '规模: 预计供应2000万+辆汽车',
      '产品: 智能车舱 & L4 自动驾驶'
    ]
  },
  {
    id: 'innovation',
    title: 'X 创新业务',
    icon: <Activity className="w-6 h-6" />,
    desc: '医疗、机器人与零售',
    details: [
      '机器人: 元萝卜 (家用/下棋)',
      '医疗: 合作16家三甲医院',
      '具身智能: 与银河通用机器人合作'
    ]
  }
];

// --- 通用卡片组件 ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-gray-800 rounded-xl border border-gray-700 p-6 shadow-lg ${className}`}>
    {children}
  </div>
);

const KPICard = ({ title, value, sub, trend, icon: Icon }) => (
  <Card className="flex flex-col justify-between h-32">
    <div className="flex justify-between items-start">
      <span className="text-gray-400 text-sm font-medium">{title}</span>
      <div className="p-2 bg-gray-700 rounded-lg text-blue-400">
        <Icon size={18} />
      </div>
    </div>
    <div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className={`text-xs mt-1 flex items-center gap-1 ${
        trend === 'up'
          ? 'text-green-400'
          : trend === 'down'
          ? 'text-red-400'
          : 'text-gray-400'
      }`}>
        {sub}
      </div>
    </div>
  </Card>
);

// --- 主组件 ---

export default function SenseTimeDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [chartFilter, setChartFilter] = useState('revenue'); // revenue | profit

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewSection />;
      case 'financials':
        return <FinancialsSection filter={chartFilter} setFilter={setChartFilter} />;
      case 'strategy':
        return <StrategySection />;
      case 'infrastructure':
        return <InfraSection />;
      case 'risks':
        return <RiskSection />;
      default:
        return <OverviewSection />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-gray-100 font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
        <div className="p-6 border-b border-gray-700">
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">S</div>
            商汤科技
          </h1>
          <p className="text-xs text-gray-400 mt-1">代码: 0020.HK | H1 2025</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <NavButton active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} icon={LayoutDashboard} label="投资概览" />
          <NavButton active={activeTab === 'financials'} onClick={() => setActiveTab('financials')} icon={TrendingUp} label="财务分析" />
          <NavButton active={activeTab === 'strategy'} onClick={() => setActiveTab('strategy')} icon={Brain} label="1+X 战略转型" />
          <NavButton active={activeTab === 'infrastructure'} onClick={() => setActiveTab('infrastructure')} icon={Cpu} label="AI 基础设施" />
          <NavButton active={activeTab === 'risks'} onClick={() => setActiveTab('risks')} icon={ShieldAlert} label="估值与风险" />
        </nav>

        <div className="p-4 border-t border-gray-700">
          <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-lg p-3">
            <p className="text-xs text-blue-200 font-semibold">核心主题</p>
            <p className="text-sm text-white mt-1">Gen AI 驱动的盈利拐点</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-900 p-8">
        {renderContent()}
      </main>
    </div>
  );
}

// --- 子组件与分区 ---

const NavButton = ({ active, onClick, icon: Icon, label }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
      active 
        ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
        : 'text-gray-400 hover:bg-gray-700 hover:text-white'
    }`}
  >
    <Icon size={18} />
    <span className="font-medium text-sm">{label}</span>
    {active && <ChevronRight size={16} className="ml-auto" />}
  </button>
);

const OverviewSection = () => (
  <div className="space-y-6">
    <header className="flex justify-between items-end">
      <div>
        <h2 className="text-2xl font-bold text-white">2025 上半年业绩快照</h2>
        <p className="text-gray-400 mt-1">结构性转型成功，盈利能力显著改善</p>
      </div>
      <div className="text-right">
        <p className="text-sm text-gray-500">报告基准日</p>
        <p className="font-mono text-blue-400">2025.06.30</p>
      </div>
    </header>

    {/* KPI Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <KPICard 
        title="H1 总营收" 
        value="¥23.58 亿" 
        sub="同比 +35.6%" 
        trend="up" 
        icon={TrendingUp} 
      />
      <KPICard 
        title="Gen AI 收入占比" 
        value="77.0%" 
        sub="主导地位确立 (vs 60.4% H1'24)" 
        trend="up" 
        icon={Brain} 
      />
      <KPICard 
        title="经调整净亏损" 
        value="¥11.62 亿" 
        sub="同比收窄 50.0%" 
        trend="up" 
        icon={Activity} 
      />
      <KPICard 
        title="现金储备" 
        value="¥131.6 亿" 
        sub="流动性充足" 
        trend="neutral" 
        icon={ShoppingBag} 
      />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <h3 className="text-lg font-semibold mb-4 text-white">收入结构性迁移：从 CV 到 Gen AI</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REVENUE_DATA} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis dataKey="name" type="category" stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }} 
                itemStyle={{ color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="GenAI营收" name="生成式 AI" stackId="a" fill="#8884d8" radius={[0, 4, 4, 0]} />
              <Bar dataKey="传统AI营收" name="传统 AI (CV)" stackId="a" fill="#4b5563" radius={[4, 0, 0, 4]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card className="relative">
        <h3 className="text-lg font-semibold mb-4 text-white">H1 2025 收入构成</h3>
        <div className="h-64 flex flex-col items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={REVENUE_SPLIT}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {REVENUE_SPLIT.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }} />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-3xl font-bold text-white">77%</span>
            <p className="text-xs text-gray-400">Gen AI</p>
          </div>
        </div>
      </Card>
    </div>
  </div>
);

const FinancialsSection = ({ filter, setFilter }) => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold text-white">财务深度分析</h2>
      <div className="bg-gray-800 p-1 rounded-lg border border-gray-700 flex">
        <button 
          onClick={() => setFilter('revenue')}
          className={`px-4 py-1.5 text-sm rounded-md transition-all ${
            filter === 'revenue' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          营收增长
        </button>
        <button 
          onClick={() => setFilter('profit')}
          className={`px-4 py-1.5 text-sm rounded-md transition-all ${
            filter === 'profit' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
          }`}
        >
          盈利路径 (PTP)
        </button>
      </div>
    </div>

    <Card className="h-80">
      <h3 className="text-lg font-semibold mb-6 text-white">
        {filter === 'revenue' ? 'Gen AI 驱动的高速增长 (亿元)' : '运营杠杆显现：亏损大幅收窄 (亿元)'}
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        {filter === 'revenue' ? (
          <BarChart data={REVENUE_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
            <XAxis dataKey="name" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }} />
            <Legend />
            <Bar dataKey="GenAI营收" name="Gen AI" fill="#8884d8" animationDuration={1000} />
            <Bar dataKey="总营收" name="总营收" fill="#3b82f6" radius={[4, 4, 0, 0]} animationDuration={1000} />
          </BarChart>
        ) : (
          <AreaChart data={PROFIT_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <defs>
              <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }} />
            <Area type="monotone" dataKey="净亏损" stroke="#ef4444" fillOpacity={1} fill="url(#colorLoss)" />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </Card>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <h4 className="text-md font-semibold text-gray-300 mb-3">关键财务比率</h4>
        <ul className="space-y-4">
          <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">毛利率</span>
            <span className="text-white font-mono">
              38.5% <span className="text-red-400 text-xs">↓ (因硬件成本)</span>
            </span>
          </li>
          <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">销售开支</span>
            <span className="text-green-400 font-mono">同比 -17.3%</span>
          </li>
          <li className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-400">行政开支</span>
            <span className="text-green-400 font-mono">同比 -18.8%</span>
          </li>
          <li className="flex justify-between items-center pt-2">
            <span className="text-gray-400">资产负债率 (Gearing)</span>
            <span className="text-blue-400 font-mono">-2.1% (净现金)</span>
          </li>
        </ul>
      </Card>
      
      <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-blue-900/30">
        <h4 className="text-md font-semibold text-blue-300 mb-3">盈利展望 (Path to Profitability)</h4>
        <div className="space-y-3">
          <p className="text-sm text-gray-300 leading-relaxed">
            机构预测 2025E 至 2027E 每股亏损将持续收窄。随着 Gen AI 规模效应显现，高固定成本（SenseCore折旧）将被摊薄。
          </p>
          <div className="mt-4 p-3 bg-gray-800/50 rounded border border-gray-700">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">2027E 净利润预期:</span>
              <span className="text-green-400 font-bold">RMB 13.3 Million</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  </div>
);

const StrategySection = () => {
  const [selectedPillar, setSelectedPillar] = useState('genai');
  const details = STRATEGY_PILLARS.find(p => p.id === selectedPillar);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">“1+X” 核心战略架构</h2>
      
      <div className="grid grid-cols-3 gap-4">
        {STRATEGY_PILLARS.map((pillar) => (
          <button
            key={pillar.id}
            onClick={() => setSelectedPillar(pillar.id)}
            className={`p-4 rounded-xl border transition-all text-left ${
              selectedPillar === pillar.id 
                ? 'bg-blue-900/40 border-blue-500 ring-1 ring-blue-500' 
                : 'bg-gray-800 border-gray-700 hover:bg-gray-700'
            }`}
          >
            <div className={`${selectedPillar === pillar.id ? 'text-blue-400' : 'text-gray-400'} mb-2`}>
              {pillar.icon}
            </div>
            <h3 className="font-bold text-white">{pillar.title}</h3>
            <p className="text-xs text-gray-400 mt-1">{pillar.desc}</p>
          </button>
        ))}
      </div>

      <Card className="min-h-[200px] border-l-4 border-l-blue-500">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              {details.icon}
              {details.title} - 业务详情
            </h3>
            <ul className="space-y-3">
              {details.details.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-gray-300">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="md:w-1/3 bg-gray-900/50 rounded-lg p-4 flex flex-col justify-center">
             {selectedPillar === 'genai' && (
               <div className="text-center">
                  <p className="text-gray-400 text-sm">小浣熊用户数</p>
                  <p className="text-3xl font-bold text-white">300万+</p>
                  <p className="text-gray-400 text-sm mt-4">日处理 Token</p>
                  <p className="text-3xl font-bold text-blue-400">100亿</p>
               </div>
             )}
             {selectedPillar === 'auto' && (
               <div className="text-center">
                  <p className="text-gray-400 text-sm">智能汽车客户增长</p>
                  <p className="text-3xl font-bold text-green-400">+47.5%</p>
               </div>
             )}
              {selectedPillar === 'innovation' && (
               <div className="text-center">
                  <p className="text-gray-400 text-sm">医疗版图</p>
                  <p className="text-xl font-bold text-white">16家三甲医院</p>
               </div>
             )}
          </div>
        </div>
      </Card>
      
      <div className="text-sm text-gray-500 italic mt-4">
        * 战略目标：通过组织重塑，抓住生成式AI窗口，引领行业迈向AGI。
      </div>
    </div>
  );
};

const InfraSection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">SenseCore 大装置：稀缺护城河</h2>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <div className="flex items-center gap-3 mb-4 text-purple-400">
          <Server size={24} />
          <h3 className="text-lg font-bold">算力规模</h3>
        </div>
        <div className="text-4xl font-bold text-white mb-2">25,000 PetaFLOPS</div>
        <p className="text-gray-400">H1 2025 数据。支持20+千亿参数大模型同时训练。</p>
        <div className="mt-4 bg-gray-700/50 p-3 rounded text-sm text-gray-300">
          IPO募资投向：<span className="text-white font-bold">10%</span> 用于扩大 AIDC 算力。
        </div>
      </Card>

      <Card>
        <div className="flex items-center gap-3 mb-4 text-blue-400">
          <Cpu size={24} />
          <h3 className="text-lg font-bold">SenseNova 日日新 V6.5</h3>
        </div>
        <ul className="space-y-2 text-sm text-gray-300">
          <li className="flex justify-between">
            <span>对标模型:</span>
            <span className="text-white">GPT-4o, Claude 3.5 Sonnet</span>
          </li>
          <li className="flex justify-between">
            <span>推理效率:</span>
            <span className="text-green-400">性价比提升 300%</span>
          </li>
          <li className="flex justify-between">
            <span>技术突破:</span>
            <span className="text-white">图文交错多模态思维链</span>
          </li>
        </ul>
      </Card>
    </div>

    <Card className="bg-gradient-to-r from-gray-800 to-blue-900/20">
      <h3 className="text-lg font-bold text-white mb-2">IDC 认证：原生 AI 基础设施</h3>
      <p className="text-gray-300 text-sm mb-4">
        在《2025中国大模型推理算力市场分析报告》中，商汤在“性能优化”、“云和本地组合”、“大模型训推”三项核心能力上获得满分。
      </p>
      <div className="flex gap-2">
        {['性能优化', '云地组合', '训推一体'].map(tag => (
          <span key={tag} className="px-3 py-1 bg-blue-600/30 text-blue-200 text-xs rounded-full border border-blue-500/50">
            {tag} 满分
          </span>
        ))}
      </div>
    </Card>
  </div>
);

const RiskSection = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-white">估值逻辑与风险提示</h2>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <h3 className="text-lg font-bold text-green-400 mb-4">SOTP 估值重估逻辑</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">估值方法</span>
            <span className="text-white font-mono">EV/Sales (因暂未盈利)</span>
          </div>
          <div className="flex justify-between items-center border-b border-gray-700 pb-2">
            <span className="text-gray-300">目标价 (Target Price)</span>
            <span className="text-blue-400 font-bold font-mono">HKD 2.72</span>
          </div>
          <p className="text-sm text-gray-400 mt-2">
            机构给予 10.5x FY25E EV/Sales，高于行业平均 (6x)，溢价源于 Gen AI 市场领导地位及稀缺的基础设施能力。
          </p>
        </div>
      </Card>

      <Card className="border-red-900/30">
        <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center gap-2">
          <ShieldAlert size={20} />
          核心风险提示
        </h3>
        <ul className="space-y-3 text-sm text-gray-300 list-disc pl-4">
          <li>
            <strong className="text-white">地缘政治:</strong> 曾被列入实体清单，芯片获取及海外投资可能受限。
          </li>
          <li>
            <strong className="text-white">持续亏损:</strong> 研发投入巨大 (21.18亿 RMB)，现金流依赖融资和运营效率提升。
          </li>
          <li>
            <strong className="text-white">技术迭代:</strong> 大模型竞争白热化，若SenseNova迭代落后，市场份额将被侵蚀。
          </li>
          <li>
            <strong className="text-white">应收账款:</strong> 智慧城市(To G)业务回款周期长，尽管H1已改善，仍需警惕坏账风险。
          </li>
        </ul>
      </Card>
    </div>
  </div>
);
