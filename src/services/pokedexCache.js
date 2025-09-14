const map = new Map();
export const pokeCache = {
    get: (k) => map.get(k),
    set: (k, v) => map.set(k, v),
    has: (k) => map.has(k),
};
