// Generador pseudoaleatorio determinista (PRNG)

// Convierte un texto en un número de 32 bits
export function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

// Devuelve una función que se usa igual que Math.random(), pero con semilla
export function createRNG(seedText) {
    let state = hashSeed(String(seedText));
    return function () {
        state |= 0;
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// Entero aleatorio entre min y max, ambos incluidos
export function randInt(rng, min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
}
