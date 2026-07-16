import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
      <header className="bg-white border-b border-gray-200 h-16 px-6 flex items-center justify-between">
            <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-4 py-2 w-80">
                    <Search size={18} className="text-gray-500" />
                            <input
                                      type="text"
                                                placeholder="Search..."
                                                          className="bg-transparent outline-none w-full"
                                                                  />
                                                                        </div>

                                                                              <div className="flex items-center gap-5">
                                                                                      <button className="relative p-2 rounded-xl hover:bg-gray-100">
                                                                                                <Bell size={22} />
                                                                                                          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                                                                                                                  </button>

                                                                                                                          <div className="flex items-center gap-2">
                                                                                                                                    <UserCircle size={34} />
                                                                                                                                              <div>
                                                                                                                                                          <h4 className="font-semibold">Admin</h4>
                                                                                                                                                                      <p className="text-xs text-gray-500">Business Owner</p>
                                                                                                                                                                                </div>
                                                                                                                                                                                        </div>
                                                                                                                                                                                              </div>
                                                                                                                                                                                                  </header>
                                                                                                                                                                                                    );
                                                                                                                                                                                                    }

                                                                                                                                                                                                    export default Navbar;