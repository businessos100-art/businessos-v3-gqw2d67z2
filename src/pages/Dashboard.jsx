import MainLayout from '../layouts/MainLayout';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import DashboardCard from '../components/DashboardCard';
import QuickActions from '../components/QuickActions';
import RecentActivity from '../components/RecentActivity';
import SalesChart from '../components/SalesChart';
import { useBusiness } from '../context/BusinessContext';
function Dashboard() {
const { data } = useBusiness(); 
  return (
    <MainLayout>
      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
            <DashboardCard
              title="Customers"
                value={data.customers.length}
                />

                <DashboardCard
                  title="Orders"
                    value={data.orders.length}
                    />

                    <DashboardCard
                      title="Products"
                        value={data.products.length}
                        />

                        <DashboardCard
                          title="Tasks"
                            value={data.tasks.length}
                            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <QuickActions />
            <RecentActivity />
            <div className="mt-6">
              <SalesChart />
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;
