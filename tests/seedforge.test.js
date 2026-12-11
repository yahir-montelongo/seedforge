import test from "node:test";
import assert from "node:assert";
import { createRNG, randInt } from "../src/rng.js";
import { generate, TILE } from "../src/generator.js";
import { hayCamino } from "../src/validator.js";

test("el RNG da la misma secuencia con la misma semilla", () => {
    const a = createRNG("victoria-01");
    const b = createRNG("victoria-01");
    for (let i = 0; i < 100; i++) {
        assert.strictEqual(a(), b());
    }
});

test("semillas distintas dan secuencias distintas", () => {
    const a = createRNG("victoria-01");
    const b = createRNG("otra");
    assert.notStrictEqual(a(), b());
});

test("randInt respeta el rango", () => {
    const rng = createRNG("rango");
    for (let i = 0; i < 1000; i++) {
        const n = randInt(rng, 3, 7);
        assert.ok(n >= 3 && n <= 7);
    }
});

test("generate es determinista", () => {
    const a = generate("victoria-01", 40, 30, 8);
    const b = generate("victoria-01", 40, 30, 8);
    assert.deepStrictEqual(a, b);
});

test("generate cambia con otra semilla", () => {
    const a = generate("victoria-01", 40, 30, 8);
    const b = generate("otra", 40, 30, 8);
    assert.notDeepStrictEqual(a.grid, b.grid);
});

test("las habitaciones no se encima y dejan margen", () => {
    const { rooms } = generate("victoria-01", 40, 30, 8);
    for (let i = 0; i < rooms.length; i++) {
        for (let j = i + 1; j < rooms.length; j++) {
            const a = rooms[i];
            const b = rooms[j];
            const seEncima =
                a.x - 1 < b.x + b.w &&
                a.x + a.w + 1 > b.x &&
                a.y - 1 < b.y + b.h &&
                a.y + a.h + 1 > b.y;
            assert.strictEqual(seEncima, false);
        }
    }
});

test("hay camino del inicio a la salida en varias semillas", () => {
    for (const seed of ["a", "b", "c", "victoria-01", "xyz"]) {
        const world = generate(seed, 40, 30, 8);
        assert.strictEqual(hayCamino(world, world.inicio, world.salida), true);
    }
});

test("la validación detecta cuando el inicio queda encerrado", () => {
    const world = generate("victoria-01", 40, 30, 8);
    const { x, y } = world.inicio;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        world.grid[y + dy][x + dx] = TILE.WALL;
    }
    assert.strictEqual(hayCamino(world, world.inicio, world.salida), false);
});
test("los cofres caen dentro de habitaciones intermedias", () => {
    for (const seed of ["a", "b", "c", "victoria-01", "xyz"]) {
        const world = generate(seed, 40, 30, 8);
        for (const t of world.treasures) {
            const room = world.rooms[t.room];
            assert.ok(t.x >= room.x && t.x < room.x + room.w);
            assert.ok(t.y >= room.y && t.y < room.y + room.h);
            assert.notStrictEqual(t.room, 0);
            assert.notStrictEqual(t.room, world.rooms.length - 1);
            assert.strictEqual(world.grid[t.y][t.x], TILE.TREASURE);
        }
    }
});

test("la cantidad de celdas de cofre coincide con la lista", () => {
    const world = generate("victoria-01", 40, 30, 8);
    const celdas = world.grid.flat().filter((c) => c === TILE.TREASURE).length;
    assert.strictEqual(celdas, world.treasures.length);
});

test("los cofres quedan en el centro de su habitación", () => {
    const world = generate("victoria-01", 40, 30, 8);
    for (const t of world.treasures) {
        const r = world.rooms[t.room];
        assert.strictEqual(t.x, Math.floor(r.x + r.w / 2));
        assert.strictEqual(t.y, Math.floor(r.y + r.h / 2));
    }
});