import { Calendar, CreditCard, User, Hash } from "lucide-react"
import data from "../data/fruitData.json"

export default function RecentTransactionsTable() {
  return (
    <div className="bg-white/70 backdrop-blur-xl border border-white/80 rounded-[2rem] p-6 lg:p-8 shadow-sm col-span-1 md:col-span-2 overflow-x-auto w-full">
      <div className="mb-6 flex justify-between items-center min-w-[600px]">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Transaksi Terbaru</h2>
          <p className="text-slate-500 text-sm mt-1">Daftar penjualan terbaru hari ini.</p>
        </div>
        <button className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-5 py-2.5 rounded-xl transition-colors shadow-sm">
          Lihat Semua
        </button>
      </div>
      
      <div className="min-w-[600px]">
        <div className="grid grid-cols-12 gap-4 pb-4 border-b border-emerald-100 font-semibold text-slate-500 text-sm">
          <div className="col-span-2 flex items-center gap-2"><Hash className="w-4 h-4"/> ID TRX</div>
          <div className="col-span-3 flex items-center gap-2"><User className="w-4 h-4"/> Pelanggan</div>
          <div className="col-span-3 flex items-center gap-2">Item Belanjaan</div>
          <div className="col-span-2 flex items-center gap-2"><CreditCard className="w-4 h-4"/> Total</div>
          <div className="col-span-2 flex items-center gap-2"><Calendar className="w-4 h-4"/> Status</div>
        </div>
        
        <div className="flex flex-col mt-3">
          {data.recentTransactions.map((trx, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-4 items-center py-3.5 px-3 hover:bg-white rounded-2xl transition-all duration-200 text-sm border border-transparent hover:border-emerald-50 hover:shadow-sm">
              <div className="col-span-2 font-medium text-slate-500">{trx.id}</div>
              <div className="col-span-3 font-semibold text-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-100 to-teal-50 flex items-center justify-center text-emerald-600 font-bold text-xs ring-1 ring-emerald-200">
                  {trx.customer.charAt(0)}
                </div>
                {trx.customer}
              </div>
              <div className="col-span-3 text-slate-500 truncate" title={trx.items}>{trx.items}</div>
              <div className="col-span-2 font-bold text-emerald-700">Rp {trx.total.toLocaleString("id-ID")}</div>
              <div className="col-span-2">
                <span className={`inline-flex px-3 py-1 text-xs font-bold rounded-lg shadow-sm ${
                  trx.status === "Completed" ? "bg-emerald-500 text-white" : "bg-amber-400 text-amber-900"
                }`}>
                  {trx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
