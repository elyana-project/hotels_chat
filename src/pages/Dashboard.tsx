import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Wallet,
  Zap,
  Crown,
  Shield,
  Database,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

// Данные по дням (последние 7 дней)
const dailyData = [
  { name: "20 Янв", cost: 2500 },
  { name: "21 Янв", cost: 3200 },
  { name: "22 Янв", cost: 7800 },
  { name: "23 Янв", cost: 5500 },
  { name: "24 Янв", cost: 8200 },
  { name: "25 Янв", cost: 4100 },
  { name: "26 Янв", cost: 3800 },
];

// Данные по неделям (последние 4 недели)
const weeklyData = [
  { name: "30 Дек – 5 Янв", cost: 18500 },
  { name: "6 – 12 Янв", cost: 22400 },
  { name: "13 – 19 Янв", cost: 19800 },
  { name: "20 – 26 Янв", cost: 24100 },
];

// Данные по месяцам (последние 6 месяцев)
const monthlyData = [
  { name: "Авг", cost: 78000 },
  { name: "Сен", cost: 92000 },
  { name: "Окт", cost: 85000 },
  { name: "Ноя", cost: 110000 },
  { name: "Дек", cost: 98000 },
  { name: "Янв", cost: 35100 },
];

const topModels = [
  { name: "GPT-4 Turbo", usage: 65, color: "#10b981" },
  { name: "Claude 3.5 Sonnet", usage: 25, color: "#f59e0b" },
  { name: "Gemini Pro", usage: 10, color: "#3b82f6" },
];

export default function Dashboard() {
  const { t } = useTranslation();
  const [period, setPeriod] = useState<"day" | "week" | "month">("week");

  const chartData = period === "day" ? dailyData : period === "week" ? weeklyData : monthlyData;

  return (
    <div className="space-y-6 p-4 md:p-8 max-w-[1400px] mx-auto bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Обзор</h1>
        <p className="text-slate-500 mt-1">
          Добро пожаловать в панель управления расходами AI
        </p>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Balance Card - Dark with gradient */}
        <Card className="lg:col-span-1 bg-gradient-to-br from-slate-800 to-slate-900 text-white border-0 shadow-xl rounded-3xl overflow-hidden relative">
          <CardContent className="p-6 md:p-8 flex flex-col h-full min-h-[200px] md:min-h-[220px]">
            <div className="p-3 bg-white/10 rounded-xl backdrop-blur-sm w-fit mb-4">
              <Wallet className="h-5 w-5 text-white" />
            </div>
            <div className="mb-3">
              <p className="text-3xl font-bold text-white">125,430 ₽</p>
              <p className="text-slate-400 text-sm">Текущий баланс</p>
            </div>

            <div className="mt-auto pt-6 relative z-10">
              <div className="flex justify-between items-center text-sm text-slate-300 mb-2">
                <span>Лимит на месяц</span>
                <span className="text-white font-medium">200,000 ₽</span>
              </div>
              <Progress value={62} className="h-2 bg-white/10 [&>div]:bg-cyan-400" />
              <div className="mt-4 flex gap-2">
                <span className="px-3 py-1 text-xs rounded-md bg-cyan-500/20 text-cyan-300 font-medium border-0">
                  B2B Аккаунт
                </span>
                <span className="px-3 py-1 text-xs rounded-md bg-green-500/20 text-green-300 font-medium border-0">
                  Постоплата
                </span>
              </div>
            </div>

            {/* Decorative blur */}
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl" />
          </CardContent>
        </Card>

        {/* Quick Stats Grid */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
          {/* Tokens Card */}
          <Card className="bg-white border border-slate-200 shadow-sm rounded-3xl hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="p-3 rounded-2xl bg-emerald-50 w-fit mb-4">
                <Database className="h-5 w-5 text-emerald-600" />
              </div>
              <div className="mb-3">
                <p className="text-3xl font-bold text-slate-900">45.2M</p>
                <p className="text-slate-500 text-sm">Токенов использовано</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-1 rounded-full">
                <TrendingUp className="h-3 w-3" /> +12% к прошлой неделе
              </span>
            </CardContent>
          </Card>

          {/* API Requests Card */}
          <Card className="bg-white border border-slate-200 shadow-sm rounded-3xl hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="p-3 rounded-2xl bg-blue-50 w-fit mb-4">
                <Zap className="h-5 w-5 text-blue-600" />
              </div>
              <div className="mb-3">
                <p className="text-3xl font-bold text-slate-900">1.2M</p>
                <p className="text-slate-500 text-sm">API запросов</p>
              </div>
              <span className="inline-flex items-center px-2 py-1 text-xs rounded-full bg-blue-50 text-blue-600 font-medium">
                Стабильный рост
              </span>
            </CardContent>
          </Card>

          {/* Active Models Card */}
          <Card className="bg-white border border-slate-200 shadow-sm rounded-3xl hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="p-3 rounded-2xl bg-orange-50 w-fit mb-4">
                <Crown className="h-5 w-5 text-orange-500" />
              </div>
              <div className="mb-3">
                <p className="text-3xl font-bold text-slate-900">8</p>
                <p className="text-slate-500 text-sm">Активных моделей</p>
              </div>
              <div className="flex items-center -space-x-2">
                <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white">G</div>
                <div className="w-7 h-7 rounded-full bg-amber-400 flex items-center justify-center text-white text-xs font-bold border-2 border-white">C</div>
                <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white">M</div>
                <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs font-medium border-2 border-white">+5</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2 bg-white border border-slate-200 shadow-sm rounded-3xl">
          <CardContent className="p-4 md:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 md:mb-6">
              <h3 className="text-base md:text-lg font-bold text-slate-900">
                Динамика расходов
              </h3>
              <div className="flex bg-slate-100 rounded-full p-1">
                <button
                  onClick={() => setPeriod("day")}
                  className={`px-3 md:px-4 py-1.5 text-xs md:text-sm font-medium rounded-full transition-colors ${period === "day"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500"
                    }`}
                >
                  День
                </button>
                <button
                  onClick={() => setPeriod("week")}
                  className={`px-3 md:px-4 py-1.5 text-xs md:text-sm font-medium rounded-full transition-colors ${period === "week"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500"
                    }`}
                >
                  Неделя
                </button>
                <button
                  onClick={() => setPeriod("month")}
                  className={`px-3 md:px-4 py-1.5 text-xs md:text-sm font-medium rounded-full transition-colors ${period === "month"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500"
                    }`}
                >
                  Месяц
                </button>
              </div>
            </div>

            <div className="h-60 md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barCategoryGap="20%">
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#64748b", fontSize: 12 }}
                    tickFormatter={(value) => `₽${value.toLocaleString()}`}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: "12px",
                      border: "none",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                    }}
                    formatter={(value: number) => [`₽${value.toLocaleString()}`, "Расходы"]}
                    cursor={{ fill: "rgba(59, 130, 246, 0.1)" }}
                  />
                  <Bar
                    dataKey="cost"
                    fill="#3b82f6"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Top Models with Optimization Tip */}
        <Card className="bg-white border border-slate-200 shadow-sm rounded-3xl">
          <CardContent className="p-7">
            <h3 className="text-lg font-bold text-slate-900 mb-6">
              Топ моделей
            </h3>
            <div className="space-y-6">
              {topModels.map((model) => (
                <div key={model.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-slate-700 text-sm">
                      {model.name}
                    </span>
                    <span className="text-slate-500 text-sm">{model.usage}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${model.usage}%`,
                        backgroundColor: model.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="border-t border-slate-100 my-6" />

            {/* Optimization Tip - from original code */}
            <div className="p-4 bg-slate-50 rounded-xl">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-wmt-orange mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-sm font-bold text-slate-800">Совет по оптимизации</div>
                  <div className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Использование GPT-4 Turbo выросло на 15%. Попробуйте переключить простые задачи на GPT-4o-mini для экономии до 40%.
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
