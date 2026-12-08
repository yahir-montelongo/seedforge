import { generate } from "./generator.js";
import { render } from "./render.js";
import { hayCamino } from "./validator.js";

const canvas = document.getElementById("mapa");
const seedInput = document.getElementById("seed");
const boton = document.getElementById("gen");
const estado = document.getElementById("estado");

function actualizar() {
    const world = generate(seedInput.value, 40, 30);
    render(canvas, world, 16);

    const ok = hayCamino(world, world.inicio, world.salida);
    estado.textContent = ok
        ? "Camino válido: la salida es alcanzable"
        : "Sin camino: la salida está aislada";
}

boton.addEventListener("click", actualizar);
actualizar();