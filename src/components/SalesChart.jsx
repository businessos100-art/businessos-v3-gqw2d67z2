import {
    LineChart,
      Line,
        XAxis,
          YAxis,
            Tooltip,
              ResponsiveContainer,
              } from "recharts";

              const data = [
                { month: "Jan", sales: 4000 },
                  { month: "Feb", sales: 3000 },
                    { month: "Mar", sales: 5000 },
                      { month: "Apr", sales: 4200 },
                        { month: "May", sales: 6100 },
                          { month: "Jun", sales: 7200 },
                          ];

                          function SalesChart() {
                            return (
                                <div className="bg-white rounded-2xl shadow p-6">
                                      <h2 className="text-xl font-semibold mb-4">Sales Overview</h2>

                                            <div className="h-72">
                                                    <ResponsiveContainer width="100%" height="100%">
                                                              <LineChart data={data}>
                                                                          <XAxis dataKey="month" />
                                                                                      <YAxis />
                                                                                                  <Tooltip />
                                                                                                              <Line
                                                                                                                            type="monotone"
                                                                                                                                          dataKey="sales"
                                                                                                                                                        stroke="#2563eb"
                                                                                                                                                                      strokeWidth={3}
                                                                                                                                                                                  />
                                                                                                                                                                                            </LineChart>
                                                                                                                                                                                                    </ResponsiveContainer>
                                                                                                                                                                                                          </div>
                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                );
                                                                                                                                                                                                                }

                                                                                                                                                                                                                export default SalesChart;
