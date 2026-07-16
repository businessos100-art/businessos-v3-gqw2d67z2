import {
        LayoutDashboard,
          Users,
            ShoppingCart,
              Calendar,
                BarChart3,
                  Settings,
                  } from "lucide-react";

                  const menus = [
                    { name: "Dashboard", icon: LayoutDashboard },
                      { name: "Customers", icon: Users },
                        { name: "Sales", icon: ShoppingCart },
                          { name: "Calendar", icon: Calendar },
                            { name: "Analytics", icon: BarChart3 },
                              { name: "Settings", icon: Settings },
                              ];

                              function Sidebar() {
                                return (
                                    <aside className="w-64 min-h-screen bg-slate-900 text-white p-6">
                                          <h1 className="text-2xl font-bold mb-8">BusinessOS</h1>

                                                <nav className="space-y-2">
                                                        {menus.map((item) => {
                                                                  const Icon = item.icon;

                                                                            return (
                                                                                        <button
                                                                                                      key={item.name}
                                                                                                                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition"
                                                                                                                                >
                                                                                                                                              <Icon size={20} />
                                                                                                                                                            <span>{item.name}</span>
                                                                                                                                                                        </button>
                                                                                                                                                                                  );
                                                                                                                                                                                          })}
                                                                                                                                                                                                </nav>
                                                                                                                                                                                                    </aside>
                                                                                                                                                                                                      );
                                                                                                                                                                                                      }

                                                                                                                                                                                                      export default Sidebar;
                                                       