import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"
import data from "../data/fruitData.json"

export default function PieDistribution() {
  return (
    <div className="bg-white/70 backdrop-blur-xl border border-white/80 rounded-[2rem] p-6 lg:p-8 shadow-sm h-full">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">Distribusi Kategori</h2>
        <p className="text-slate-500 text-sm mt-1">Persentase porsi jenis buah terjual.</p>
      </div>
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data.categoryDistribution}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={100}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
              cornerRadius={6}
            >
              {data.categoryDistribution.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              formatter={(value: any) => `${value}%`}
            />
            <Legend 
              verticalAlign="bottom" 
              height={36} 
              iconType="circle"
              formatter={(value: any) => <span className="text-slate-600 font-medium ml-1">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
