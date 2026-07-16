function DashboardCard({ title, value, color = "blue" }) {
          return (
              <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
                    <p className="text-gray-500 text-sm">{title}</p>

                          <h2 className={`text-3xl font-bold text-${color}-600 mt-2`}>
                                  {value}
                                        </h2>
                                            </div>
                                              );
                                              }

                                              export default DashboardCard;
