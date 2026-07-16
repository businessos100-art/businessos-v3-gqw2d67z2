
function ProductRow({ product }) {
    return (
        <tr className="border-b">
              <td className="p-3">{product.id}</td>
                    <td className="p-3">{product.name}</td>
                          <td className="p-3">{product.category}</td>
                                <td className="p-3">{product.stock}</td>
                                      <td className="p-3">₹{product.sellingPrice}</td>
                                            <td className="p-3">{product.status}</td>
                                                  <td className="p-3">
                                                          <button className="mr-2">✏️</button>
                                                                  <button>🗑️</button>
                                                                        </td>
                                                                            </tr>
                                                                              );
                                                                              }

                                                                              export default ProductRow;
