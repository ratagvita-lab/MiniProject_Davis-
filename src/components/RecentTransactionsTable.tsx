import { Calendar, CreditCard, User, Hash, CheckCircle2, Clock } from "lucide-react"
import data from "../data/fruitData.json"

export default function RecentTransactionsTable() {
  return (
    <div className="glass-card p-6 lg:p-8 col-span-1 md:col-span-2 overflow-x-auto w-full animate-fade-in-up stagger-5">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 min-w-[600px]">
        <div>
          <h2 className="text-xl font-bold text-slate-800">🧾 Transaksi Terbaru</h2>
          <p className="text-slate-500 text-sm mt-1">Daftar penjualan terbaru hari ini.</p>
        </div>
        <button className="text-sm font-semibold text-emerald-600 hover:text-white bg-emerald-50 hover:bg-emerald-500 px-5 py-2.5 rounded-xl transition-all duration-300 shadow-sm hover:shadow-md hover:shadow-emerald-500/20">
          Lihat Semua →
        </button>
      </div>
      
      <div className="min-w-[600px]">
        {/* Table header */}
        <div className="grid grid-cols-12 gap-4 pb-3 border-b border-slate-100 font-semibold text-slate-400 text-xs uppercase tracking-wider">
          <div className="col-span-2 flex items-center gap-2"><Hash className="w-3.5 h-3.5"/> ID TRX</div>
          <div className="col-span-3 flex items-center gap-2"><User className="w-3.5 h-3.5"/> Pelanggan</div>
          <div className="col-span-3 flex items-center gap-2">Item Belanjaan</div>
          <div className="col-span-2 flex items-center gap-2"><CreditCard className="w-3.5 h-3.5"/> Total</div>
          <div className="col-span-2 flex items-center gap-2"><Calendar className="w-3.5 h-3.5"/> Status</div>
        </div>
        
        {/* Table rows */}
        <div className="flex flex-col mt-1">
          {data.recentTransactions.map((trx: any, idx: number) => (
            <div
              key={idx}
              className="grid grid-cols-12 gap-4 items-center py-3.5 px-3 hover:bg-emerald-50/50 rounded-xl transition-all duration-200 text-sm border border-transparent hover:border-emerald-100 group"
            >
              <div className="col-span-2 font-mono text-slate-400 text-xs group-hover:text-slate-600 transition-colors">{trx.id}</div>
              <div className="col-span-3 font-semibold text-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-400 flex items-center justify-center text-white font-bold text-xs shadow-sm shadow-emerald-500/20">
                  {trx.customer.charAt(0)}
                </div>
                {trx.customer}
              </div>
              <div className="col-span-3 text-slate-500 truncate" title={trx.items}>{trx.items}</div>
              <div className="col-span-2 font-bold text-slate-800">Rp {trx.total.toLocaleString("id-ID")}</div>
              <div className="col-span-2">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-lg ${
                  trx.status === "Completed"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-amber-100 text-amber-700"
                }`}>
                  {trx.status === "Completed" ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                  {trx.status === "Completed" ? "Selesai" : "Pending"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
