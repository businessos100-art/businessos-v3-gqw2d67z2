function CustomerForm() {
    return (
        <form className="space-y-4">
              <input
                      className="w-full border rounded-lg p-3"
                              placeholder="Full Name"
                                    />

                                          <input
                                                  className="w-full border rounded-lg p-3"
                                                          placeholder="Phone Number"
                                                                />

                                                                      <input
                                                                              className="w-full border rounded-lg p-3"
                                                                                      placeholder="Email"
                                                                                            />

                                                                                                  <input
                                                                                                          className="w-full border rounded-lg p-3"
                                                                                                                  placeholder="Company"
                                                                                                                        />

                                                                                                                              <div className="flex justify-end gap-3 pt-4">
                                                                                                                                      <button
                                                                                                                                                type="button"
                                                                                                                                                          className="px-5 py-2 rounded-lg border"
                                                                                                                                                                  >
                                                                                                                                                                            Cancel
                                                                                                                                                                                    </button>

                                                                                                                                                                                            <button
                                                                                                                                                                                                      type="submit"
                                                                                                                                                                                                                className="px-5 py-2 rounded-lg bg-blue-600 text-white"
                                                                                                                                                                                                                        >
                                                                                                                                                                                                                                  Save Customer
                                                                                                                                                                                                                                          </button>
                                                                                                                                                                                                                                                </div>
                                                                                                                                                                                                                                                    </form>
                                                                                                                                                                                                                                                      );
                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                      export default CustomerForm;
