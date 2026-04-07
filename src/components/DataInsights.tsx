import { Lightbulb, TrendingUp, AlertCircle } from "lucide-react"

const insights = [
  {
    icon: <div className="w-2 h-2 rounded-full bg-emerald-500" />,
    title: "Insight Utama",
    titleColor: "text-emerald-600",
    borderColor: "border-emerald-200",
    accentGradient: "from-emerald-400 to-teal-400",
    content: (
      <>Buah-buahan bertipe tropis mendominasi <strong>45%</strong> dari total penjualan toko, mengindikasikan preferensi pelanggan yang amat kuat terhadap kesegaran buah-buahan lokal.</>
    ),
  },
  {
    icon: <TrendingUp className="w-4 h-4" />,
    title: "Tren Ditemukan",
    titleColor: "text-blue-600",
    borderColor: "border-blue-200",
    accentGradient: "from-blue-400 to-cyan-400",
    content: (
      <>Penjualan selalu memuncak pada pertengahan tahun (Juli-Agustus) mencapai <strong>Rp 48 Juta</strong> seiring musim panas, dan cenderung menurun sebesar 20-30% menjelang musim penghujan akhir tahun.</>
    ),
  },
  {
    icon: <AlertCircle className="w-4 h-4" />,
    title: "Rekomendasi Aksi",
    titleColor: "text-amber-600",
    borderColor: "border-amber-200",
    accentGradient: "from-amber-400 to-orange-400",
    content: (
      <>Tingkatkan pasokan stok buah-buahan tropis sebelum pertengahan tahun. Disarankan membuat promosi <em>bundling</em> yang menarik (misal: Jeruk & Stroberi) untuk mendongkrak omset produk klasifikasi <em>Berries</em>.</>
    ),
  },
]

export default function DataInsights() {
  return (
    <div className="glass-card p-6 lg:p-8 animate-fade-in-up stagger-5">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-gradient-to-br from-amber-100 to-amber-50 text-amber-600 shadow-sm">
          <Lightbulb className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">💡 Data Intelligence & Insights</h2>
          <p className="text-sm text-slate-500">Analisa cerdas berdasarkan data penjualan FreshFruity</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {insights.map((insight, idx) => (
          <div
            key={idx}
            className={`relative overflow-hidden bg-gradient-to-b from-white to-slate-50/50 border ${insight.borderColor} rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group`}
          >
            {/* Top accent gradient bar */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${insight.accentGradient} opacity-60 group-hover:opacity-100 transition-opacity`}></div>
            
            <div className={`flex items-center gap-2 mb-3 ${insight.titleColor} font-bold text-sm`}>
              {insight.icon}
              {insight.title}
            </div>
            <p className="text-slate-600 leading-relaxed text-sm">
              {insight.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
