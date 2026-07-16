const STORAGE_KEY = "businessos-data";

export function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
        return null;
          }

            return JSON.parse(data);
            }

            export function saveData(data) {
              localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
              }

              export function clearData() {
                localStorage.removeItem(STORAGE_KEY);
                }

                export function exportData() {
                  return loadData();
                  }