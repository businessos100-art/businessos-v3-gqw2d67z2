function AddCustomerModal({ isOpen, onClose, children }) {
    if (!isOpen) return null;

      return (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">
                        <div className="flex items-center justify-between mb-5">
                                  <h2 className="text-2xl font-bold">Add Customer</h2>

                                            <button
                                                        onClick={onClose}
                                                                    className="text-gray-500 hover:text-black text-xl"
                                                                              >
                                                                                          ✕
                                                                                                    </button>
                                                                                                            </div>

                                                                                                                    {children}
                                                                                                                          </div>
                                                                                                                              </div>
                                                                                                                                );
                                                                                                                                }

                                                                                                                                export default AddCustomerModal;
