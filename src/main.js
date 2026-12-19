import { generate, TILE } from "./generator.js";
import { render, renderFloor } from "./render.js";
import { hayCamino } from "./validator.js";
import { generateFloor } from "./floor.js";
import { construirQuery, leerParametros } from "./url.js";

const canvasPiso = document.getElementById("piso");
const TILE_SIZE = 16;
const canvas = document.getElementById("mapa");
const seedInput = document.getElementById("seed");
const boton = document.getElementById("gen");
const estado = document.getElementById("estado");
const botonCopiar = document.getElementById("copiar");

botonCopiar.addEventListener("click", async () => {
    await navigator.clipboard.writeText(location.href);
    botonCopiar.textContent = "¡Copiado!";
    setTimeout(() => (botonCopiar.textContent = "Copiar enlace"), 1500);
});

let world = null;
let undoStack = [];
let redoStack = [];

function validar() {
    const ok = hayCamino(world, world.inicio, world.salida);
    estado.textContent = ok
        ? "Camino válido: la salida es alcanzable"
        : "Sin camino: la salida está aislada";
}

function refrescar() {
    render(canvas, world, TILE_SIZE);
    validar();
}

function leerNumero(id, min, max) {
    const valor = parseInt(document.getElementById(id).value, 10);
    if (Number.isNaN(valor)) return min;
    return Math.min(max, Math.max(min, valor));
}

function regenerar() {
    const tam = leerNumero("tamano", 3, 9);
    const habitaciones = leerNumero("habitaciones", 2, 20);
    history.replaceState(null, "", construirQuery(seedInput.value, tam, habitaciones));
    world = generate(seedInput.value, tam, habitaciones);
    renderFloor(canvasPiso, world.floor, 40);

    undoStack = [];
    redoStack = [];
    const inicial = leerParametros(location.search);
    seedInput.value = inicial.seed;
    document.getElementById("tamano").value = inicial.size;
    document.getElementById("habitaciones").value = inicial.rooms;
    refrescar();
}

function deshacer() {
    const cambio = undoStack.pop();
    if (!cambio) return;
    world.grid[cambio.y][cambio.x] = cambio.antes;
    redoStack.push(cambio);
    refrescar();
}

function rehacer() {
    const cambio = redoStack.pop();
    if (!cambio) return;
    world.grid[cambio.y][cambio.x] = cambio.despues;
    undoStack.push(cambio);
    refrescar();
}

canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / TILE_SIZE);
    const y = Math.floor((e.clientY - rect.top) / TILE_SIZE);

    if (x < 0 || y < 0 || x >= world.width || y >= world.height) return;

    const antes = world.grid[y][x];
    if (antes === TILE.START || antes === TILE.EXIT) return;

    const despues = antes === TILE.WALL ? TILE.FLOOR : TILE.WALL;
    world.grid[y][x] = despues;

    undoStack.push({ x, y, antes, despues });
    redoStack = []; // un cambio nuevo borra el futuro
    refrescar();
});

document.getElementById("undo").addEventListener("click", deshacer);
document.getElementById("redo").addEventListener("click", rehacer);

document.addEventListener("keydown", (e) => {
    if (!e.ctrlKey) return;
    if (e.key === "z") deshacer();
    if (e.key === "y") rehacer();
});

boton.addEventListener("click", regenerar);

function descargar(blob, nombre) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = nombre;
    a.click();
    URL.revokeObjectURL(url);
}

document.getElementById("exportJson").addEventListener("click", () => {
    const json = JSON.stringify(world);
    descargar(
        new Blob([json], { type: "application/json" }),
        `${world.seed}.json`
    );
});

document.getElementById("exportPng").addEventListener("click", () => {
    canvas.toBlob((blob) => descargar(blob, `${world.seed}.png`));
});

regenerar();