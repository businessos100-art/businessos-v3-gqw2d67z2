function CustomerTable({ customers }) {
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="text-left p-4">Name</th>
            <th className="text-left p-4">Phone</th>
            <th className="text-left p-4">Email</th>
            <th className="text-left p-4">Company</th>
            <th className="text-left p-4">Status</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id} className="border-t">
              <td className="p-4">{customer.name}</td>
              <td className="p-4">{customer.phone}</td>
              <td className="p-4">{customer.email}</td>
              <td className="p-4">{customer.company}</td>
              <td className="p-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    customer.status === 'Active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {customer.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerTable;
<AddCustomerModal
  isOpen={openModal}
    onClose={() => setOpenModal(false)}
    >
      <CustomerForm />
      </AddCustomerModal>