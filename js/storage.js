const AppStorage = {
    cache: {},
    init: async function () {
        try {
            localforage.config({ name: 'MiracleAudioBook', storeName: 'app_data' });
            await localforage.iterate((value, key) => { this.cache[key] = value; });
        } catch (e) { console.error("스토리지 초기화 실패:", e); }
    },
    getItem: function (key) { return this.cache[key] || null; },
    setItem: async function (key, value) { this.cache[key] = String(value); await localforage.setItem(key, String(value)); },
    removeItem: async function (key) { delete this.cache[key]; await localforage.removeItem(key); },
    keys: function () { return Object.keys(this.cache); }
};