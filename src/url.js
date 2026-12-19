export function construirQuery(seed, size, rooms) {
    const p = new URLSearchParams({ seed, size, rooms });
    return "?" + p.toString();
}

function numeroEnRango(valor, min, max, porDefecto) {
    const n = parseInt(valor, 10);
    if (Number.isNaN(n)) return porDefecto;
    return Math.min(max, Math.max(min, n));
}

export function leerParametros(search) {
    const p = new URLSearchParams(search);

    return {
        seed: p.get("seed") || "victoria-01",
        size: numeroEnRango(p.get("size"), 3, 9, 7),
        rooms: numeroEnRango(p.get("rooms"), 2, 20, 8)
    };
}