import { Lightbulb, TrendingUp, AlertCircle } from "lucide-react"

export default function DataInsights() {
  return (
    <div className="bg-white/70 backdrop-blur-xl border border-white/80 rounded-[2rem] p-6 lg:p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-amber-100 text-amber-600 shadow-sm">
          <Lightbulb className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Data Intelligence & Insights</h2>
          <p className="text-sm text-slate-500">Analisa cerdas berdasarkan data penjualan FreshFruity</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Insight Utama */}
        <div className="bg-gradient-to-b from-white to-slate-50/50 border border-emerald-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-3 text-emerald-600 font-bold">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            Insight Utama
          </div>
          <p className="text-slate-600 leading-relaxed text-sm">
            Buah-buahan bertipe tropis mendominasi <strong>45%</strong> dari total penjualan toko, mengindikasikan preferensi pelanggan yang amat kuat terhadap kesegaran buah-buahan lokal.
          </p>
        </div>

        {/* Tren Ditemukan */}
        <div className="bg-gradient-to-b from-white to-slate-50/50 border border-blue-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-3 text-blue-600 font-bold">
            <TrendingUp className="w-4 h-4" />
            Tren Ditemukan
          </div>
          <p className="text-slate-600 leading-relaxed text-sm">
            Penjualan selalu memuncak pada pertengahan tahun (Juli-Agustus) mencapai <strong>Rp 48 Juta</strong> seiring musim panas, dan cenderung menurun sebesar 20-30% menjelang musim penghujan akhir tahun.
          </p>
        </div>

        {/* Rekomendasi */}
        <div className="bg-gradient-to-b from-white to-slate-50/50 border border-amber-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-3 text-amber-600 font-bold">
            <AlertCircle className="w-4 h-4" />
            Rekomendasi Aksi
          </div>
          <p className="text-slate-600 leading-relaxed text-sm">
            Tingkatkan pasokan stok buah-buahan tropis sebelum pertengahan tahun. Disarankan membuat promosi <em>bundling</em> yang menarik (misal: Jeruk & Stroberi) untuk mendongkrak omset produk klasifikasi <em>Berries</em>.
          </p>
        </div>
      </div>
    </div>
  )
}
