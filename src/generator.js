import { createRNG, randInt } from "./rng.js";
import { generateFloor } from "./floor.js";

export const TILE = {
    WALL: 0,
    FLOOR: 1,
    START: 2,
    EXIT: 3,
    TREASURE: 4,
};

const ZONA_W = 11;
const ZONA_H = 9;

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

export function generate(seed, size, roomCount) {
    const rng = createRNG(seed);
    const floor = generateFloor(seed, size, roomCount);

    // Recorta el mapa a las casillas que el piso realmente usa
    const xs = floor.rooms.map((r) => r.x);
    const ys = floor.rooms.map((r) => r.y);
    const minX = Math.min(...xs);
    const minY = Math.min(...ys);
    const width = (Math.max(...xs) - minX + 1) * ZONA_W;
    const height = (Math.max(...ys) - minY + 1) * ZONA_H;

    const grid = [];
    for (let y = 0; y < height; y++) {
        grid.push(new Array(width).fill(TILE.WALL));
    }

    // Una habitación de tamaño impar dentro de la zona de cada casilla del piso
    const rooms = floor.rooms.map((fr, id) => {
        const w = randInt(rng, 1, 3) * 2 + 1; // 3, 5 o 7
        const h = randInt(rng, 1, 3) * 2 + 1; // 3, 5 o 7
        const x = (fr.x - minX) * ZONA_W + randInt(rng, 1, ZONA_W - 1 - w);
        const y = (fr.y - minY) * ZONA_H + randInt(rng, 1, ZONA_H - 1 - h);
        return { id, x, y, w, h };
    });

    for (const r of rooms) {
        for (let yy = r.y; yy < r.y + r.h; yy++) {
            for (let xx = r.x; xx < r.x + r.w; xx++) {
                grid[yy][xx] = TILE.FLOOR;
            }
        }
    }

    // Conecta cada par de habitaciones que son vecinas en el piso
    for (let i = 0; i < floor.rooms.length; i++) {
        for (let j = i + 1; j < floor.rooms.length; j++) {
            const dist =
                Math.abs(floor.rooms[i].x - floor.rooms[j].x) +
                Math.abs(floor.rooms[i].y - floor.rooms[j].y);

            if (dist === 1) {
                tallarPasillo(grid, centro(rooms[i]), centro(rooms[j]));
            }
        }
    }

    const inicioId = floor.rooms.indexOf(floor.inicio);
    const jefeId = floor.rooms.indexOf(floor.jefe);
    const inicio = centro(rooms[inicioId]);
    const salida = centro(rooms[jefeId]);
    grid[inicio.y][inicio.x] = TILE.START;
    grid[salida.y][salida.x] = TILE.EXIT;

    const treasures = [];
    for (const r of rooms) {
        if (r.id === inicioId || r.id === jefeId) continue;
        if (rng() < 0.6) {
            const { x: tx, y: ty } = centro(r);
            grid[ty][tx] = TILE.TREASURE;
            treasures.push({ x: tx, y: ty, room: r.id });
        }
    }

    return {
        seed, width, height, rooms, grid,
        inicio, salida, treasures,
        floor, inicioId, jefeId,
    };
}