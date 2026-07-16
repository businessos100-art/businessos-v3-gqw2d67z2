import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import CustomerTable from "../components/CustomerTable";
import customers from "../data/customers";
import AddCustomerModal from "../components/AddCustomerModal";
import CustomerForm from "../components/CustomerForm";

function Customers() {
  const [openModal, setOpenModal] = useState(false);

    return (
        <MainLayout>
              <Sidebar />

                    <div className="flex-1 bg-gray-100 min-h-screen">
                            <Navbar />

                                    <div className="p-6">
                                              <div className="flex justify-between items-center mb-6">
                                                          <h1 className="text-3xl font-bold">Customers</h1>

                                                                      <button
                                                                                    onClick={() => setOpenModal(true)}
                                                                                                  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                                                                                                              >
                                                                                                                            + Add Customer
                                                                                                                                        </button>
                                                                                                                                                  </div>

                                                                                                                                                            <CustomerTable customers={customers} />

                                                                                                                                                                      <AddCustomerModal
                                                                                                                                                                                  isOpen={openModal}
                                                                                                                                                                                              onClose={() => setOpenModal(false)}
                                                                                                                                                                                                        >
                                                                                                                                                                                                                    <CustomerForm />
                                                                                                                                                                                                                              </AddCustomerModal>              
                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                            </div>
                                                                                                                                                                                                                                                </MainLayout>
                                                                                                                                                                                                                                                  );
                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                  export default Customers;         