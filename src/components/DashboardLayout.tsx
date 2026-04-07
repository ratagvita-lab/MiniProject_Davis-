import { type ReactNode } from "react"
import { Store, CalendarDays } from "lucide-react"

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const today = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#ecfdf5] to-[#f0fdf4] text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-[1400px] mx-auto">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 pb-6 border-b border-emerald-500/10 relative z-10 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-tr from-emerald-500 to-teal-400 p-3.5 rounded-2xl shadow-lg shadow-emerald-500/25 animate-pulse-glow">
              <Store className="w-8 h-8 text-white drop-shadow-sm" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-slate-800 via-slate-700 to-emerald-700 bg-clip-text text-transparent">
                FreshFruity Analytics
              </h1>
              <p className="text-slate-500 mt-0.5 font-medium text-sm">
                Toko Buah Premium & Organik 🍊🍓🥝
              </p>
            </div>
          </div>
          
          <div className="mt-4 md:mt-0 flex items-center gap-5">
            <div className="hidden md:flex items-center gap-2.5 text-slate-500 text-sm font-medium bg-white/50 backdrop-blur-md px-4 py-2 rounded-xl border border-white/70 shadow-sm">
              <CalendarDays className="w-4 h-4 text-emerald-500" />
              <span>{today}</span>
            </div>
            <div className="flex items-center gap-3 bg-white/60 backdrop-blur-md px-5 py-2.5 rounded-full border border-white shadow-sm font-medium text-slate-600">
               <div className="flex items-center justify-center relative">
                 <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                 <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 absolute animate-ping opacity-75"></div>
               </div>
               <span className="text-sm">Live Dashboard</span>
            </div>
          </div>
        </header>

        <main className="space-y-6 lg:space-y-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="mt-12 pt-6 pb-4 border-t border-emerald-500/10 text-center animate-fade-in">
          <p className="text-slate-400 text-sm font-medium">
            © 2026 <span className="text-emerald-600 font-semibold">FreshFruity</span> — Powered by Davis Analytics
          </p>
        </footer>
      </div>
      
      {/* Decorative background blobs */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-emerald-300/20 rounded-full blur-[100px] animate-float"></div>
        <div className="absolute bottom-[-10%] right-[-5%] w-[30rem] h-[30rem] bg-teal-300/15 rounded-full blur-[120px]" style={{ animationDelay: '3s', animation: 'float 8s ease-in-out infinite' }}></div>
        <div className="absolute top-[40%] right-[10%] w-64 h-64 bg-cyan-200/10 rounded-full blur-[80px]" style={{ animationDelay: '1.5s', animation: 'float 10s ease-in-out infinite' }}></div>
      </div>
    </div>
  )
}
