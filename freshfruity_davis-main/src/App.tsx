import DashboardLayout from "./components/DashboardLayout"
import KPICards from "./components/KPICards"
import DataInsights from "./components/DataInsights"
import LineTrend from "./pages/Line"
import PieDistribution from "./pages/Pie"
import BarComparison from "./pages/Bar"
import RecentTransactionsTable from "./components/RecentTransactionsTable"

export default function App() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6 lg:gap-8">
        <KPICards />
        
        <div className="grid grid-cols-1 gap-6 lg:gap-8 hover:[&>div]:shadow-lg transition-shadow">
           <LineTrend />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          <BarComparison />
          <PieDistribution />
        </div>
        
        <DataInsights />

        <div className="grid grid-cols-1">
          <RecentTransactionsTable />
        </div>
      </div>
    </DashboardLayout>
  )
}
