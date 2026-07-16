import products from "../../data/products";
import ProductRow from "./ProductRow";

function ProductTable() {
  return (
      <div className="overflow-x-auto bg-white rounded-xl shadow">
            <table className="w-full">
                    <thead className="bg-gray-100">
                              <tr>
                                          <th className="p-3 text-left">ID</th>
                                                      <th className="p-3 text-left">Name</th>
                                                                  <th className="p-3 text-left">Category</th>
                                                                              <th className="p-3 text-left">Stock</th>
                                                                                          <th className="p-3 text-left">Price</th>
                                                                                                      <th className="p-3 text-left">Status</th>
                                                                                                                  <th className="p-3 text-left">Actions</th>
                                                                                                                            </tr>
                                                                                                                                    </thead>

                                                                                                                                            <tbody>
                                                                                                                                                      {products.map((product) => (
                                                                                                                                                                  <ProductRow key={product.id} product={product} />
                                                                                                                                                                            ))}
                                                                                                                                                                                    </tbody>
                                                                                                                                                                                          </table>
                                                                                                                                                                                              </div>
                                                                                                                                                                                                );
                                                                                                                                                                                                }

                                                                                                                                                                                                export default ProductTable;