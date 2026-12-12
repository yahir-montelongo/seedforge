import test from "node:test";
import assert from "node:assert";
import { generateFloor } from "../src/floor.js";

test("el piso es determinista", () => {
    const a = generateFloor("victoria-01", 7, 10);
    const b = generateFloor("victoria-01", 7, 10);
    assert.deepStrictEqual(a, b);
});

test("hay exactamente roomCount habitaciones", () => {
    const { rooms } = generateFloor("victoria-01", 7, 10);
    assert.strictEqual(rooms.length, 10);
});

test("no hay dos habitaciones en la misma casilla", () => {
    const { rooms } = generateFloor("victoria-01", 7, 10);
    const llaves = new Set(rooms.map((r) => `${r.x},${r.y}`));
    assert.strictEqual(llaves.size, rooms.length);
});

test("todas las habitaciones están dentro de la cuadrícula", () => {
    const { rooms, size } = generateFloor("victoria-01", 7, 10);
    for (const r of rooms) {
        assert.ok(r.x >= 0 && r.x < size);
        assert.ok(r.y >= 0 && r.y < size);
    }
});

test("cada habitación toca a otra (el piso está conectado)", () => {
    const { rooms } = generateFloor("victoria-01", 7, 10);
    for (let i = 1; i < rooms.length; i++) {
        const r = rooms[i];
        const vecina = rooms.some(
            (o) => o !== r && Math.abs(o.x - r.x) + Math.abs(o.y - r.y) === 1
        );
        assert.ok(vecina);
    }
});

test("el jefe es una habitación del piso y no es el inicio", () => {
    const { rooms, inicio, jefe } = generateFloor("victoria-01", 7, 10);
    assert.ok(rooms.includes(jefe));
    assert.notStrictEqual(jefe, inicio);
});

test("ninguna habitación está más lejos del inicio que el jefe", () => {
    const { rooms, inicio, jefe } = generateFloor("victoria-01", 7, 10);
    const dist = (r) => Math.abs(r.x - inicio.x) + Math.abs(r.y - inicio.y);
    for (const r of rooms) {
        assert.ok(dist(r) <= dist(jefe));
    }
});