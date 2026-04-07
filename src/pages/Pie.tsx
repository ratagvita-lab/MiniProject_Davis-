import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import data from "../data/fruitData.json"

const CUSTOM_COLORS = ["#10b981", "#f59e0b", "#ef4444", "#0284c7", "#64748b"]

export default function PieDistribution() {
  return (
    <div className="glass-card p-6 lg:p-8 h-full animate-fade-in-up stagger-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">🍰 Distribusi Kategori</h2>
        <p className="text-slate-500 text-sm mt-1">Persentase porsi jenis buah terjual.</p>
      </div>
      <div className="flex flex-col items-center">
        <div className="h-[220px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.categoryDistribution}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
                cornerRadius={6}
                animationDuration={1200}
                animationBegin={200}
              >
                {data.categoryDistribution.map((_entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={CUSTOM_COLORS[index % CUSTOM_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '14px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', padding: '8px 14px' }}
                formatter={(value: any) => [`${value}%`, "Porsi"]}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* ... */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <div className="text-2xl font-extrabold text-slate-800">100%</div>
              <div className="text-xs text-slate-400 font-medium">Total</div>
            </div>
          </div>
        </div>
        {/* Custom legend */}
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-4">
          {data.categoryDistribution.map((entry: any, index: number) => (
            <div key={entry.name} className="flex items-center gap-2 text-sm">
              <span 
                className="w-3 h-3 rounded-full inline-block shadow-sm" 
                style={{ backgroundColor: CUSTOM_COLORS[index % CUSTOM_COLORS.length] }}
              ></span>
              <span className="text-slate-600 font-medium">{entry.name}</span>
              <span className="text-slate-400 font-semibold text-xs">{entry.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
