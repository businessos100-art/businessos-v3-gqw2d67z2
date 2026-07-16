import { createContext, useContext, useEffect, useState } from "react";
import { loadData, saveData } from "../services/storage";

const BusinessContext = createContext();

const defaultData = {
  customers: [],
    orders: [],
      products: [],
        tasks: [],
        };

        export function BusinessProvider({ children }) {
          const [data, setData] = useState(defaultData);

            useEffect(() => {
                const saved = loadData();

                    if (saved) {
                          setData(saved);
                              }
                                }, []);

                                  useEffect(() => {
                                      saveData(data);
                                        }, [data]);

                                          return (
                                              <BusinessContext.Provider
                                                    value={{
                                                            data,
                                                                    setData,
                                                                          }}
                                                                              >
                                                                                    {children}
                                                                                        </BusinessContext.Provider>
                                                                                          );
                                                                                          }

                                                                                          export function useBusiness() {
                                                                                            return useContext(BusinessContext);
                                                                                            }