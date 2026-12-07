// Conecta eventos de UI, generador y renderer
import { generate } from "../src/generator.js";
import { render } from "./render.js";

const canvas = document.getElementById("mapa");
const seedInput = document.getElementById("seed");
const boton = document.getElementById("gen");

function actualizar() {
    const world = generate(seedInput.value, 40, 30);
    render(canvas, world, 16);
}

boton.addEventListener("click", actualizar);
actualizar();