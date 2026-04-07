import type { ReactNode } from "react"
import { Store } from "lucide-react"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#ecfdf5] to-[#f0fdf4] text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-[1400px] mx-auto">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-6 border-b border-emerald-500/10 relative z-10">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-3 rounded-2xl shadow-lg shadow-emerald-500/20">
              <Store className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-800">FreshFruity Analytics</h1>
              <p className="text-slate-500 mt-1 font-medium">Toko Buah Premium & Organik 🍊🍓</p>
            </div>
          </div>
          
          <div className="mt-4 md:mt-0 flex items-center gap-4 bg-white/60 backdrop-blur-md px-6 py-2.5 rounded-full border border-white shadow-sm font-medium text-slate-600">
             <div className="flex items-center justify-center relative">
               <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
               <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 absolute animate-ping opacity-75"></div>
             </div>
             <span>Sistem Live Dashboard</span>
          </div>
        </header>

        <main className="space-y-6">
          {children}
        </main>
      </div>
      
      {/* Decorative background blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-300/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[30rem] h-[30rem] bg-teal-300/20 rounded-full blur-[120px]"></div>
      </div>
    </div>
  )
}
