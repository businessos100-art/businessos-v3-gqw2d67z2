function Inventory() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Inventory Management</h1>

        <div className="flex gap-3">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
            ➕ Stock In
          </button>

          <button className="bg-red-600 text-white px-4 py-2 rounded-lg">
            ➖ Stock Out
          </button>
        </div>
      </div>

      {/* Inventory Table yahan aayegi */}
    </div>
  );
}

export default Inventory;
