import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import data from "../data/fruitData.json"

const COLORS = ["#10b981", "#14b8a6", "#06b6d4", "#0ea5e9", "#6366f1"]

export default function BarComparison() {
  return (
    <div className="glass-card p-6 lg:p-8 h-full animate-fade-in-up stagger-3">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">🏆 Top 5 Buah Terlaris</h2>
        <p className="text-slate-500 text-sm mt-1">Perbandingan volume penjualan (dalam Kg).</p>
      </div>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data.topProducts} layout="vertical" margin={{ top: 0, right: 20, left: 20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
            <XAxis type="number" hide />
            <YAxis 
              dataKey="name" 
              type="category" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#475569', fontSize: 12, fontWeight: 600 }} 
              width={120} 
            />
            <Tooltip
              cursor={{ fill: 'rgba(241, 245, 249, 0.5)', radius: 8 }}
              contentStyle={{ borderRadius: '14px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', padding: '10px 14px' }}
              formatter={(value: any) => [`${value?.toLocaleString("id-ID") ?? value} Kg`, "Terjual"]}
              labelStyle={{ fontWeight: 700, color: '#1e293b' }}
            />
            <Bar dataKey="sales" radius={[0, 10, 10, 0]} barSize={22} name="Terjual (Kg)" animationDuration={1200}>
              {data.topProducts.map((_entry: any, index: number) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
