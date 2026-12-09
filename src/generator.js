import { createRNG, randInt } from "./rng.js";

export const TILE = {
    WALL: 0,
    FLOOR: 1,
    START: 2,
    EXIT: 3,
    TREASURE: 4,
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
function centro(room) {
    return {
        x: Math.floor(room.x + room.w / 2),
        y: Math.floor(room.y + room.h / 2),
    };
}

// Talla un pasillo en "L": primero horizontal, luego vertical
function tallarPasillo(grid, a, b) {
    const x1 = Math.min(a.x, b.x);
    const x2 = Math.max(a.x, b.x);
    for (let x = x1; x <= x2; x++) {
        grid[a.y][x] = TILE.FLOOR;
    }

    const y1 = Math.min(a.y, b.y);
    const y2 = Math.max(a.y, b.y);
    for (let y = y1; y <= y2; y++) {
        grid[y][b.x] = TILE.FLOOR;
    }
}

export function generate(seed, width, height, maxRooms = 8) {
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
    for (let intento = 0; intento < 300 && rooms.length < maxRooms; intento++) {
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

    for (let i = 0; i < rooms.length - 1; i++) {
        tallarPasillo(grid, centro(rooms[i]), centro(rooms[i + 1]));
    }

    const inicio = centro(rooms[0]);
    const salida = centro(rooms[rooms.length - 1]);
    grid[inicio.y][inicio.x] = TILE.START;
    grid[salida.y][salida.x] = TILE.EXIT;

    const treasures = [];
    for (let i = 1; i < rooms.length - 1; i++) {
        if (rng() < 0.6) {
            const r = rooms[i];
            const tx = randInt(rng, r.x, r.x + r.w - 1);
            const ty = randInt(rng, r.y, r.y + r.h - 1);
            if (grid[ty][tx] === TILE.FLOOR) {
                grid[ty][tx] = TILE.TREASURE;
                treasures.push({ x: tx, y: ty, room: r.id });
            }
        }
    }

    return { seed, width, height, rooms, grid, inicio, salida, treasures };
}