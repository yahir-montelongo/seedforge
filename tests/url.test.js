import test from "node:test";
import assert from "node:assert";
import { construirQuery, leerParametros } from "../src/url.js";

test("sin parámetros devuelve los valores por defecto", () => {
    assert.deepStrictEqual(leerParametros(""), {
        seed: "victoria-01",
        size: 7,
        rooms: 8,
    });
});

test("lee semilla, tamaño y habitaciones", () => {
    assert.deepStrictEqual(leerParametros("?seed=abc&size=5&rooms=12"), {
        seed: "abc",
        size: 5,
        rooms: 12,
    });
});

test("limita los valores fuera de rango", () => {
    const r = leerParametros("?size=100&rooms=0");
    assert.strictEqual(r.size, 9);
    assert.strictEqual(r.rooms, 2);
});

test("los valores no numéricos usan el valor por defecto", () => {
    const r = leerParametros("?size=abc&rooms=");
    assert.strictEqual(r.size, 7);
    assert.strictEqual(r.rooms, 8);
});

test("construirQuery y leerParametros son inversas", () => {
    const original = { seed: "mi semilla ñ", size: 6, rooms: 10 };
    const q = construirQuery(original.seed, original.size, original.rooms);
    assert.deepStrictEqual(leerParametros(q), original);
});