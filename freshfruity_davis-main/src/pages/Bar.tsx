import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import data from "../data/fruitData.json"

export default function BarComparison() {
  return (
    <div className="bg-white/70 backdrop-blur-xl border border-white/80 rounded-[2rem] p-6 lg:p-8 shadow-sm h-full">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Top 5 Buah Terlaris</h2>
        <p className="text-slate-500 text-sm mt-1">Perbandingan volume penjualan (dalam Kg).</p>
      </div>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data.topProducts} layout="vertical" margin={{ top: 0, right: 0, left: 20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} width={110} />
            <Tooltip
              cursor={{ fill: 'rgba(241, 245, 249, 0.5)', radius: 6 }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            />
            <Bar dataKey="sales" fill="#f59e0b" radius={[0, 8, 8, 0]} barSize={20} name="Terjual (Kg)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
