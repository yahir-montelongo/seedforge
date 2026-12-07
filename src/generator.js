import { createRNG, randInt } from "./rng.js";

export const TILE = {
    WALL: 0,
    FLOOR: 1,
};

// true si las habitaciones se tocan o no dejan al menos 1 celda de margen
function seEncima(a, b) {
    return (
        a.x - 1 < b.x + b.w &&
        a.x + a.w + 1 > b.x &&
        a.y - 1 < b.y + b.h &&
        a.y + a.h + 1 > b.y
    );
}

export function generate(seed, width, height) {
    const rng = createRNG(seed);

    const grid = [];
    for (let y = 0; y < height; y++) {
        const fila = [];
        for (let x = 0; x < width; x++) {
            fila.push(TILE.WALL);
        }
        grid.push(fila);
    }

    const rooms = [];
    for (let intento = 0; intento < 100 && rooms.length < 8; intento++) {
        const w = randInt(rng, 4, 8);
        const h = randInt(rng, 4, 6);
        const x = randInt(rng, 1, width - w - 1);
        const y = randInt(rng, 1, height - h - 1);
        const room = { id: rooms.length, x, y, w, h };

        if (rooms.some((r) => seEncima(r, room))) continue;

        rooms.push(room);
        for (let yy = y; yy < y + h; yy++) {
            for (let xx = x; xx < x + w; xx++) {
                grid[yy][xx] = TILE.FLOOR;
            }
        }
    }

    return { seed, width, height, rooms, grid };
}