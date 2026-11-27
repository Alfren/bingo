import { DBConfig } from "./DBConfig";

const STORE_NAME = "Groups";
const { name: DB_NAME, version: DB_VERSION } = DBConfig;

const openDatabase = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      const store = db.objectStoreNames.contains(STORE_NAME)
        ? request.transaction.objectStore(STORE_NAME)
        : db.createObjectStore(STORE_NAME, {
            keyPath: "id",
            autoIncrement: true,
          });

      DBConfig.objectStoresMeta[0].storeSchema.forEach(
        ({ name, keypath, options }) => {
          if (!store.indexNames.contains(name)) {
            store.createIndex(name, keypath, options);
          }
        }
      );
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const withStore = async (mode, operation) => {
  const db = await openDatabase();

  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, mode);
      const store = transaction.objectStore(STORE_NAME);
      let result;
      const request = operation(store);

      if (request) {
        request.onsuccess = () => {
          result = request.result;
        };
      }

      transaction.oncomplete = () => resolve(result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
};

export const listGroups = () =>
  withStore("readonly", (store) => store.getAll());

export const addGroup = (group) =>
  withStore("readwrite", (store) => store.add(group));

export const saveGroup = (group) =>
  withStore("readwrite", (store) => store.put(group));

export const deleteGroup = (id) =>
  withStore("readwrite", (store) => store.delete(id));

export const clearGroups = () =>
  withStore("readwrite", (store) => store.clear());

export const deleteDatabase = () =>
  new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase(DB_NAME);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
    request.onblocked = () =>
      reject(new Error("The database is open in another tab."));
  });
