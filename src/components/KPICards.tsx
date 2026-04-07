import { DollarSign, ShoppingCart, TrendingUp, Star } from "lucide-react"
import data from "../data/fruitData.json"

export default function KPICards() {
  const { summary } = data

  const kpis = [
    {
      title: "Total Pendapatan",
      value: summary.totalRevenue,
      icon: <DollarSign />,
      color: "from-emerald-500 to-teal-400",
      shadowColor: "shadow-emerald-500/15",
      trend: "+12.5% vs bulan lalu",
      trendColor: "text-emerald-600 bg-emerald-50",
      trendIcon: "↑"
    },
    {
      title: "Total Transaksi",
      value: summary.totalTransactions.toLocaleString("id-ID"),
      icon: <ShoppingCart />,
      color: "from-blue-500 to-cyan-400",
      shadowColor: "shadow-blue-500/15",
      trend: "+4.2% vs bulan lalu",
      trendColor: "text-blue-600 bg-blue-50",
      trendIcon: "↑"
    },
    {
      title: "Rata-rata Penjualan/Hari",
      value: summary.averageDailySales,
      icon: <TrendingUp />,
      color: "from-violet-500 to-purple-400",
      shadowColor: "shadow-violet-500/15",
      trend: "Pertumbuhan Stabil",
      trendColor: "text-violet-600 bg-violet-50",
      trendIcon: "→"
    },
    {
      title: "Buah Terlaris",
      value: summary.topSellingFruit,
      icon: <Star />,
      color: "from-amber-400 to-orange-400",
      shadowColor: "shadow-amber-500/15",
      trend: "Mendominasi 35%",
      trendColor: "text-amber-600 bg-amber-50",
      trendIcon: "★"
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
      {kpis.map((kpi, idx) => (
        <div
          key={idx}
          className={`group relative glass-card p-6 animate-fade-in-up stagger-${idx + 1}`}
        >
          {/* Background glow */}
          <div className={`absolute -right-6 -top-6 w-28 h-28 bg-gradient-to-br ${kpi.color} opacity-[0.08] blur-2xl group-hover:opacity-20 transition-opacity duration-500 rounded-full pointer-events-none`}></div>
          
          {/* Header row */}
          <div className="flex justify-between items-start mb-4 relative z-10">
            <h3 className="text-slate-500 font-semibold tracking-wide text-xs uppercase">{kpi.title}</h3>
            <div className={`p-2.5 rounded-xl bg-gradient-to-br ${kpi.color} text-white shadow-lg ${kpi.shadowColor} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
              <span className="[&>svg]:w-5 [&>svg]:h-5">{kpi.icon}</span>
            </div>
          </div>
          
          {/* Value */}
          <div className="relative z-10">
            <div className="text-2xl lg:text-[1.7rem] font-extrabold text-slate-800 mb-2.5 leading-tight">
              {kpi.value}
            </div>
            <p className={`text-xs font-bold inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-colors ${kpi.trendColor}`}>
              <span>{kpi.trendIcon}</span>
              {kpi.trend}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
