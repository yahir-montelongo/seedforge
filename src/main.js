import { generate, TILE } from "./generator.js";
import { render } from "./render.js";
import { hayCamino } from "./validator.js";

const TILE_SIZE = 16;
const canvas = document.getElementById("mapa");
const seedInput = document.getElementById("seed");
const boton = document.getElementById("gen");
const estado = document.getElementById("estado");

let world = null;

function validar() {
    const ok = hayCamino(world, world.inicio, world.salida);
    estado.textContent = ok
        ? "Camino válido: la salida es alcanzable"
        : "Sin camino: la salida está aislada";
}

function regenerar() {
    world = generate(seedInput.value, 40, 30);
    render(canvas, world, TILE_SIZE);
    validar();
}

canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((e.clientX - rect.left) / TILE_SIZE);
    const y = Math.floor((e.clientY - rect.top) / TILE_SIZE);

    if (x < 0 || y < 0 || x >= world.width || y >= world.height) return;

    const actual = world.grid[y][x];
    // El inicio y la salida no se pueden borrar
    if (actual === TILE.START || actual === TILE.EXIT) return;

    world.grid[y][x] = actual === TILE.WALL ? TILE.FLOOR : TILE.WALL;
    render(canvas, world, TILE_SIZE);
    validar();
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