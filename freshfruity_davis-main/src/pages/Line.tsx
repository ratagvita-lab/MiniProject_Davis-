import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"
import data from "../data/fruitData.json"

export default function LineTrend() {
  return (
    <div className="bg-white/70 backdrop-blur-xl border border-white/80 rounded-[2rem] p-6 lg:p-8 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Tren Penjualan Bulanan</h2>
        <p className="text-slate-500 text-sm mt-1">Performa pendapatan kotor dan keuntungan bersih sepanjang tahun 2025.</p>
      </div>
      <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.monthlySales} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={(val) => `${val / 1000000}M`} />
            <Tooltip
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' }}
              formatter={(value: any) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)}
            />
            <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" name="Pendapatan (Gross)" />
            <Line type="monotone" dataKey="profit" stroke="#3b82f6" strokeWidth={3} dot={false} name="Keuntungan Bersih" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
