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
      trend: "+12.5% vs bulan lalu",
      trendColor: "text-emerald-600 bg-emerald-50"
    },
    {
      title: "Total Transaksi",
      value: summary.totalTransactions,
      icon: <ShoppingCart />,
      color: "from-blue-500 to-cyan-400",
      trend: "+4.2% vs bulan lalu",
      trendColor: "text-emerald-600 bg-emerald-50"
    },
    {
      title: "Rata-rata Penjualan/Hari",
      value: summary.averageDailySales,
      icon: <TrendingUp />,
      color: "from-violet-500 to-purple-400",
      trend: "Pertumbuhan Stabil",
      trendColor: "text-blue-600 bg-blue-50"
    },
    {
      title: "Buah Terlaris",
      value: summary.topSellingFruit,
      icon: <Star />,
      color: "from-amber-400 to-orange-400",
      trend: "Mendominasi 35%",
      trendColor: "text-amber-600 bg-amber-50"
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((kpi, idx) => (
        <div key={idx} className="group relative bg-white/70 hover:bg-white/90 backdrop-blur-xl border border-white/80 p-6 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 overflow-hidden">
          <div className={`absolute -right-8 -top-8 w-32 h-32 bg-gradient-to-br ${kpi.color} opacity-10 blur-3xl group-hover:opacity-30 transition-opacity duration-500 rounded-full pointer-events-none`}></div>
          
          <div className="flex justify-between items-start mb-4 relative z-10">
            <h3 className="text-slate-500 font-medium tracking-wide text-sm uppercase">{kpi.title}</h3>
            <div className={`p-3 rounded-2xl bg-gradient-to-br ${kpi.color} text-white shadow-lg shadow-black/5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
              <span className="[&>svg]:w-5 [&>svg]:h-5">{kpi.icon}</span>
            </div>
          </div>
          
          <div className="relative z-10">
            <div className="text-2xl lg:text-3xl font-extrabold text-slate-800 mb-2 truncate">
              {kpi.value}
            </div>
            <p className={`text-xs font-bold inline-block px-2.5 py-1 rounded-lg transition-colors ${kpi.trendColor}`}>
              {kpi.trend}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
